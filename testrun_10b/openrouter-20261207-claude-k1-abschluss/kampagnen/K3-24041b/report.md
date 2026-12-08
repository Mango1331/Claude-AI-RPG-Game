# Avereth Live-Test 20261208-002714Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Warrior: a practical traveller who likes dependable companions and wants to repay an early kindness.
- **Züge:** 80 · **Dauer:** 33:42 min · **LLM-Aufrufe der Engine/des Erzählers:** 220
- **Beobachtete Abdeckung:** 13 unterschiedliche gebuchte Reiseziele · 1 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 1 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 3
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | ac67d8aa3677 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8925, Start 14.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/K3-24041b/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/K3-24041b/api/v1/models: 434 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, z-ai/glm-5.2:tee, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261208-002714Z-roadside_livelihood“, Seed 24041 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Warrior as my base class. | Engine (Menü/Rückfrage) | creation_complete | Pick Warrior and then two starter skills | public roadside verge outside Glassmere | 80/60 | 2.9 s |
| 2 | I choose Heavy Slash and Guard. | Engine (Menü/Rückfrage) | creation_complete | Pick two starter skills | public roadside verge outside Glassmere | 85/60 | 2.7 s |
| 3 | I set off along the road toward Glassmere, looking for work or someone to talk to. | Erzähler | open_run_duration | Enter town to find the Guild and opportunities | Glassmere | 85/60 | 15.0 s |
| 4 | I enter the Adventurers' Guild hall and look at the contract board. | Erzähler | open_run_duration | Find a novice-suitable contract at the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 40.8 s |
| 5 | I take the Rabid Dog on the Verge contract slip to the counter and ask the clerk to register it as ACTIVE for me. | Erzähler | open_run_duration | Accept the level-1 contract suitable for a novice | Adventurers' Guild hall, Glassmere | 85/60 | 15.2 s |
| 6 | "Alaric. Out of the hill country east of Caelreth — no city, just farms." I sign the sheet, then press my hand on the registration stone. | Erzähler | open_run_duration | Register as a Guild member so the contract can be accepted | Adventurers' Guild hall, Glassmere | 85/60 | 20.5 s |
| 7 | I count out two silver and pay the clerk, then take the pen and sign the ledger line for my plate and registration. | Erzähler | open_run_duration | Pay the 2 silver fee and complete Guild registration | Adventurers' Guild hall, Glassmere | 85/60 | 29.8 s |
| 8 | "Yes, make it active — the Rabid Dog on the Verge contract, under my name." | Erzähler | open_run_duration | Activate the contract now that I'm registered | Adventurers' Guild hall, Glassmere | 85/60 | 21.8 s |
| 9 | "Half a day's wait beats a bite," I say to the apple-eater. "Split it with me — you in, if we leave now?" | Erzähler | open_run_duration | Recruit the adventurer at the bench as a partner for the rabid dog hunt | Adventurers' Guild hall, Glassmere | 85/60 | 24.2 s |
| 10 | "Deal, Merrick. Let's go — out the west gate," I say, slipping the slip and plate into my pocket and heading for the door with him. | Erzähler | open_run_duration | Travel to the verge with Merrick to hunt the rabid dog | public roadside verge outside Glassmere | 85/60 | 18.4 s |
| 11 | I stand my ground, set my spear point toward the charging dog, and brace to receive it — jabbing at its throat as it closes. | Engine (Menü/Rückfrage) | open_run_duration | Kill the rabid dog for the active contract, fighting defensively as Merrick advised | public roadside verge outside Glassmere | 85/60 | 4.0 s |
| 12 | I answer the System: Basic Attack — then brace and jab the spear at the charging dog's throat. | Erzähler | open_run_duration | Fight the rabid dog with a basic spear attack | public roadside verge outside Glassmere | 85/60 | 15.5 s |
| 13 | I strike with a Basic Attack — driving the spear at the dog's throat now that it's on me. | Erzähler | open_run_duration | Kill the rabid dog at engagement range | public roadside verge outside Glassmere | 81/60 | 12.5 s |
| 14 | I finish it — another Basic Attack driving the spear into the swaying dog before it can spring again. | Erzähler | open_run_duration | Kill the rabid dog for the contract | public roadside verge outside Glassmere | 81/60 | 16.4 s |
| 15 | "Clean water first, Guild after — the leg decides," I tell Merrick. "Lead me to the nearest well or wash basin, and I'll bind it on the way.… | Erzähler | open_run_duration | Get the rabid-bite wound washed and bound before returning to the Guild | public roadside verge outside Glassmere | 81/60 | 27.0 s |
| 16 | "Thanks, Merrick. Back to the Guild hall now — I want to turn in the contract while the seal's fresh." | Erzähler | open_run_duration | Travel back to the Guild hall with Merrick and turn in the completed rabid-dog contract | Adventurers' Guild hall, Glassmere | 81/60 | 14.7 s |
| 17 | #assign VIT 3 WIL 2 | System (Befehl) | open_run_duration | Spend the five level-up points on toughness and willpower | Adventurers' Guild hall, Glassmere | 81/60 | 2.7 s |
| 18 | "What's on the board that suits a man with a chewed leg and a morning to fill?" I ask the clerk, glancing at the contract slips. "Something … | Erzähler | open_run_duration | Ask the clerk for a nearby, light-duty contract | Adventurers' Guild hall, Glassmere | 81/60 | 13.1 s |
| 19 | "The Warden's tally, then — the search at the old toll ford. Make it active and put the seal on it, please." | Erzähler | open_run_duration | Accept the light-duty tally-search contract via the clerk | Adventurers' Guild hall, Glassmere | 81/60 | 23.2 s |
| 20 | I set off east with Merrick along the Reedwater road toward the old toll ford, and once there I search the ruined tollhouse and the ford for… | Erzähler | open_run_duration | Travel to the toll ford and search for the tally seal | Adventurers' Guild hall, Glassmere | 81/60 | 25.4 s |
| 21 | "Third time thieved, you say — when did you last actually see it on that hook, and who else has come asking about it?" | Erzähler | open_run_duration | Question Osmund for a lead on the missing tally | Adventurers' Guild hall, Glassmere | 81/60 | 18.4 s |
| 22 | I head east out of the Guild hall along the Reedwater road, past the tannery lane, to the old toll ford — and if I arrive, I ask Osmund when… | Erzähler | open_run_duration | Reach the ford properly and question Osmund there | the old toll ford | 81/62 | 22.1 s |
| 23 | "Downstream it is. If I find your seal and bring it back, the Guild's tally comes with me — fair?" I take the river bank downstream into the… | Erzähler | open_run_duration | Follow the grey-coated man's trail downstream along the bank | eel-catcher's hut on the river bank | 81/65 | 39.4 s |
| 24 | "What he wanted — the bronze toll seal off the arch's hook," I say. "You see him come back down this way, or hear a horse at the weirs?" | Erzähler | open_run_duration | Get the eel-catcher's account of the grey-coat | eel-catcher's hut on the river bank | 81/65 | 19.4 s |
| 25 | I follow the bank path downstream toward the weirs and the ferryman's landing, and once there I look for Hullen and ask whether he saw the g… | Erzähler | open_run_duration | Track the grey-coat lead to Hullen at the ferryman's landing | the eel weirs | 81/66 | 18.4 s |
| 26 | I hail the cottage across the water, calling for Hullen the ferryman, and ask him to pole the raft over — I want to ask about the grey-coat … | Erzähler | open_run_duration | Reach the ferryman's landing and question Hullen | the eel weirs | 81/66 | 30.4 s |
| 27 | "Name your crossing fee, Hullen — what does it cost to get me to your side and those marsh stakes?" | Erzähler | open_run_duration | Get Hullen's price to ferry me across | the eel weirs | 81/66 | 20.5 s |
| 28 | #status | System (Befehl) | open_run_duration | Check funds before accepting Hullen's crossing price | the eel weirs | 81/66 | 3.0 s |
| 29 | I agree to the full price — one silver and two copper for ferry and the marsh stakes both — and hand over the coins. | Erzähler | open_run_duration | Accept Hullen's crossing and stake-errand price | the eel weirs | 81/66 | 18.0 s |
| 30 | "One silver and two copper — ferry to your landing and the errand to the marsh stakes, you standing off in the shallows ready, not beaching,… | Erzähler | open_run_duration | Confirm the bargain in words and place payment on the post as Hullen requires | the eel weirs | 81/66 | 31.4 s |
| 31 | I gather the silver and coppers from the post, count out twelve copper, and set the twelve copper on the rope-post for Hullen. | Erzähler | open_run_duration | Pay Hullen's reduced twelve-copper price for ferry and stake errand | the eel weirs | 81/66 | 23.1 s |
| 32 | I board the raft and hold steady while Hullen poles across — once we reach his landing on the far side, I pay the twelve copper. | Erzähler | open_run_duration | Cross with Hullen and pay his tally on arrival | the Marish log landing and ferryman's cottage | 81/67 | 39.1 s |
| 33 | #pay dec.pay.t28.2 | System (Befehl) | open_run_duration | Pay Hullen the recorded twelve copper on his landing | the Marish log landing and ferryman's cottage | 81/67 | 3.1 s |
| 34 | I take the warm fire and the bed for three copper, Hullen, if the offer stands. | Erzähler | open_run_duration | Accept Hullen's bed offer for the night | the Marish log landing and ferryman's cottage | 81/67 | 16.6 s |
| 35 | "Hullen, I saw a cold greenish light downriver near dusk — and you promised to tell me where the reed trail runs. What do you make of that g… | Erzähler | open_run_duration | Ask Hullen about the green glow and the promised trail directions | the Marish log landing and ferryman's cottage | 81/67 | 18.2 s |
| 36 | I turn in for the night in the bed I paid for, and sleep until morning. | Erzähler | open_run_duration | Sleep at Hullen's cottage to recover and be ready for the eel-stake errand at first light | the Marish log landing and ferryman's cottage | 105/68 | 10.6 s |
| 37 | "Hullen, you offered me eel stakes to carry — is today the day? Tell me what you need done and I'll take them." | Erzähler | open_run_duration | Take up Hullen's eel-stake errand as promised | the Marish log landing and ferryman's cottage | 105/68 | 18.2 s |
| 38 | "I'm ready, Hullen — let's push off and mend your weir line. I'll hold the stakes true while you drive them." | Erzähler | open_run_duration | Start the eel-stake work with Hullen on the raft | the eel weirs | 105/68 | 16.4 s |
| 39 | I keep to the work — hold the next stake true and let Hullen drive it — but pause when the mallet stops to glance at the silent reeds. | Erzähler | open_run_duration | Continue the weir repair while watching the quiet bend | the eel weirs | 105/68 | 22.1 s |
| 40 | "Hullen, do you hear that plashing down the creek — paddling, regular as oars? Keep your eye on it while we lace that sag, and I'll hold the… | Erzähler | open_run_duration | Finish the weir repair while asking Hullen about the rhythmic plashing sign | the eel weirs | 105/68 | 17.0 s |
| 41 | "Let's head back, then — pole us across, Hullen. Keep an eye on those reeds as we pass the bend." | Erzähler | open_run_duration | Return across the river with Hullen, watching the dead-ground bend on the way | the Marish log landing and ferryman's cottage | 105/68 | 22.7 s |
| 42 | "Brava — Alaric. That drowned heron: where exactly down the creek, and did you see anything else — a man in a grey coat, or anything wading … | Erzähler | open_run_duration | Question Brava about the drowned heron and the grey-coat lead | the Marish log landing and ferryman's cottage | 105/68 | 14.4 s |
| 43 | "Brava, I'll walk your snare line with you while you reset it — two sets of eyes on that trail. Hullen, the twelve-copper bargain stands: sh… | Erzähler | open_run_duration | Follow the marsh mystery lead by helping Brava reset her snare line and inspecting the tra… | the Marish log landing and ferryman's cottage | 105/68 | 21.8 s |
| 44 | I crouch beside the third snare and follow the turned trail with my eyes — how fresh, how wide, and which way it points into the open flat. | Erzähler | open_run_duration | Inspect the trail's turn and freshness before deciding whether to follow it out into the m… | the Marish log landing and ferryman's cottage | 105/68 | 18.7 s |
| 45 | I follow the turned trail out into the open flat, wading the shin-deep water slowly toward the Brindle Stake, keeping my eyes on the prints … | Erzähler | open_run_duration | Follow the fresh trail to the islet | the Brindle Stake islet | 105/68 | 22.6 s |
| 46 | I examine the coil of dark cord with the bronze glint at the stake's foot — and look it over carefully before touching anything. | Erzähler | open_run_duration | Inspect the bronze-glinting cord at the stake for the tally seal | the Brindle Stake islet | 105/68 | 14.6 s |
| 47 | I dig the coil and its bronze free from the mud by hand, carefully, watching for anything that moves besides the mud. | Erzähler | open_run_duration | Recover the bronze tally seal at the stake's foot | the Brindle Stake islet | 105/68 | 27.6 s |
| 48 | I stow the tally seal in my pack, wade back along the trail to the bank, and head for Hullen to take him up on his twelve-copper bargain — t… | Erzähler | open_run_duration | Bring the recovered seal to safety and follow the trail lead with Hullen | eel-catcher's hut on the river bank | 105/68 | 28.4 s |
| 49 | I thank the eel-catcher, drink from the crock, and walk to the ferryman's landing to catch Hullen's next pole-off and take him up on the twe… | Erzähler | open_run_duration | Reach Hullen and follow the reed-trail lead | the combed reed trail on the dead-ground bank | 105/68 | 28.4 s |
| 50 | I hand Hullen twelve coppers as bargained, then ask him to show me where the trail ends at the creek mouth and what he knows of what makes i… | Erzähler | open_run_duration | Pay the confirmed fee and follow the trail lead | the end of the combed reed trail on the dead-rush flat | 105/68 | 33.9 s |
| 51 | I hand Hullen the twelve coppers and ask if he'll pole me down toward the creek mouth in the morning, or if he means to leave that stretch o… | Erzähler | open_run_duration | Pay the confirmed wage and press for a guided trip to the creek mouth | the end of the combed reed trail on the dead-rush flat | 105/68 | 21.0 s |
| 52 | Agreed — first light at the raft, twelve coppers when I'm back on the bank. I'll see you in the morning, Hullen. | Erzähler | open_run_duration | Confirm the dawn run and break off for the day to rest and prepare | the end of the combed reed trail on the dead-rush flat | 105/68 | 19.0 s |
| 53 | I follow Hullen back to his cottage, accept the fish stew and a fire, and ask if I can sleep under his roof so I'm fresh for the first-light… | Erzähler | open_run_duration | Evening meal and rest at Hullen's cottage before the dawn run | the Marish log landing and ferryman's cottage | 105/68 | 17.1 s |
| 54 | I sit down to the second-day fish stew with bread and ask Hullen over supper what he's seen or heard of the grey-coat that passed the eel-ca… | Erzähler | open_run_duration | Eat supper and gather grey-coat information before sleeping | the Marish log landing and ferryman's cottage | 105/68 | 21.6 s |
| 55 | I accept the bed and the wash water with thanks, then turn in and sleep until Hullen wakes me at first light. | Erzähler | open_run_duration | Wash, sleep under Hullen's roof, wake at dawn for the run | the Marish log landing and ferryman's cottage | 105/68 | 14.7 s |
| 56 | A copper's fair, Hullen — I'll take the bed for the night and pay you the copper now. | Erzähler | open_run_duration | Accept the confirmed one-copper lodging offer and sleep for the dawn run | the Marish log landing and ferryman's cottage | 105/68 | 19.4 s |
| 57 | I eat the porridge, strap my sword where I can reach it, and step aboard the raft with Hullen — ready to be poled down the dead-ground bend … | Erzähler | open_run_duration | Begin the dawn run to the creek mouth on Hullen's raft | the combed reed trail on the dead-ground bank | 105/68 | 16.6 s |
| 58 | I thank Hullen, step onto the soft bank, and follow the waterline toward the creek mouth to search the old toll ford for the bronze tally se… | Erzähler | open_run_duration | Begin the tally seal search at the toll ford within Hullen's hour | the creek mouth in the marsh | 105/68 | 14.2 s |
| 59 | I search the drowned ford for the bronze tally seal — feeling through the mud around the recess and the sunken third post, and checking the … | Erzähler | open_run_duration | Recover the tally seal at the creek-mouth ford | the creek mouth in the marsh | 105/68 | 18.7 s |
| 60 | I pocket the bronze tally seal, wade back out of the shallows, and hurry along the waterline to where Hullen's raft waits on the bank. | Erzähler | open_run_duration | Return with the recovered tally seal within Hullen's hour | the Marish log landing and ferryman's cottage | 105/68 | 27.4 s |
| 61 | "Both boots on, Hullen — here's your twelve coppers," I say, paying him, then I step aboard the raft with Brava and settle in for the pole d… | Erzähler | open_run_duration | Pay the confirmed wage and continue with Hullen's promised show of the trail crossing | the Marish log landing and ferryman's cottage | 105/68 | 12.7 s |
| 62 | #pay dec.pay.t57.1 | System (Befehl) | open_run_duration | Pay Hullen's twelve-copper wage | the Marish log landing and ferryman's cottage | 105/68 | 3.6 s |
| 63 | Wage paid, Hullen — twelve coppers in your hand. I step over the gunwale with Brava and we push off down the dead-ground bend; show me the c… | Erzähler | open_run_duration | Pay confirmed and board for the promised show of the trail crossing | the Marish log landing and ferryman's cottage | 105/68 | 22.2 s |
| 64 | The wage is already in your palm from the card I paid — twelve coppers, no second payment owed. I step over the gunwale aboard the raft and … | Erzähler | open_run_duration | Board without double-paying and begin the promised poling to the crossing | the trail's crossing of the channel into the Marish rushes | 105/68 | 23.9 s |
| 65 | I study the combed crossing while Hullen holds the raft — where the trail enters the water and where it lifts out into the Marish rushes — t… | Erzähler | open_run_duration | Observe the crossing, then return and settle the wage on Hullen's own terms | the Marish log landing and ferryman's cottage | 105/68 | 20.9 s |
| 66 | #pay dec.pay.t58.1 | System (Befehl) | open_run_duration | Settle the twelve-copper wage now that both boots are on the bank | the Marish log landing and ferryman's cottage | 105/68 | 3.6 s |
| 67 | "Good — paid is paid. I'll take that cold supper, and I'll sleep here tonight so I'm ready at first light for the eel stakes. | Erzähler | open_run_duration | Accept supper and stay the night, ready for the promised first-light trip to the eel stake… | the Marish log landing and ferryman's cottage | 105/68 | 18.6 s |
| 68 | I eat a bowl of porridge and drink the tea, then take Brava by the collar and board the raft with Hullen. "Ready when the water is, Hullen —… | Erzähler | open_run_duration | Eat, board, and ride out at first light for the eel stakes job | the Marish log landing and ferryman's cottage | 105/68 | 21.1 s |
| 69 | I step ashore where Hullen holds the raft and follow the fresh prints and drag-mark toward the creek mouth, Brava at my side. | Erzähler | open_run_duration | Follow the fresh trail from the bank on foot toward the creek mouth | the creek mouth in the marsh | 105/68 | 21.5 s |
| 70 | I follow the trail with Brava toward the old toll ford, knife out, watching the mud ahead. | Erzähler | open_run_duration | Track the fresh prints toward the old toll ford with Brava | the old toll ford | 105/68 | 21.5 s |
| 71 | I watch the grey dog on the far bank, then speak to the man with the spear. "The fire's cold and something's dead upstream of us. That dog's… | Erzähler | open_run_duration | Get information and support before crossing the ford toward the tally seal and the grey do… | the old toll ford | 105/68 | 21.3 s |
| 72 | I wade the ford with Brava at my side, sword ready, making for the grey dog and the body at the toll post. | Erzähler | open_run_duration | Cross the ford and investigate the body at the toll post | the old toll ford | 105/68 | 26.1 s |
| 73 | I sheathe my sword and crouch a safe distance from the dog. "Easy — I'm not here for him. Brava, hold him with kindness if he'll let you." T… | Erzähler | open_run_duration | Calm the starving dog and search Osmund's body for the tally seal | the old toll ford | 105/68 | 22.2 s |
| 74 | I take the bronze tally seal and the candle-wax stub, then call across to Merrick: "It's Osmund. Dead two days, no wound — I've found the se… | Erzähler | open_run_duration | Take the seal and wax stub, report to Merrick, and arrange handling of Osmund's body | the old toll ford | 105/68 | 27.6 s |
| 75 | I help Merrick carry Osmund back across the ford, with Brava leading the dog, then make for the Glassmere Guild hall to turn in the tally se… | Erzähler | open_run_duration | Carry the body back and turn in The Warden's Bronze Tally at the Guild hall | the old toll ford | 105/68 | 36.7 s |
| 76 | #quests | System (Befehl) | open_run_duration | Verify quest turn-in state against the NOT ARRIVED engine result | the old toll ford | 105/68 | 3.6 s |
| 77 | At the Glassmere Guild hall desk I formally turn in The Warden's Bronze Tally: I present the bronze tally seal and report Osmund found dead … | Erzähler | open_run_duration | Turn in the tally quest at the Guild hall | the old toll ford | 105/68 | 16.2 s |
| 78 | I leave Osmund with the dog standing over him and set out from the ford for Glassmere, walking the Reedwater road to the Adventurers' Guild … | Erzähler | open_run_duration | Actually reach the Guild hall to turn in the tally quest | Adventurers' Guild hall, Glassmere | 105/68 | 40.0 s |
| 79 | I take the fifty-five coppers from the counter and ask the clerk: "The tally contract's closed now, aye? And what's on the board worth a mor… | Erzähler | open_run_duration | Confirm the tally turn-in is recorded and pick up new work at the Guild desk | Adventurers' Guild hall, Glassmere | 105/68 | 25.3 s |
| 80 | I point at the Rabid Dog contract and tell the clerk: "That one — the roadside dog. And this beast followed me the whole way here; it's got … | Erzähler | open_run_duration | Accept the Rabid Dog contract and adopt the grey dog | Adventurers' Guild hall, Glassmere | 105/68 | 25.8 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 4 (notiert vor Zug 5): Board shows five contracts; Rabid Dog is the only one at my level. Note says present: nobody besides Alaric, yet narrator shows clerks and adventurers.
- zu Zug 6 (notiert vor Zug 7): The WARENANGEBOT result appeared after paying with the stone — fee may already be processed; will verify before paying twice.
- zu Zug 7 (notiert vor Zug 8): Registration confirmed: plate received, 30 copper left. Clerk explicitly invites activation at the desk.
- zu Zug 20 (notiert vor Zug 21): HUD location still shows Guild hall despite arrival narration; engine confirmed the search at the ford.
- zu Zug 21 (notiert vor Zug 22): The engine twice showed me still at the Guild hall despite arrival narration; I restate travel and treat Osmund's answers as pending arrival.
- zu Zug 23 (notiert vor Zug 24): Engine showed the action as 'arrival pending' twice; treat travel as confirmed only now that the scene names the hut.
- zu Zug 25 (notiert vor Zug 26): Arrival at the eel weirs is now confirmed by the HUD; Hullen's landing is across the river and the raft is unattended, so crossing depends on the ferryman answering.
- zu Zug 26 (notiert vor Zug 27): Hullen refuses to quote unbidden and demands Alaric name an offer; grey-coat watched the crooked weir like a hiding spot, and something heavy crossed to the Marish that night.
- zu Zug 27 (notiert vor Zug 28): Engine claims no price was named, but the narrator quoted one silver two copper total; I verify my purse before paying.
- zu Zug 30 (notiert vor Zug 31): Hullen lowered his own price to twelve copper and confirmed the tally; the engine previously demanded a single coin-word total.
- zu Zug 31 (notiert vor Zug 32): Payment card (12 cp) issued but unpaid; Hullen wants the tally on the far side, so payment waits until the landing.
- zu Zug 33 (notiert vor Zug 34): The twelve-copper payment card lapsed with the crossing before the #pay landed, yet the narrator shows Hullen sweeping the coppers into his purse — contradiction between System and narration to note; wallet balance unconfirmed, so I verify next.
- zu Zug 34 (notiert vor Zug 35): Payment for the twelve-copper bargain was already recorded in the narration, so the lapsed card is explained; contradiction noted earlier is settled.
- zu Zug 37 (notiert vor Zug 38): Hullen confirms the weir line sits below the dead-ground bend where the corpse-candle light appeared — possible lead for the tally quest later.
- zu Zug 38 (notiert vor Zug 39): Fresh goose feathers along the near waterline and a grey-coat moving downstream are new HUD signs; the lead about the trail beyond the weir is still open.
- zu Zug 39 (notiert vor Zug 40): The engine result 'Warenangebot (1)' shows an open trade offer with no visible panel details — may be Hullen's crossing fee, worth checking before relying on it.
- zu Zug 41 (notiert vor Zug 42): Crossing back cost 2 copper as pole-ferry fare, now recorded; Hullen's twelve-copper promise to show where the reed trail goes is still open.
- zu Zug 42 (notiert vor Zug 43): HUD still shows Hullen's crossing-fee offer and eel-stakes request as open despite the fare being paid; tally quest still open, no owner named.
- zu Zug 43 (notiert vor Zug 44): HUD still lists the grey-coat ferry offer as open despite the fare being paid — old panel entry, not blocking; Hullen's twelve-copper showing is confirmed as a promise.
- zu Zug 44 (notiert vor Zug 45): HUD confirms Hullen's bargain and eel-stakes offers as open; the tally quest may connect to the stake on the islet.
- zu Zug 47 (notiert vor Zug 48): Tally seal recovered by hand despite the search failure — quest may now be ready to turn in; no sign of who pressed it recently.
- zu Zug 48 (notiert vor Zug 49): Quest still lists the seal as open despite recovering it — may need a turn-in or further step; the eel-catcher is a separate person from Hullen, who poles from the landing.
- zu Zug 49 (notiert vor Zug 50): HUD now confirms the bargain is due: twelve coppers not yet paid; the tally-seal quest entry still lists the seal as open despite recovering it.
- zu Zug 50 (notiert vor Zug 51): HUD still lists the twelve coppers as unpaid and the tally seal as open despite recovery and Hullen's completed showing — the wage will fall due again once paid; trail ends abruptly, one-way only.
- zu Zug 51 (notiert vor Zug 52): Hullen refuses payment until after the run; the payment card remains unpaid and correct. He will only set me down this side of the creek mouth and wait about an hour.
- zu Zug 52 (notiert vor Zug 53): Narrator had us both walk back to the landing despite the NOT ARRIVED result; now following Hullen's confirmed offer of stew, fire and first light.
- zu Zug 53 (notiert vor Zug 54): ACTIVE SCENE shows Hullen as 'Snare-Hound A' in the presence line — likely a panel labeling slip, worth watching.
- zu Zug 55 (notiert vor Zug 56): Engine demands a named binding offer; Hullen has now named one copper for bed and roof.
- zu Zug 56 (notiert vor Zug 57): HUD time still reads Day 2, 17:29 despite the completed night's lodging and dawn wake — likely a stale panel; narration confirms morning. The twelve-copper wage card remains due only on my return to the bank.
- zu Zug 57 (notiert vor Zug 58): HUD time still stale at Day 2 evening despite narration of dawn; Hullen will pole home after about an hour.
- zu Zug 58 (notiert vor Zug 59): HUD still stale (Day 2 evening) despite dawn travel; empty recess where the seal once sat.
- zu Zug 59 (notiert vor Zug 60): HUD time is stale again (Day 2 evening despite dawn). The seal was found on the far bank with a fresh pry scratch — hands placed it there.
- zu Zug 60 (notiert vor Zug 61): HUD time reads Day 2, 19:49 evening — stale again despite the dawn run's narration.
- zu Zug 63 (notiert vor Zug 64): Payment card dec.pay.t58.1 is a duplicate — the t57 card was already PAID (wallet 59→47). Engine still blocks 'go' but narrator shows Hullen holding the coin.
- zu Zug 64 (notiert vor Zug 65): HUD time still reads Day 2 evening at the crossing; engine blocked the earlier 'go' but the raft is now underway, so travel seems accepted.
- zu Zug 65 (notiert vor Zug 66): Narrator shows Hullen counting the coin and calling it paid, but the engine card is still NOT PAID — paying to match the engine.
- zu Zug 66 (notiert vor Zug 67): The narrator settled Hullen's wage on the bank; the t58 card is gone and the engine confirms nothing owed — the earlier duplicate-payment confusion is fully resolved.
- zu Zug 67 (notiert vor Zug 68): HUD 'Here' still lists the paid wage as an open debt and the ferry promise as pending, though the narrator settled both — engine-vs-narrator lag continues.
- zu Zug 68 (notiert vor Zug 69): Engine still lists the landing as location and shows the wage and ferry promise as open, though the narrator has settled all three — lag persists.
- zu Zug 70 (notiert vor Zug 71): Engine labels the dog 'Grey Dog A · HP 23/23 · MEDIUM' — an actual combat target; the cold brazier may mean the keeper is the dead thing.
- zu Zug 71 (notiert vor Zug 72): Merrick will hold the bank but not wade in; Brava insists on coming.
- zu Zug 72 (notiert vor Zug 73): The dog seems to be guarding or seeking help over the body, not hostile yet.
- zu Zug 73 (notiert vor Zug 74): Seal found in the coat lining with a wax stub; quest 'The Warden's Bronze Tally' is still listed as open, so it may need #quest turn-in or a Guild visit to record.
- zu Zug 74 (notiert vor Zug 75): Quest flagged READY FOR TURN-IN at the engine level; narrator lag persists on location and the Hullen wage/debt promises.
- zu Zug 75 (notiert vor Zug 76): Narrator showed a full Guild turn-in and payment of 5s5c, but the newest engine result says Alaric never left the ford; HUD still lists him there. Need a panel check before trusting the coin or the closure.
- zu Zug 76 (notiert vor Zug 77): Narrator showed a completed turn-in with 5s5c paid, but the newest quest panel still lists the tally as active and the engine said NOT ARRIVED — location and turn-in are unconfirmed; re-performing explicitly.
- zu Zug 77 (notiert vor Zug 78): Narrator previously showed a completed Guild turn-in and payment, but the engine and quest panel still place Alaric at the ford with the tally active; treating that as unreliable lag.
- zu Zug 78 (notiert vor Zug 79): The engine refused the turn-in last turn, but the narrator now shows the clerk closing the contract and paying 55c; quest panel still needs rechecking. The Grey Dog is listed as present at the Guild hall, though the narrator left it lying at the ford.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t12 | 13 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Rabid Dog on the Verge** — active (Zug 8) → completed (Zug 16), READY
  - Aufgabe: Kill 1 rabid feral dog at the public roadside verge outside Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 rabid feral dog killed at the public roadside verge outside Glassmere.
- **Cull the Spiders in the Old Rope-Walk Mill** — expired (Zug 75)
  - Aufgabe: Kill 4 giant web spiders at the derelict rope-walk mill on the Reedwater. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 giant web spiders killed at the derelict rope-walk mill on the Reedwater.
- **Wolves at the Ferry Ford** — expired (Zug 75)
  - Aufgabe: Kill 3 grey timber wolves at the alder bottoms above the Ferry Ford. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 grey timber wolves killed at the alder bottoms above the Ferry Ford.
- **Clear Glimmerdeep Grotto, level 1** — expired (Zug 75), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **The Warden's Bronze Tally** — active (Zug 19), READY
  - Aufgabe: Recover the warden's bronze tally seal left at the old toll ford and bring it to the Guild.
  - Endzustand: The bronze tally seal is found at the old toll ford and returned to the Guild for the client.
- **Rabid Dog on the Verge** — active (Zug 80)
  - Aufgabe: Kill 1 rabid feral dog at the public roadside verge outside Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 rabid feral dog killed at the public roadside verge outside Glassmere.

## Auffälligkeiten

- Zug 7, Nachricht 13 (planner_repaired): the planner's first answer needed a repair
- Zug 72, Nachricht 144 (extraction_repaired): the extractor's first answer needed a repair
- Zug 78, Nachricht 156 (extraction_repaired): the extractor's first answer needed a repair
- Spieler: 13× keine gültige JSON-Entscheidung (Züge 4, 11, 12, 16, 20, 21, 29, 33, 37, 46, 47, 70, 75)
- Einrichtung: reload restored test chat "Avereth Live 20261208-002714Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: ambient 2, guild_canon 1, guild_canon_price 1, world_rule 5, party_decision 5, plan_evidence 1, no_go 2, time_authority 5, scene_context 15, engine_owned_fact 4, quest 1, schema 16, passage 4, npc_continuity 4, arrival_evidence 2, travel_time 3, knowledge_source 5, anchor_first_contact 2, regard_evidence 4, thread_change 15, offer 2, engine_recovery 1, plan_place 1, standpoint_evidence 1, regard_holder 1, object_identity 4, object 1, quest_dependency 3, regard_value 1, anchor_value 2, anchor_scope 1, time_cap 1, thread_source 2, quest_goal 1, engine_owned_combat 1, group_unclear 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 13/80 Erstantworten ungültig (16.3 %); 13 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 73 | 1 | 2.0 s | 4.7 s | 14468 | 12544 | 151 | 81 | stop 73 | 0 |
| narrator | 71 | 0 | 6.6 s | 9.7 s | 13302 | 8960 | 515 | 93 | stop 71 | 0 |
| extract | 73 | 2 | 7.1 s | 14.0 s | 16380 | 13568 | 898 | 425 | stop 73 | 0 |
| board | 3 | 1 | 9.1 s | 17.2 s | 3625 | 3072 | 1348 | 23 | stop 3 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 33:42 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 14.5 s) | 0:35 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 26:29 min — Median 20.0 s, p90 30.4 s, max 40.8 s |
| 80 Züge, Spieler-Entscheidung | 3:09 min — Median 1.6 s, 13 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 3:05 min / 0:34 min / 8:29 min / 9:48 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 22.2 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 14:49 min, 80 Züge ≈ 29:38 min (ohne Einrichtung) |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (432 Dateien, Größe und Zeit): unverändert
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
