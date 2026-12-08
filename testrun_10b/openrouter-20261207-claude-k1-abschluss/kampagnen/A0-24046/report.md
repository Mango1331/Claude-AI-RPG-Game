# Avereth Live-Test 20261207-223731Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** rogue (rogue.razor_cut, rogue.piercing_thrust) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Rogue: a resourceful scout who remembers names, keeps a budget and prefers to see the ground before committing.
- **Züge:** 80 · **Dauer:** 19:51 min · **LLM-Aufrufe der Engine/des Erzählers:** 209
- **Beobachtete Abdeckung:** 9 unterschiedliche gebuchte Reiseziele · 5 Kämpfe · 2 Verkäufe (10 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 13
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 851f62782682 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8903, Start 25.1 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/A0-24046/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/A0-24046/api/v1/models: 434 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, z-ai/glm-5.2:tee, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-223731Z-roadside_livelihood“, Seed 24046 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select the Rogue base class | public roadside verge outside Glassmere | 80/60 | 3.1 s |
| 2 | I choose Razor Cut and Piercing Thrust as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation by picking two legal Rogue skills | public roadside verge outside Glassmere | 80/60 | 2.7 s |
| 3 | I walk into Glassmere and look for the Adventurers' Guild hall, asking a passerby for directions along the way. | Erzähler | open_run_duration | Reach town and find the Guild to look for work | Adventurers' Guild hall, Glassmere | 80/60 | 17.8 s |
| 4 | I walk up to the counter and greet the clerks. "I'm new in town and looking to register as an adventurer — what do I need to do?" | Erzähler | open_run_duration | Register at the Guild and see about contracts | Adventurers' Guild hall, Glassmere | 80/60 | 16.4 s |
| 5 | I give my name as Alaric and hand over two silver. "Alaric — there's my name and coin." | Erzähler | open_run_duration | Pay the registration fee and sign the roll | Adventurers' Guild hall, Glassmere | 80/60 | 12.5 s |
| 6 | I take the plate with a nod of thanks and walk over to the noticeboard to read the Novice contracts at the bottom. | Erzähler | open_run_duration | Look for a suitable novice contract | Adventurers' Guild hall, Glassmere | 80/60 | 11.9 s |
| 7 | I take the 'Adder in the Culvert' contract from the board and bring it to the grey-haired clerk. "I'll take this one — please make it active… | Erzähler |  | Accept a suitable novice contract | Adventurers' Guild hall, Glassmere | 80/60 | 10.9 s |
| 8 | I tuck the contract slip safely into my coat and head out the north gate toward the stone culvert where the verge dips. | Erzähler | open_run_duration | Travel to the culvert to hunt the adder | stone culvert beneath the north road | 80/60 | 11.7 s |
| 9 | I crouch by the flattened silt on the culvert's lip and examine the sign and the water's edge for tracks or a basking spot, keeping clear of… | Erzähler | open_run_duration | Scout the culvert mouth before committing to the hunt | stone culvert beneath the north road | 80/60 | 11.4 s |
| 10 | I draw my knife and strike at the adder's head from behind while it lies unaware in the shallows. | Erzähler | open_run_duration | Ambush the adder to fulfil the contract | stone culvert beneath the north road | 80/60 | 8.8 s |
| 11 | I creep those six quiet steps down the open bank to the water's edge, keeping my eyes on the adder, then strike at its head from behind. | Engine (Menü/Rückfrage) | open_run_duration | Close to ENGAGED and ambush the unaware adder | stone culvert beneath the north road | 80/60 | 5.1 s |
| 12 | I creep the six quiet steps down the open bank to the water's edge, keeping my eyes on the adder. | Erzähler | open_run_duration | Close to ENGAGED before striking | stone culvert beneath the north road | 80/60 | 8.7 s |
| 13 | I strike with my knife at the adder's head from here, bringing the blade straight down past the reed screen. | Erzähler | open_run_duration | Kill the unaware adder to complete the contract | stone culvert beneath the north road | 80/60 | 8.5 s |
| 14 | I wade the two paces into the shallows to the adder's head and bring the knife down on its skull. | Erzähler | open_run_duration | Close to ENGAGED by wading, then strike the unaware adder | stone culvert beneath the north road | 80/60 | 11.4 s |
| 15 | I wade the two paces into the shallows toward the adder's head. | Erzähler | open_run_duration | Close to ENGAGED so the knife strike is in range | stone culvert beneath the north road | 80/60 | 10.2 s |
| 16 | I bring the knife down on the adder's skull. | Erzähler | open_run_duration | Kill the unaware adder at ENGAGED range to complete the contract | stone culvert beneath the north road | 80/60 | 9.9 s |
| 17 | I collect the adder's skin and fangs, dry off on the bank, and head back to the Caelreth Guild hall to report the completed contract. | Erzähler | open_run_duration | Turn in the adder contract at the Guild | stone culvert beneath the north road | 80/60 | 11.7 s |
| 18 | I lay the contract slip on the counter and hand the clerk the skin and two fangs. "The adder in the culvert is dealt with — one defeated, an… | Erzähler | open_run_duration | Turn in the adder contract at the Guild counter | Adventurers' Guild hall, Glassmere | 80/60 | 18.6 s |
| 19 | #assign DEX 3 WIL 2 | System (Befehl) | open_run_duration | Spend the 5 free stat points from level 2 | Adventurers' Guild hall, Glassmere | 80/60 | 2.8 s |
| 20 | #assign AGI 3 WIL 2 | System (Befehl) | open_run_duration | Spend the 5 free stat points (correct stat names) | Adventurers' Guild hall, Glassmere | 80/60 | 2.8 s |
| 21 | I look at the notice board for the next contract and ask the clerk, "What's on the board worth taking for someone my level?" | Erzähler | open_run_duration | Find the next contract and ask the clerk for advice | Adventurers' Guild hall, Glassmere | 80/60 | 15.2 s |
| 22 | "Wolves, I think — coin for certain work. I'll take the wolves contract." | Erzähler | open_run_duration | Accept the North Verge wolf cull contract | Adventurers' Guild hall, Glassmere | 80/60 | 10.1 s |
| 23 | I take the contract slip and set out up the north road toward the verge, keeping to cover and watching the long grass for tracks or a kill s… | Erzähler | open_run_duration | Travel north to the wolf verge and scout before committing | north road verge outside Glassmere | 80/63 | 10.5 s |
| 24 | I keep along the wall toward the drove fold, scanning the grass and checking the ground for tracks, droppings or the remains of a kill. | Erzähler | open_run_duration | Scout toward the fold for wolf sign | north road verge outside Glassmere | 80/63 | 13.1 s |
| 25 | I hold still in the wall's shadow and watch the grass around the carcass — if more wolves come to the kill, I count them before I strike. | Erzähler | open_run_duration | Scout for the rest of the pack before attacking | north road verge outside Glassmere | 80/63 | 10.1 s |
| 26 | I wait for the wolf to settle deeper into feeding, then creep through the grass in the wind's lee and strike it from behind with my dagger. | Erzähler | open_run_duration | Ambush the unaware wolf | north road verge outside Glassmere | 80/63 | 11.2 s |
| 27 | I creep along the shallow dip through the grass with the wind in my favour and strike the feeding wolf from behind with my dagger. | Erzähler | open_run_duration | Ambush Wolf A while it feeds | north road verge outside Glassmere | 80/63 | 12.9 s |
| 28 | I rise the last two paces and drive my dagger down into the wolf's neck at the base of the skull. | Erzähler | open_run_duration | Complete the ambush strike on Wolf A | north road verge outside Glassmere | 80/63 | 7.4 s |
| 29 | I hold the blade down and keep my weight on it until the wolf stops moving, then check the grass for the rest of the pack before going to th… | Erzähler | open_run_duration | Complete the kill on Wolf A and stay alert for other pack members | north road verge outside Glassmere | 80/63 | 16.0 s |
| 30 | I wrench the blade free and drive it down again through the base of the skull, then put my boot on its neck and finish it. | Erzähler | open_run_duration | Complete the kill on the thrashing Wolf A before it tears free | north road verge outside Glassmere | 80/63 | 9.2 s |
| 31 | I close the two paces to the wolf, step inside its lunge, and drive my dagger into its neck again. | Engine (Menü/Rückfrage) | open_run_duration | Reach ENGAGED and finish Wolf A | north road verge outside Glassmere | 80/63 | 4.3 s |
| 32 | I close the two paces into ENGAGED range and use Basic Attack: drive my dagger into its neck again. | Erzähler | open_run_duration | Answer the clarify prompt with Basic Attack and finish Wolf A | north road verge outside Glassmere | 80/63 | 9.2 s |
| 33 | I wipe my blade on the grass, bind my cut forearm, and stalk the verge toward where the two remaining wolves would have heard the shrieking,… | Erzähler | open_run_duration | Continue the cull against the remaining pair, scouting first before engaging | north road verge outside Glassmere | 80/63 | 14.0 s |
| 34 | I stalk low out of the wind toward the big wolf, keeping the hummock between us, and if I reach it unseen I strike its neck with Basic Attac… | Erzähler | open_run_duration | Ambush Wolf B while the pack is unaware | north road verge outside Glassmere | 80/63 | 10.6 s |
| 35 | I strike the big wolf's neck with Basic Attack before it can rise. | Erzähler | open_run_duration | Ambush Wolf B with a killing strike from behind | north road verge outside Glassmere | 80/63 | 10.7 s |
| 36 | I back away slowly, keeping my dagger low and my eyes on both wolves, and retreat toward the hummock without turning my back. | Erzähler | open_run_duration | Disengage from two aware wolves at LONG and reset the stalk | north road verge outside Glassmere | 80/63 | 14.7 s |
| 37 | I slip back around the hummock and make for the road toward Glassmere, leaving the two wolves behind. | Erzähler | open_run_duration | Break off from two aware wolves and head for town; 1/4 kills, the howl may summon more | Glassmere | 80/67 | 10.2 s |
| 38 | I stop the first passerby and ask where the Guild hall is in Glassmere. | Erzähler | open_run_duration | Find the Guild hall to learn the contract turn-in and local opportunities | Glassmere | 80/67 | 9.6 s |
| 39 | I walk into the Guild hall and approach the clerk's desk, asking what contracts are posted and whether I can report progress on 'Cull the Wo… | Erzähler | open_run_duration | Check Guild board and contract status | Adventurers' Guild hall, Glassmere | 80/68 | 13.3 s |
| 40 | I ask the clerk to sign me on for 'The Old Tusked Boar' contract and mark it active on my slate. | Erzähler | open_run_duration | Accept a second Novice contract at the Guild desk | Adventurers' Guild hall, Glassmere | 80/68 | 11.5 s |
| 41 | I take the boar slip and ask the clerk where on Rope Street I can sell wolf skins, then head there to get an offer for my wolf pelts. | Erzähler | open_run_duration | Sell wolf pelts to the Rope Street buyer before hunting the boar, since the boar's level e… | buyer down Rope Street | 80/68 | 13.4 s |
| 42 | I ask how much he'll pay in total for one wolf pelt and one set of wolf fangs together. | Erzähler | open_run_duration | Get a binding total for the pelts before selling | buyer down Rope Street | 80/68 | 9.0 s |
| 43 | I accept — I hand over the pelt and fangs for the eight coppers, and ask if he'd pay for a boar hide too, since I'm taking a boar contract. | Erzähler | open_run_duration | Complete the pelt sale and probe for future trade | buyer down Rope Street | 80/68 | 13.1 s |
| 44 | I hand the adder skin over and ask what he'll pay for it. | Erzähler | open_run_duration | Sell the adder skin to the Rope Street buyer | buyer down Rope Street | 80/68 | 12.8 s |
| 45 | I accept — the skin and the fang pair together, one silver and two coppers. |  | open_run_duration | Sell the adder skin and fangs | buyer down Rope Street | 80/68 | 5.9 s |
| 46 | I sell the adder skin and the fang pair together for one silver and two coppers. |  | open_run_duration | Complete the adder skin sale | buyer down Rope Street | 80/68 | 7.3 s |
| 47 | I sell the adder skin. | Erzähler | open_run_duration | Retry the adder skin sale with simpler wording | buyer down Rope Street | 80/68 | 16.1 s |
| 48 | I sell the adder fangs for two coppers, then set out west before the light fails to scout the boar rigs past the second stile. | Erzähler | open_run_duration | Finish the sale and head for the boar contract while light allows scouting | the westfield turnip rigs | 80/68 | 13.5 s |
| 49 | I follow the trail's direction as far as the last usable light allows, marking where the boar broke toward the orchard road, then head back … | Erzähler | open_run_duration | Scout briefly, then withdraw safely and recover overnight | the inn he knew in Glassmere | 80/68 | 13.0 s |
| 50 | I take a room at the inn for the night and sleep until morning. | Erzähler | open_run_duration | Recover overnight at the inn before the boar hunt | the inn he knew in Glassmere | 80/68 | 10.5 s |
| 51 | Three coppers for the room with supper, then — I'll take that, and the bed for the night. | Erzähler | open_run_duration | Book room and supper, sleep until morning | the inn he knew in Glassmere | 80/68 | 11.3 s |
| 52 | I hand her the three coppers and take the supper, then go up to bed and sleep until morning. | Erzähler | open_run_duration | Complete the booked room: pay, eat supper, sleep till morning | end room upstairs | 80/68 | 16.8 s |
| 53 | #status | System (Befehl) | open_run_duration | Confirm time and rested condition after the night at the inn | end room upstairs | 80/68 | 3.2 s |
| 54 | I check the map and ask the innkeeper whether the north verge road is passable after the rain, then set out for the wolf grounds on the Nort… | Erzähler | open_run_duration | Resume the wolf contract (3 kills left) at a level-appropriate target | north road verge outside Glassmere | 80/68 | 13.1 s |
| 55 | I creep toward the wolves at the ewe carcass using the ditch for cover and downwind, then strike the nearer wolf with my dagger. | Engine (Menü/Rückfrage) | open_run_duration | Hunt wolves for the contract | north road verge outside Glassmere | 80/68 | 9.1 s |
| 56 | I creep toward the wolves at the ewe carcass, using the ditch for cover and staying downwind. | Erzähler | open_run_duration | Approach the remaining wolves stealthily before striking | north road verge outside Glassmere | 80/68 | 13.8 s |
| 57 | I rush the nearer wolf from the cattle gap and strike it with my dagger while it feeds. | Erzähler | open_run_duration | Attack the nearer wolf for the wolf contract | north road verge outside Glassmere | 80/68 | 16.5 s |
| 58 | I rush the lean wolf and strike it with my dagger. | Engine (Menü/Rückfrage) | open_run_duration | Attack the nearer wolf for the wolf contract | north road verge outside Glassmere | 80/68 | 5.8 s |
| 59 | I close the twenty paces to the ewe carcass and engage the lean wolf at the fold's corner, dagger up. | Erzähler | open_run_duration | Reach the wolves at the carcass so the engine can register a target, then strike | north road verge outside Glassmere | 80/68 | 12.3 s |
| 60 | I strike Wolf A with my dagger. | Erzähler | open_run_duration | Attack the engaged lean wolf for the wolf contract | north road verge outside Glassmere | 64/68 | 9.0 s |
| 61 | I finish Wolf A with a Basic Attack. | Erzähler | open_run_duration | Kill the wounded wolf before it bites again | north road verge outside Glassmere | 64/68 | 9.9 s |
| 62 | I rush the lean wolf before it turns and strike it with my dagger. | Erzähler | open_run_duration | Kill Wolf B for the wolf contract while it hesitates | north road verge outside Glassmere | 64/68 | 11.1 s |
| 63 | I strike Wolves B with my dagger — a Basic Attack. | Erzähler | open_run_duration | Continue the wolf contract: kill Wolf B while it is engaged at short range | north road verge outside Glassmere | 64/68 | 8.5 s |
| 64 | I close the distance into ENGAGED range and strike Wolves B with my dagger — a Basic Attack. | Erzähler | open_run_duration | Kill Wolf B for the wolf contract | north road verge outside Glassmere | 57/68 | 10.7 s |
| 65 | I finish Wolves B with a Basic Attack. | Erzähler | open_run_duration | Kill the wounded wolf for the wolf contract | north road verge outside Glassmere | 57/68 | 10.1 s |
| 66 | I move to the big gray wolf lying in the grass and strike it with a Basic Attack before it can rise. | Engine (Menü/Rückfrage) | open_run_duration | Kill the fourth wolf to complete the contract | north road verge outside Glassmere | 57/68 | 6.0 s |
| 67 | #quest Cull the Wolves on the North Verge | System (Befehl) | open_run_duration | Check the contract tally and whether the gray wolf counts as a kill | north road verge outside Glassmere | 57/68 | 3.8 s |
| 68 | I wake the nearer living wolf with a nudge of my boot and step back with my dagger ready, then attack it — a Basic Attack. | Engine (Menü/Rückfrage) | open_run_duration | Kill the fourth wolf to finish the contract | north road verge outside Glassmere | 57/68 | 5.6 s |
| 69 | I back away toward the drove fold and wait with my dagger ready, watching for the pack the big wolf called — if any wolves approach and atta… | Erzähler | open_run_duration | Resolve the missing fourth wolf kill by drawing the pack in | north road verge outside Glassmere | 57/68 | 14.9 s |
| 70 | I step out and strike Wolves C with a Basic Attack while it is still in SHORT range. | Erzähler | open_run_duration | Kill the fourth wolf to complete the contract | north road verge outside Glassmere | 38/68 | 14.1 s |
| 71 | I finish Wolves C with a Basic Attack. | Erzähler | open_run_duration | Kill the fourth wolf to complete the contract | north road verge outside Glassmere | 38/68 | 10.8 s |
| 72 | #assign VIT 5 | System (Befehl) | open_run_duration | Spend the five free stat points on vitality for stamina and wounds | north road verge outside Glassmere | 38/68 | 3.8 s |
| 73 | I head back along the north road into Glassmere and turn in the completed contract at the Guild hall. | Erzähler | open_run_duration | Turn in the finished wolf cull at the Guild | Adventurers' Guild hall, Glassmere | 38/68 | 12.3 s |
| 74 | #skills | System (Befehl) | open_run_duration | Accept the Guarded Riposte Step skill offer | Adventurers' Guild hall, Glassmere | 38/68 | 3.5 s |
| 75 | #skill Guarded Riposte Step | System (Befehl) | open_run_duration | Accept the pending skill offer | Adventurers' Guild hall, Glassmere | 38/68 | 3.5 s |
| 76 | #skill Guarded Riposte Step | System (Befehl) | open_run_duration | Accept the pending Guarded Riposte Step skill offer | Adventurers' Guild hall, Glassmere | 38/68 | 3.5 s |
| 77 | I ask the Guild clerk how I can accept the Guarded Riposte Step skill offer, since the System lists it as unknown. | Erzähler | open_run_duration | Resolve the unaccepted skill offer via the clerk | Adventurers' Guild hall, Glassmere | 38/68 | 16.4 s |
| 78 | I thank the clerk and head for the healer on Glass Lane to have my torn leg treated. | Erzähler | open_run_duration | Treat the leg wound, then pursue the boar contract in the morning | healer on Glass Lane | 38/68 | 14.9 s |
| 79 | I accept the price and pay her six silver for the stitches and cauterizing. | Erzähler | open_run_duration | Pay the healer's six-silver offer and get the leg treated | healer on Glass Lane | 38/68 | 12.2 s |
| 80 | I thank Maren and ask whether I can rest on her stool or should find a bed for the night. | Erzähler | open_run_duration | Recover overnight and continue the boar contract | healer on Glass Lane | 38/68 | 10.6 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 5 (notiert vor Zug 6): Measuring stone read me as F-rank; plate received. Registration cost 2 silver (20 copper).
- zu Zug 6 (notiert vor Zug 7): Board shows five novice contracts; adder (L1, 4 silver) and charcoal-burner's hut (L2, 5 silver) suit a level 1 Rogue.
- zu Zug 8 (notiert vor Zug 9): Contract ACTIVE (0/1 adder). Culvert mouth is low and dark; fresh drag sign on the near lip.
- zu Zug 9 (notiert vor Zug 10): Adder is unaware, HP 20/20; open bank behind it offers retreat if needed.
- zu Zug 14 (notiert vor Zug 15): Prototype resolves only one action type per message, so movement and strike must be split across turns.
- zu Zug 16 (notiert vor Zug 17): Adder defeated by ambush crit, +60 XP, loot in pouch. Heron flew off north.
- zu Zug 19 (notiert vor Zug 20): The stat is spelled AGI, not DEX — assignment failed and must be retried.
- zu Zug 21 (notiert vor Zug 22): Clerk confirms wolves travel together — may face a group above one encounter's worth; prepare accordingly before leaving.
- zu Zug 26 (notiert vor Zug 27): Engine has not resolved the approach or strike yet — waiting for Stealth and attack results before assuming the kill.
- zu Zug 27 (notiert vor Zug 28): Narrator has twice declined to resolve the strike; commit it plainly as a single action this turn.
- zu Zug 28 (notiert vor Zug 29): Engine still has not rolled the strike; narrator shows the blade going home. Wolf A was SHORT and unaware at the strike.
- zu Zug 29 (notiert vor Zug 30): Engine still hasn't rolled any strike or wound — third turn on the same kill; the shriek risks drawing other wolves and SEARCH for the pack failed.
- zu Zug 30 (notiert vor Zug 31): Engine refused the strike because Wolf A sits at SHORT — the attack must be paired with an explicit move into range. Search for the pack failed, so the rest of the four may still be out there.
- zu Zug 32 (notiert vor Zug 33): Wolf A finally defeated for 60 XP; contract at 1/4. Remaining pair is alerted and together — engaging them at 80/85 HP may be too risky.
- zu Zug 33 (notiert vor Zug 34): Wolves B and C both unaware at LONG; B (28 HP) is scenting the wind — I must approach from downwind and take B first, since C is the weaker.
- zu Zug 35 (notiert vor Zug 36): Third refusal on this strike: the engine will not combine closing distance with Basic Attack at LONG, so range must be closed as its own action. Both wolves now aware — the ambush window is gone.
- zu Zug 36 (notiert vor Zug 37): The big wolf howled once toward the road — possibly calling the pack. Third failed strike was a range problem: closing distance must be a separate action from the attack.
- zu Zug 37 (notiert vor Zug 38): Contract still 1/4, not turn-in ready. Arrived in Glassmere safely.
- zu Zug 38 (notiert vor Zug 39): At the Guild hall entrance; contract still 1/4, not turn-in ready.
- zu Zug 39 (notiert vor Zug 40): Clerk confirmed turn-in pays only at four kills; she advised selling skins to a Rope Street buyer, not the Guild.
- zu Zug 42 (notiert vor Zug 43): Half a day's light left; buyer keeps banker's hours, so sell before heading west.
- zu Zug 46 (notiert vor Zug 47): Two sale attempts failed on planner error, not in-world refusal; simplifying phrasing and splitting skin from fangs.
- zu Zug 48 (notiert vor Zug 49): Boar contract target is L4–7 against my level 2; need preparation or allies before engaging.
- zu Zug 49 (notiert vor Zug 50): Trail scouted; wallow near orchard road half a mile from the rigs. Boar is L4–7 vs my level 2 — should consider allies or preparation before engaging.
- zu Zug 51 (notiert vor Zug 52): Engine already recorded the 3 cp payment and purchase before the narrator's hand-over line; treating the payment as made and confirming it.
- zu Zug 52 (notiert vor Zug 53): HUD still shows Day 1 19:10 while the narrator describes waking at morning; checking the authoritative status before heading out.
- zu Zug 53 (notiert vor Zug 54): Engine said 'arrival pending' for sleep before narrator confirmed the night; status confirms rested, Day 2 morning, wolves 1/4.
- zu Zug 54 (notiert vor Zug 55): HUD time still shows Day 1 evening while narrator describes Day 2 morning; newest System panel confirms rested and Day 2. The big wolf's level howl may mean more wolves are coming.
- zu Zug 56 (notiert vor Zug 57): A level howl may summon more wolves; only two wolves visible so far.
- zu Zug 57 (notiert vor Zug 58): Narrator repeats the pre-attack setup without resolving the strike; the big wolf's howl may summon packmates, so striking quickly matters.
- zu Zug 59 (notiert vor Zug 60): Targets now registered as ENGAGED after closing; previous no-target refusals resolved.
- zu Zug 60 (notiert vor Zug 61): Wolf A at 4 HP, likely dies to the strike; Wolf B still holds back at the carcass.
- zu Zug 61 (notiert vor Zug 62): Level 3 reached; 5 free stat points to assign. Contract at 2/4.
- zu Zug 66 (notiert vor Zug 67): The gray wolf that howled is not a targetable actor in the System's view, though the HUD shows Wolves A and B as the only dead ones — the third kill may be one of them.
- zu Zug 68 (notiert vor Zug 69): The active scene shows no targetable actors despite the quest showing 3/4; the two living wolves and the gray one cannot be attacked directly.
- zu Zug 71 (notiert vor Zug 72): Fourth wolf defeated; contract 4/4 and READY for turn-in. Skill offer Guarded Riposte Step still pending; level 4 gives +5 stat points.
- zu Zug 72 (notiert vor Zug 73): Free stat points still 5 after the VIT assign; Guarded Riposte Step skill offer still unaccepted.
- zu Zug 75 (notiert vor Zug 76): The #skills panel still lists the riposte as POSSIBLE, not owned; the clerk advises the healer on Glass Lane for the torn leg.
- zu Zug 76 (notiert vor Zug 77): #skill Guarded Riposte Step returns UNKNOWN SKILL despite the POSSIBLE entry instructing that command; possibly a System quirk.
- zu Zug 77 (notiert vor Zug 78): Skill offer seems to require a trainer in-world rather than a System command; riposte offer still unresolved. Healer on Glass Lane suggested by clerk for the leg.
- zu Zug 79 (notiert vor Zug 80): Leg treated for six silver; thread removal due morning of day 9. Guarded Riposte Step still unaccepted — likely needs an in-world trainer.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t15 | 16 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t28 | 32 | 1 | – | ja | 1 | gewonnen, 60 XP |
| enc.t51 | 60 | 1 | – | nein | 1 | gewonnen, 75 XP |
| enc.t53r | 62 | 1 | – | nein | 1 | gewonnen, 120 XP |
| enc.t58 | 70 | 1 | – | nein | 1 | gewonnen, 180 XP |

## Quests

- **Cull the Wolves on the North Verge** — active (Zug 22) → completed (Zug 73), READY
  - Aufgabe: Kill 4 wolves at north road verge outside Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 wolves killed at north road verge outside Glassmere.
- **Adder in the Culvert** — active (Zug 7) → completed (Zug 18)
  - Aufgabe: Kill 1 adder at stone culvert beneath the north road. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 adder killed at stone culvert beneath the north road.
- **The Old Tusked Boar** — active (Zug 40)
  - Aufgabe: Kill 1 tusked boar at the westfield turnip rigs. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 tusked boar killed at the westfield turnip rigs.

## Auffälligkeiten

- Zug 11, Nachricht 21 (planner_repaired): the planner's first answer needed a repair
- Zug 43, Nachricht 85 (planner_repaired): the planner's first answer needed a repair
- Zug 45, Nachricht 89 (planner_failed): the planner failed: sell seq 1: the price words "one silver" are not a complete amount; quote exactly his one price, or set price_evidence to null; sell seq 2: the price words "two coppers" are not a complete amount; quo
- Zug 45, Nachricht 89 (planner_repaired): the planner's first answer needed a repair
- Zug 46, Nachricht 91 (planner_failed): the planner failed: sell seq 1: the price words "one silver" are not a complete amount; quote exactly his one price, or set price_evidence to null; sell seq 2: the price words "two coppers" are not a complete amount; quo
- Zug 46, Nachricht 91 (planner_repaired): the planner's first answer needed a repair
- Zug 47, Nachricht 93 (planner_repaired): the planner's first answer needed a repair
- Zug 52, Nachricht 104 (extraction_repaired): the extractor's first answer needed a repair
- Zug 55, Nachricht 109 (planner_repaired): the planner's first answer needed a repair
- Zug 58, Nachricht 115 (planner_repaired): the planner's first answer needed a repair
- Zug 59, Nachricht 117 (planner_repaired): the planner's first answer needed a repair
- Zug 66, Nachricht 131 (planner_repaired): the planner's first answer needed a repair
- Zug 77, Nachricht 154 (extraction_repaired): the extractor's first answer needed a repair
- Spieler: 12× keine gültige JSON-Entscheidung (Züge 25, 34, 35, 37, 44, 49, 55, 57, 64, 66, 68, 72)
- Einrichtung: reload restored test chat "Avereth Live 20261207-223731Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 3, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: identity_subject 1, standpoint_evidence 2, engine_owned_fact 1, no_go 3, time_authority 6, scene_context 2, guild_payout 1, schema 3, object 1, attack_commitment 2, group_unclear 6, thread_change 1, ambient 1, offer 4, creature_continuity 4, travel_time 1, world_rule 2, quest_count 1, guild_canon 1, regard_evidence 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 1 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 1 mit Erzähltext, 0 leer, 0 ohne Antwort; 1 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 12/80 Erstantworten ungültig (15.0 %); 12 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 79 | 9 | 1.2 s | 2.6 s | 14512 | 12736 | 136 | 54 | stop 79 | 0 |
| board | 2 | 1 | 3.6 s | 4.7 s | 3832 | 1536 | 1208 | 417 | stop 2 | 0 |
| narrator | 63 | 0 | 3.6 s | 5.3 s | 12872 | 9216 | 441 | 66 | stop 63 | 1 |
| extract | 64 | 2 | 2.6 s | 4.8 s | 16186 | 13568 | 446 | 162 | stop 64 | 0 |
| forge | 1 | 0 | 1.4 s | 1.4 s | 400 | 0 | 90 | 20 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 19:51 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 25.1 s) | 0:58 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 13:52 min — Median 10.7 s, p90 16.0 s, max 18.6 s |
| 80 Züge, Spieler-Entscheidung | 1:43 min — Median 1.0 s, 12 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:48 min / 0:07 min / 4:23 min / 3:11 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 11.7 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 7:48 min, 80 Züge ≈ 15:35 min (ohne Einrichtung) |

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
