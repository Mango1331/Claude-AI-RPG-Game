# Avereth Live-Test 20261207-151944Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Warrior: a practical traveller who likes dependable companions and wants to repay an early kindness.
- **Züge:** 80 · **Dauer:** 28:33 min · **LLM-Aufrufe der Engine/des Erzählers:** 218
- **Beobachtete Abdeckung:** 8 unterschiedliche gebuchte Reiseziele · 5 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 2 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 13
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 9655e563c743 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs |
| SillyTavern | 1.19.1 (/workspace/av287-host/SillyTavern), isolierte Instanz auf Port 8184, Start 21.1 s |
| Browser | chromium 156.0.8078.79 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/B1-19018/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/B1-19018/api/v1/models: 428 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-151944Z-roadside_livelihood“, Seed 19018 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose the Warrior class. | Engine (Menü/Rückfrage) | creation_complete | Pick Warrior as base class in the creation menu | public roadside verge outside Glassmere | 80/60 | 3.2 s |
| 2 | I pick Heavy Slash and Guard as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Complete creation with two legal skills | public roadside verge outside Glassmere | 85/60 | 2.7 s |
| 3 | I walk from the roadside into Glassmere and look for the Adventurers' Guild hall to ask about registering and available work. | Erzähler | creation_complete | Enter town and reach the Guild to find work | Adventurers' Guild hall, Glassmere | 85/60 | 39.5 s |
| 4 | Registration first, please. I set two silver on the counter. |  | creation_complete | Register with the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 8.3 s |
| 5 | I pay the two silver registration fee at the counter. | Erzähler | open_run_duration | Register with the Guild after the earlier input failed | Adventurers' Guild hall, Glassmere | 85/60 | 10.6 s |
| 6 | I count out two silver onto the ledger. Write the name Alaric. | Erzähler | open_run_duration | Register with the Guild, pay fee, give name | Adventurers' Guild hall, Glassmere | 85/60 | 21.6 s |
| 7 | I take the plate, thank her, and go read the green contract slips on the low left of the board. | Erzähler | open_run_duration | Take the plate and browse Novice contracts | Adventurers' Guild hall, Glassmere | 85/60 | 18.1 s |
| 8 | I take the wolf cull slip to the clerk and ask her to make it active. | Erzähler | open_run_duration | Accept the Novice wolf contract at level 1 | Adventurers' Guild hall, Glassmere | 85/60 | 14.8 s |
| 9 | I ask the clerk to stamp the witness seal and finish my registration, then make the wolf cull slip active. | Erzähler | open_run_duration | Complete registration and activate the wolf contract | Adventurers' Guild hall, Glassmere | 85/60 | 17.6 s |
| 10 | I head out to the town sheepwash at the Millstream Lane end of the verge to find the wolf. | Erzähler | open_run_duration | Travel to the sheepwash to hunt the contracted wolf | the town sheepwash at the Millstream Lane end of the verge | 85/60 | 12.5 s |
| 11 | I walk over to the boy mending the hurdle and ask if he's seen a wolf around the sheepwash. | Erzähler | open_run_duration | Scout for the contracted wolf by asking the local boy | the town sheepwash at the Millstream Lane end of the verge | 85/60 | 17.8 s |
| 12 | I cross at the culvert toward the second stile, keep low, and scan the reeds on the far bank for the wolf. | Erzähler | open_run_duration | Track the wolf to the reeds where the dog fears to pass | the second stile on the far bank | 85/60 | 16.4 s |
| 13 | I ready my spear, then part the reeds at the flattened channel and follow the track toward whatever dens inside. | Erzähler | open_run_duration | Search the reed bed for the contracted wolf | the second stile on the far bank | 85/60 | 14.8 s |
| 14 | "I'm on the Guild bounty for the wolf," I call out, lowering the blade. "Mind if I ask what you know of it? Your dog seems set on those reed… | Erzähler | open_run_duration | Talk to the reed cutter about the wolf | the second stile on the far bank | 85/60 | 16.3 s |
| 15 | I ready my spear and go to the water's edge below the bank where the dog is staring, searching the shallows and mud for the wolf or fresh tr… | Erzähler | open_run_duration | Search the water's edge the dog is fixated on for the contracted wolf | the second stile on the far bank | 85/60 | 13.9 s |
| 16 | I follow the dog's new stare downstream along the water's edge, keeping watch for the wolf or fresh sign. | Erzähler | open_run_duration | Track downstream where the dog now points | the second stile on the far bank | 85/60 | 17.0 s |
| 17 | I follow the clawless prints downstream along the bank toward the town sheepwash, keeping the longsword ready and watching the reed line for… | Erzähler | open_run_duration | Track the wolf's boundary trail toward the sheepwash | the town sheepwash at the Millstream Lane end of the verge | 85/60 | 35.7 s |
| 18 | I ready the longsword and move to engage the wolf at the weir end of the pool, keeping the troughs between us. | Erzähler | open_run_duration | Attack the contracted wolf now in sight at the sheepwash | the town sheepwash at the Millstream Lane end of the verge | 85/60 | 15.2 s |
| 19 | I attack the wolf at SHORT, cutting at its head and shoulder as soon as it commits to a lunge. | Engine (Menü/Rückfrage) | open_run_duration | Fight the contracted wolf | the town sheepwash at the Millstream Lane end of the verge | 85/60 | 5.1 s |
| 20 | I use Heavy Slash on the wolf at SHORT, aiming for its head and shoulder as it lunges. | Erzähler | open_run_duration | Attack the contracted wolf with Heavy Slash | the town sheepwash at the Millstream Lane end of the verge | 85/60 | 13.6 s |
| 21 | I step in to ENGAGED with the wolf along the trough end and use Heavy Slash at its head and shoulder. | Erzähler | open_run_duration | Close to ENGAGED and attack with Heavy Slash | the town sheepwash at the Millstream Lane end of the verge | 83/60 | 16.5 s |
| 22 | I thank the boy and confirm the ewes are unharmed, then I head back to the Guild hall in Caelreth to report the wolf cull as complete. | Erzähler | open_run_duration | Turn in the completed wolf cull contract at the Guild hall | Adventurers' Guild hall, Glassmere | 83/60 | 11.9 s |
| 23 | #status | System (Befehl) | open_run_duration | Check stats before assigning the new free points | Adventurers' Guild hall, Glassmere | 83/60 | 2.7 s |
| 24 | #assign STR 3 VIT 2 | System (Befehl) | open_run_duration | Spend the 5 free stat points on the warrior's core stats | Adventurers' Guild hall, Glassmere | 83/60 | 2.7 s |
| 25 | I ask the clerk to show me the green contract slips on the board, looking for a hunt or job suited to a Level 2 warrior. | Erzähler | open_run_duration | Find the next contract at the Guild board | Adventurers' Guild hall, Glassmere | 83/60 | 13.5 s |
| 26 | I ask the clerk to register me for the Giant Leeches cull at Reedfield Culvert, and check the slip's route to the culvert. | Erzähler | open_run_duration | Take a level-appropriate hunt contract | Adventurers' Guild hall, Glassmere | 83/60 | 13.0 s |
| 27 | I set out along the floodbank track toward the Reedfield culvert, keeping the dyers' drain on my left. | Erzähler | open_run_duration | Travel to the leech cull site | the Reedfield culvert where the dyers' drain passes under the floodbank | 83/60 | 15.3 s |
| 28 | I draw my weapon and approach the culvert mouth, watching the dark water inside for leeches before stepping in. | Erzähler | open_run_duration | Start the leech cull at the confirmed site | the Reedfield culvert where the dyers' drain passes under the floodbank | 83/60 | 16.6 s |
| 29 | I back away to firm grass by the culvert arch and strike my sword against the stone, trying to lure the leeches toward me instead of wading … | Erzähler | open_run_duration | Fight the leeches from firm ground | the Reedfield culvert where the dyers' drain passes under the floodbank | 83/60 | 16.3 s |
| 30 | I stand ready on the grass and strike at the leech on the sill as it lunges, aiming down its length near the ring of mouths. | Erzähler | open_run_duration | Fight the luring leech from firm ground | the Reedfield culvert where the dyers' drain passes under the floodbank | 73/60 | 17.3 s |
| 31 | I press the attack and use Heavy Slash on the wounded leech, aiming to finish it before it can strike again. | Erzähler | open_run_duration | Kill the weakened leech A with Heavy Slash | the Reedfield culvert where the dyers' drain passes under the floodbank | 73/60 | 20.0 s |
| 32 | I take the scales and teeth from the dead leech, then strike the arch stone again to lure the next one onto the sill while I hold firm groun… | Erzähler | open_run_duration | Continue the cull from firm ground, one leech at a time | the Reedfield culvert where the dyers' drain passes under the floodbank | 73/60 | 16.8 s |
| 33 | I take the scales and teeth from the dead leech, cutting them free with my knife. | Erzähler | open_run_duration | Harvest the first kill before continuing the cull | the Reedfield culvert where the dyers' drain passes under the floodbank | 73/60 | 22.4 s |
| 34 | I strike the arch stone again with my sword and wait on the firm grass for the next leech to reach the sill. | Erzähler | open_run_duration | Continue luring leeches from firm ground for the cull | the Reedfield culvert where the dyers' drain passes under the floodbank | 73/60 | 12.3 s |
| 35 | I hold my ground at the culvert mouth and wait quietly, watching the sill and the water for any movement toward me. | Erzähler | open_run_duration | Wait for a leech to approach the sill on its own | the Reedfield culvert where the dyers' drain passes under the floodbank | 68/60 | 17.1 s |
| 36 | I use Heavy Slash on the leech while its weight is still on the sill, aiming at the head-end near the ring of mouths. | Erzähler | open_run_duration | Kill leech B with Heavy Slash | the Reedfield culvert where the dyers' drain passes under the floodbank | 63/60 | 14.5 s |
| 37 | I finish it with another Heavy Slash to the head-end before it can lunge again. | Erzähler | open_run_duration | Kill leech B and then harvest it | the Reedfield culvert where the dyers' drain passes under the floodbank | 63/60 | 13.5 s |
| 38 | I take the scales and teeth from the dead leech B, cutting them free with my knife. | Erzähler | open_run_duration | Harvest leech B, 2/4 done | the Reedfield culvert where the dyers' drain passes under the floodbank | 63/60 | 20.1 s |
| 39 | #assign STR 2 VIT 2 WIL 1 | System (Befehl) | open_run_duration | Spend level 3 stat points on a warrior build | the Reedfield culvert where the dyers' drain passes under the floodbank | 63/60 | 3.1 s |
| 40 | I gather the scales and teeth from the sill, then stand watch on the firm bank, keeping an eye on the pool and the arch for any movement tow… | Erzähler | open_run_duration | Collect leech B loot and continue the cull, 2/4 done | the Reedfield culvert where the dyers' drain passes under the floodbank | 63/60 | 18.2 s |
| 41 | I step onto the sill and wait for the third leech, keeping my sword ready to use Heavy Slash if it comes within reach under the arch. | Erzähler | open_run_duration | Hunt leech 3 at the culvert outfall | the Reedfield culvert where the dyers' drain passes under the floodbank | 63/60 | 19.7 s |
| 42 | I Heavy Slash the leech's head-end as it comes up over the sill toward my boots. | Erzähler | open_run_duration | Kill leech C with Heavy Slash | the Reedfield culvert where the dyers' drain passes under the floodbank | 53/60 | 17.6 s |
| 43 | I wrench my sword free of its head and finish it with a Basic Attack before it can pull any deeper. | Erzähler | open_run_duration | Kill leech C while it grips my leg | the Reedfield culvert where the dyers' drain passes under the floodbank | 53/60 | 19.8 s |
| 44 | I pull my sword free of the dead leech and cut its head free to take the scales and teeth, then step back onto the firm bank and stand watch… | Erzähler | open_run_duration | Finish leech C harvest and prepare for the fourth | the Reedfield culvert where the dyers' drain passes under the floodbank | 53/60 | 31.8 s |
| 45 | I hold my ground on the sill and Heavy Slash the fourth leech's head-end as it comes up over the sill toward my boots. | Engine (Menü/Rückfrage) | open_run_duration | Kill the fourth and final leech to complete the cull contract | the Reedfield culvert where the dyers' drain passes under the floodbank | 53/60 | 4.3 s |
| 46 | I hold my ground and Heavy Slash the head-end of the fourth giant marsh leech (Giant Marsh Leech D) as it climbs over the sill toward my boo… | Engine (Menü/Rückfrage) | open_run_duration | Kill the fourth and final leech to complete the cull contract | the Reedfield culvert where the dyers' drain passes under the floodbank | 53/60 | 4.6 s |
| 47 | I wait for it to fully come up over the sill, then Heavy Slash the giant marsh leech in front of me. | Engine (Menü/Rückfrage) | open_run_duration | Kill the fourth leech to complete the cull contract | the Reedfield culvert where the dyers' drain passes under the floodbank | 53/60 | 6.0 s |
| 48 | I step back from the sill and scan the pool and drain for the fourth leech; if I can see it, I advance and attack it. | Erzähler | open_run_duration | Find where the fourth leech went and finish the cull | the Reedfield culvert where the dyers' drain passes under the floodbank | 53/60 | 13.1 s |
| 49 | I take position at the culvert mouth with the three carcasses behind me and keep watch on the drain, waiting for the fourth leech to come do… | Erzähler | open_run_duration | Wait for the fourth leech to show itself at the culvert mouth | the Reedfield culvert where the dyers' drain passes under the floodbank | 53/60 | 16.9 s |
| 50 | I Heavy Slash the fourth leech's head-end as it heaves under the arch toward me. | Engine (Menü/Rückfrage) | open_run_duration | Kill the fourth leech to complete the cull | the Reedfield culvert where the dyers' drain passes under the floodbank | 53/60 | 5.1 s |
| 51 | I Heavy Slash the giant marsh leech under the arch as it heaves toward me. | Engine (Menü/Rückfrage) | open_run_duration | Kill the fourth leech to complete the cull, using the plain name the HUD lists | the Reedfield culvert where the dyers' drain passes under the floodbank | 53/60 | 4.0 s |
| 52 | I hold my ground and let my ready Heavy Slash strike the leech as it heaves under the arch toward me. | Engine (Menü/Rückfrage) | open_run_duration | Kill the fourth leech — engine said its resolution follows next reply, so avoid a new targ… | the Reedfield culvert where the dyers' drain passes under the floodbank | 53/60 | 5.9 s |
| 53 | I wade a few steps into the pool toward the flat reed-lines and look for the fourth leech; if I spot it, I attack it. | Erzähler | open_run_duration | Find and attack the fourth leech after the targeting refusals | the Reedfield culvert where the dyers' drain passes under the floodbank | 53/60 | 19.3 s |
| 54 | "I'm Alaric — the Guild hired me for the leech cull. Three of the four are dead; the fourth's gone somewhere. Are you the reed cutter, or do… | Erzähler | open_run_duration | Answer the lantern man and ask about the fourth leech | the Reedfield culvert where the dyers' drain passes under the floodbank | 53/60 | 22.1 s |
| 55 | "The answer first, then — where would you put the lantern so it can't come at me from the dark side of the arch?" | Erzähler | open_run_duration | Take Hask's answer and his advice on watching the culvert | the Reedfield culvert where the dyers' drain passes under the floodbank | 53/60 | 28.5 s |
| 56 | I Heavy Slash the giant marsh leech on the sill, aiming for its head-end. | Erzähler | open_run_duration | Kill the fourth leech now that it is visible on the sill | the Reedfield culvert where the dyers' drain passes under the floodbank | 53/60 | 13.8 s |
| 57 | I wade forward through the pool toward the sill to close on the giant marsh leech, and when I reach it I Heavy Slash its head-end. | Erzähler | open_run_duration | Close to ENGAGED and attack the fourth leech | the Reedfield culvert where the dyers' drain passes under the floodbank | 42/60 | 16.9 s |
| 58 | I finish it with a Basic Attack, striking through the mouth-ring. | Erzähler | open_run_duration | Kill the fourth leech with a sure hit | the Reedfield culvert where the dyers' drain passes under the floodbank | 42/60 | 15.3 s |
| 59 | I wade back out of the pool to the bank, away from the carcasses, and let Hask look at my bleeding leg. | Erzähler | open_run_duration | Exit the water safely and get treated | the Reedfield culvert where the dyers' drain passes under the floodbank | 42/60 | 17.5 s |
| 60 | "Town road, and the Guild after — the cull's done, all four. I'll walk out with you." I take his stick-hand and get up. | Erzähler | open_run_duration | Leave for town with Hask, contract ready to turn in | the town road | 42/60 | 18.2 s |
| 61 | I walk the town road with Hask toward Brath's place, to report the cull done and take his hot supper. | Erzähler | open_run_duration | Reach Brath, report, eat, then Guild and physicker | Brath's dyer's house | 42/61 | 21.1 s |
| 62 | I eat the bread, mutton and onions, and while I eat I give Brath the whole account of the cull — the drain, the arch, the fourth leech on th… | Erzähler | open_run_duration | Report the cull to Brath over supper | Brath's dyer's house | 42/61 | 31.0 s |
| 63 | I thank Brath for the supper and the crock of salt, accept his offer of lodging, and sleep in his house until morning. | Erzähler | open_run_duration | Rest overnight at Brath's before the physicker and the Guild | Brath's dyer's house | 115/64 | 28.3 s |
| 64 | I eat the porridge and ask Brath whether he's ever seen that narrow green light out over the reedfield before. | Erzähler | open_run_duration | Discuss the night light with Brath over breakfast before the physicker and Guild | Brath's dyer's house | 115/64 | 20.4 s |
| 65 | I finish the porridge, thank Brath, and head to the physicker to have my leg properly looked at. | Erzähler |  | Get the leg treated, then the Guild | Brath's dyer's house | 115/64 | 27.5 s |
| 66 | I pay Maren the copper for the dressing. |  | open_run_duration | Pay the physicker's fee | Brath's dyer's house | 115/64 | 5.7 s |
| 67 | I hand Maren one copper: 'For the dressing, as you said.' | Erzähler | open_run_duration | Pay the physicker's fee after the planner failed on the earlier phrasing | Brath's dyer's house | 115/64 | 18.4 s |
| 68 | I take the coin back, thank Brath, and walk down the lane to Maren's house — second turning left, the mortar-and-pestle board — and if I fin… | Erzähler | open_run_duration | Travel to Maren and pay the fee there | Brath's dyer's house | 115/64 | 18.5 s |
| 69 | I thank Maren for the dressing and walk to the Guild hall, where I report the four giant leeches culled at Reedfield Culvert and claim the s… | Erzähler | open_run_duration | Turn in the leech contract at the Guild | Adventurers' Guild hall, Glassmere | 115/64 | 31.0 s |
| 70 | #assign WIL 3 VIT 2 | System (Befehl) | open_run_duration | Spend level 4 stat points | Adventurers' Guild hall, Glassmere | 115/64 | 3.5 s |
| 71 | I ask the clerk what novice contracts the board has for someone just off a leech cull — anything with coin in it. | Erzähler | open_run_duration | Find the next job at the Guild board | Adventurers' Guild hall, Glassmere | 115/64 | 24.8 s |
| 72 | I take the Hornbeck Ledge recovery slip — Maren Ostlin's satchel — and tell the clerk I'll accept that contract. | Erzähler | open_run_duration | Accept Maren's satchel recovery contract | Adventurers' Guild hall, Glassmere | 115/64 | 12.9 s |
| 73 | I leave the Guild hall and take the north-and-west drovers' track toward Hornbeck Ledge, asking at the first fold past the town verge for di… | Erzähler | open_run_duration | Travel to Hornbeck Ledge for the recovery contract | Adventurers' Guild hall, Glassmere | 115/64 | 21.9 s |
| 74 | I continue up the drovers' track toward the stepping stones over the Beck, minding the rolling middle stone, and head on toward Hornbeck Led… | Erzähler | open_run_duration | Travel to Hornbeck Ledge for the recovery contract | Hornbeck Ledge | 115/66 | 19.5 s |
| 75 | I climb onto Hornbeck Ledge and search for a way to reach the satchel wedged below — a long branch or pole from the ledge might do it. | Erzähler | open_run_duration | Attempt recovery of Maren Ostlin's satchel | Hornbeck Ledge | 115/66 | 14.6 s |
| 76 | I lie flat at the lip and use the alder pole to hook the satchel's strap, dragging it in toward the rock rib before lifting it clear of the … | Erzähler | open_run_duration | Recover Maren Ostlin's satchel with the pole | Hornbeck Ledge | 115/66 | 18.5 s |
| 77 | I take the satchel and head back along the drovers' track toward Glassmere, to turn in the recovery at the Guild hall. | Erzähler | open_run_duration | Return with the satchel and complete the contract | Adventurers' Guild hall, Glassmere | 115/72 | 32.8 s |
| 78 | I take the partial tier — settle at two silver seven and the quest credit — and tell the clerk the satchel washed deeper under the rib, beyo… | Erzähler | open_run_duration | Accept partial settlement of the Hornbeck contract | Adventurers' Guild hall, Glassmere | 115/72 | 13.8 s |
| 79 | I ask the clerk about the sheepwash wolf contract on the board and whether I can take it. | Erzähler | open_run_duration | Take a new level-one hunt from the Guild board | Adventurers' Guild hall, Glassmere | 115/72 | 30.5 s |
| 80 | I take the Sheepwash Wolf contract — yes, stamp it active. | Erzähler | open_run_duration | Activate the Sheepwash Wolf hunt | Adventurers' Guild hall, Glassmere | 115/72 | 10.7 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 2 (notiert vor Zug 3): Creation complete with Warrior, Heavy Slash and Guard; 5 silver on hand.
- zu Zug 6 (notiert vor Zug 7): The earlier NOT ARRIVED engine result appears to have been overtaken: narration confirmed the payment and name, plate issued, rank Novice.
- zu Zug 7 (notiert vor Zug 8): Engine shows five Novice contracts; the wolf cull (1 kill, L1, 3 silver) is the safest start.
- zu Zug 8 (notiert vor Zug 9): Registration was incomplete: a witness seal stamp was missing despite earlier payment confirmation.
- zu Zug 9 (notiert vor Zug 10): Registration complete (witness seal stamped) and the wolf cull contract is now ACTIVE in the HUD. Clerk said the desk reward is thirty copper, though the board slip listed 3 Silver — noting the discrepancy.
- zu Zug 10 (notiert vor Zug 11): The engine charged 20 copper for registration though narration earlier said two silver; recorded coin is 30 copper.
- zu Zug 14 (notiert vor Zug 15): The dog has stopped growling at the reeds and now points, trembling, at the water below the bank—wolf sign may be there instead.
- zu Zug 15 (notiert vor Zug 16): Engine says I'm still at the second stile with the longsword, not the spear I mentioned—stick to confirmed gear.
- zu Zug 16 (notiert vor Zug 17): Engine location still shows second stile though narration moved me downstream; treat travel as not yet confirmed until the next result.
- zu Zug 18 (notiert vor Zug 19): Wolf HP 23, aware, at SHORT range; boy nearby behind hurdles.
- zu Zug 20 (notiert vor Zug 21): Engine refused Heavy Slash at SHORT; boy has fled up the bank.
- zu Zug 22 (notiert vor Zug 23): Level up granted +5 free Stat Points; stat names not confirmed on screen yet.
- zu Zug 26 (notiert vor Zug 27): Contract confirmed active (0/4); engine says I have not arrived at the culvert yet despite narration.
- zu Zug 31 (notiert vor Zug 32): Kill confirmed 1/4, XP 195/200. Engine warns contract counts totals — group may be larger than the two wakes showing.
- zu Zug 35 (notiert vor Zug 36): Leech B is larger than the first (43 HP, 5 dmg bite); two more reed-lines unbent and circle the pool.
- zu Zug 37 (notiert vor Zug 38): Level 3 with 5 free stat points to spend; leech B loot not yet taken.
- zu Zug 38 (notiert vor Zug 39): Narrator completed the harvest of leech B and combat ended; latest engine said NOT ARRIVED before that, so loot count needs confirming.
- zu Zug 40 (notiert vor Zug 41): Two dead leeches already harvested (12 scales, 6 teeth); the broad bulk in the culvert dark crawls slowly upstream but has not moved out.
- zu Zug 43 (notiert vor Zug 44): Leech C loot may already be in my pouch (3 scales, 2 teeth) — the engine recorded it as acquired; I'll confirm the total count before turning in. Bites are bleeding; 53/115 HP, no treatment confirmed yet.
- zu Zug 44 (notiert vor Zug 45): The engine NOT ARRIVED notice last turn was spurious — this turn confirmed the culvert loot and location, so totals should be checked before turning in.
- zu Zug 45 (notiert vor Zug 46): System refused 'the fourth leech' as a target name; using an explicit name in line with the earlier A/B/C labels.
- zu Zug 46 (notiert vor Zug 47): Two Heavy Slash refusals: engine says 'no targetable actor' while the same turn's narration says the leech has committed; trying plain 'the giant marsh leech in front of me'.
- zu Zug 47 (notiert vor Zug 48): Three Heavy Slash refusals say 'no targetable actor' while narration still describes the fourth leech — it may have withdrawn or the scene may have changed.
- zu Zug 50 (notiert vor Zug 51): Target naming: 'the fourth leech' variants keep failing while the HUD lists 'giant marsh leech' as the present actor; trying the plain species name.
- zu Zug 51 (notiert vor Zug 52): System keeps saying 'no targetable actor' for every naming variant even while the narration shows the leech committing and the engine notes turn-order resolution follows next reply — possible engine/narration desync on turn 52 of 80.
- zu Zug 52 (notiert vor Zug 53): Three Heavy Slash attempts refused as 'no targetable actor' despite narration showing the leech committing; scanning the water directly to locate it before attacking.
- zu Zug 53 (notiert vor Zug 54): Engine says SEARCH failed and location corrected — narration of wading didn't happen. Fourth leech still missing.
- zu Zug 54 (notiert vor Zug 55): HUD lists the fourth leech as a sign still 'coming upstream toward the culvert mouth' — it may return on its own rather than needing a search.
- zu Zug 55 (notiert vor Zug 56): Fourth leech (Leech D) finally appeared on the sill; HUD now lists it as present with HP 43/43.
- zu Zug 57 (notiert vor Zug 58): Heavy Slash nearly killed it in one blow; a cheaper Basic Attack at 6 HP should end it without risk.
- zu Zug 62 (notiert vor Zug 63): Engine flagged NOT ARRIVED on the two prior inputs though narration placed Alaric at Brath's; HUD also says he is at Brath's dyer's house, so I treat that as current location. Note the engine reply finally omitted the NOT ARRIVED tag this turn.
- zu Zug 64 (notiert vor Zug 65): NOT ARRIVED flags appear to lag narration — engine then confirms recovery and scenes anyway.
- zu Zug 65 (notiert vor Zug 66): Fee named but not yet paid; narrator says NOT ARRIVED though I am now at Maren's house.
- zu Zug 66 (notiert vor Zug 67): System NOT EXECUTED on 'I pay Maren the copper' — planner failure, not a refusal; retrying with the copper named explicitly.
- zu Zug 67 (notiert vor Zug 68): Two payment failures were a location problem: Maren was never present; paying must happen after confirmed arrival.
- zu Zug 68 (notiert vor Zug 69): Maren's dressing is done and paid; HUD still shows Brath's house as location, so I must reach the Guild hall explicitly.
- zu Zug 77 (notiert vor Zug 78): Strap parted and the satchel dropped deeper into the channel; turn-in was refused as narrated despite the earlier travel result.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t19 | 21 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t26 | 30 | 1 | – | nein | 1 | gewonnen, 120 XP |
| enc.t31r | 35 | 1 | – | nein | 1 | gewonnen, 70 XP |
| enc.t37 | 42 | 1 | – | nein | 1 | gewonnen, 120 XP |
| enc.t46 | 57 | 1 | – | nein | 1 | gewonnen, 70 XP |

## Quests

- **Cull: 4 Giant Leeches at Reedfield Culvert** — active (Zug 26) → completed (Zug 69)
  - Aufgabe: Kill 4 giant marsh leeches at the Reedfield culvert where the dyers' drain passes under the floodbank. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 giant marsh leeches killed at the Reedfield culvert where the dyers' drain passes under the floodbank.
- **Cull: 4 Goblins at the Old Kiln Hollow** — expired (Zug 71)
  - Aufgabe: Kill 4 goblins that have denned in the derelict brickworks at the Old Kiln Hollow, a mile west along the Glassmere road. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 goblins that have denned in the derelict brickworks killed at the Old Kiln Hollow, a mile west along the Glassmere road.
- **Clear Glimmerdeep Grotto: Level 1 Outer Grottos** — expired (Zug 71), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Cull one wolf at the town sheepwash at the Millstream Lane end of the verge** — active (Zug 9) → completed (Zug 22)
  - Aufgabe: Kill 1 wolf at the town sheepwash at the Millstream Lane end of the verge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 wolf killed at the town sheepwash at the Millstream Lane end of the verge.
- **Reach the Hornbeck Ledge Marker** — expired (Zug 71)
  - Aufgabe: A surveying party must confirm that their ledge marker up the Hornbeck stream has been reached by any visitor this season; the Guild has been asked to send someone to the ledge and report arrival. Whatever is found there upon arrival is the
  - Endzustand: A Guild adventurer has stood at the Hornbeck Ledge marker.
- **Take the Sheepwash Wolf** — active (Zug 80)
  - Aufgabe: Kill 1 the lone wolf that has been prowling the town sheepwash at the town sheepwash at the Millstream Lane end of the verge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 the lone wolf that has been prowling the town sheepwash killed at the town sheepwash at the Millstream Lane end of the verge.
- **The Geologist's Satchel on Hornbeck Ledge** — active (Zug 72) → completed (Zug 78)
  - Aufgabe: Bring back to the Guild the brass-clasped satchel that Maren Ostlin left behind on Hornbeck Ledge when a rising stream cut off her retreat.
  - Endzustand: The satchel is recovered from Hornbeck Ledge and returned intact to the Guild for Maren Ostlin.

## Auffälligkeiten

- Zug 3, Nachricht 5 (board_failed): the board generator failed
- Zug 4, Nachricht 7 (planner_failed): the planner failed: $.commands[1] (pay): : missing required "quote"; pay seq 2: the money "I set two silver on the counter" is no single amount in his message (no_action_anchor); quote his exact coin words, or null when 
- Zug 4, Nachricht 7 (planner_repaired): the planner's first answer needed a repair
- Zug 17, Nachricht 34 (extraction_repaired): the extractor's first answer needed a repair
- Zug 30, Nachricht 59 (planner_repaired): the planner's first answer needed a repair
- Zug 52, Nachricht 103 (planner_repaired): the planner's first answer needed a repair
- Zug 62, Nachricht 123 (planner_repaired): the planner's first answer needed a repair
- Zug 65, Nachricht 130 (extraction_repaired): the extractor's first answer needed a repair
- Zug 66, Nachricht 131 (planner_failed): the planner failed: pay seq 1: the money "I pay Maren the copper for the dressing" continues in his words; quote the complete amount he hands over, or null when he names no complete amount
- Zug 66, Nachricht 131 (planner_repaired): the planner's first answer needed a repair
- Zug 69, Nachricht 138 (extraction_repaired): the extractor's first answer needed a repair
- Zug 76, Nachricht 151 (planner_repaired): the planner's first answer needed a repair
- Zug 77, Nachricht 154 (extraction_repaired): the extractor's first answer needed a repair
- Spieler: 21× keine gültige JSON-Entscheidung (Züge 4, 10, 14, 15, 23, 29, 35, 41, 47, 49, 53, 56, 59, 61, 62, 64, 74, 75, 76, 79)
- Einrichtung: reload restored test chat "Avereth Live 20261207-151944Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 1, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon 2, scene_context 61, schema 17, knowledge_source 1, standpoint_evidence 5, time_authority 3, ambient 1, no_go 1, attack_commitment 3, thread_change 2, anchor_first_contact 2, regard_evidence 3, plan_place 1, world_rule 2, engine_recovery 1, place 2, arrival_evidence 2, offer 1, pc_inventory 2, guild_payout 1, quest_dependency 1, anchor_value 1, travel_time 1, quest_goal 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 20/80 Erstantworten ungültig (25.0 %); 21 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 80 | 6 | 1.7 s | 4.1 s | 14667 | 12736 | 113 | 40 | stop 80 | 0 |
| board | 4 | 1 | 9.5 s | 12.0 s | 3418 | 1536 | 1646 | 376 | stop 4 | 0 |
| narrator | 65 | 0 | 5.9 s | 9.4 s | 13277 | 8960 | 483 | 85 | stop 65 | 0 |
| extract | 69 | 4 | 4.9 s | 10.3 s | 16747 | 13824 | 528 | 221 | stop 69 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 28:33 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 21.1 s) | 0:48 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 21:44 min — Median 16.5 s, p90 28.5 s, max 39.5 s |
| 80 Züge, Spieler-Entscheidung | 2:48 min — Median 1.8 s, 21 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:54 min / 0:35 min / 7:17 min / 6:51 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 18.4 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 12:16 min, 80 Züge ≈ 24:32 min (ohne Einrichtung) |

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
