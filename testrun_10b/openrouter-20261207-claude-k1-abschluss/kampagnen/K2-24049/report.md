# Avereth Live-Test 20261207-233754Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Warrior: a practical traveller who likes dependable companions and wants to repay an early kindness.
- **Züge:** 80 · **Dauer:** 28:27 min · **LLM-Aufrufe der Engine/des Erzählers:** 234
- **Beobachtete Abdeckung:** 14 unterschiedliche gebuchte Reiseziele · 5 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 11
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 561deb9ab65e (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8914, Start 29.6 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/K2-24049/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/K2-24049/api/v1/models: 434 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, z-ai/glm-5.2:tee, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-233754Z-roadside_livelihood“, Seed 24049 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Warrior as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select Warrior class in character creation | public roadside verge outside Glassmere | 80/60 | 2.9 s |
| 2 | I pick Heavy Slash and Guard as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Complete character creation | public roadside verge outside Glassmere | 85/60 | 2.7 s |
| 3 | I walk along the road toward the gates of Glassmere, looking for the Adventurers' Guild. | Erzähler | open_run_duration | Enter town and find the Guild to look for work | Adventurers' Guild hall, Glassmere | 85/60 | 32.7 s |
| 4 | I keep my hand over my coin pouch and look the boy in the eye. "Almost, but not quite. Walk away, and we forget it. Try again, and the guard… | Erzähler | open_run_duration | Defuse the pickpocket encounter without trouble, then check the notice board | Adventurers' Guild hall, Glassmere | 85/60 | 15.2 s |
| 5 | I read the five notices on the board, and the odd slip in the different hand in particular. | Erzähler | open_run_duration | Review contracts and rumours on the Guild board | Adventurers' Guild hall, Glassmere | 85/60 | 14.0 s |
| 6 | I approach the counter and pay the clerk two silver to sign the Guild book. | Erzähler | open_run_duration | Pay Guild registration fee | Adventurers' Guild hall, Glassmere | 85/60 | 16.8 s |
| 7 | I take the wolf cull notice from the board and tell the clerk I'll accept it — one wolf at the bleaching yards below the water gates. | Erzähler | open_run_duration | Accept the novice wolf cull contract at the Guild counter | Adventurers' Guild hall, Glassmere | 85/60 | 11.9 s |
| 8 | I leave the Guild hall and follow the cloth smell down toward the water gates to find the bleaching yards, then look for sign of the wolf. | Erzähler | open_run_duration | Travel to the bleaching yards and scout for the wolf | the streamside bleaching yards below Glassmere's water gates | 85/60 | 17.3 s |
| 9 | I greet the old woman and ask where the alder trail starts, and whether anyone here has seen the beast up close. | Erzähler | open_run_duration | Interview the bleachers before tracking the wolf | the streamside bleaching yards below Glassmere's water gates | 85/60 | 15.0 s |
| 10 | I thank Marta and Ollin for the pointers and head past the last row of frames toward the alder trail, watching the soft ground for the drag. | Erzähler | open_run_duration | Track the wolf into the alders | the streamside bleaching yards below Glassmere's water gates | 85/60 | 17.2 s |
| 11 | I put the bolt coil down for now, draw my sword, and approach the den entrance slowly, listening for the movement inside. | Erzähler | open_run_duration | Track the wolf to its den and prepare to engage | the streamside bleaching yards below Glassmere's water gates | 85/60 | 21.4 s |
| 12 | I follow the drag marks to the den at the bend, draw my sword, and approach the den entrance slowly, listening for the movement inside. | Erzähler | open_run_duration | Re-attempt the den approach after the NOT ARRIVED result | wolf den under the hummock roots | 85/60 | 19.8 s |
| 13 | I hold my ground at the den mouth, sword ready, and speak a low challenge to draw the wolf out onto open ground. | Erzähler | open_run_duration | Engage the wolf in the den | wolf den under the hummock roots | 85/60 | 19.3 s |
| 14 | I set my feet on the worn path and strike at the wolf's shoulder with my sword as it lunges. | Erzähler | open_run_duration | Engage the wolf in combat to fulfill the cull contract | wolf den under the hummock roots | 85/60 | 11.1 s |
| 15 | I wheel around and close the distance to the wolf as it turns, then strike at its flank with my sword. | Erzähler | open_run_duration | Close to ENGAGED range and attack the wolf | wolf den under the hummock roots | 77/60 | 18.7 s |
| 16 | I finish it with a Heavy Slash at the wolf's head as it gathers itself. | Erzähler | open_run_duration | Kill the wolf to complete the cull contract | wolf den under the hummock roots | 77/60 | 16.6 s |
| 17 | I take the wedged bleached bolt, then travel back to the Glassmere Guild hall and turn in the READY cull contract. | Erzähler | open_run_duration | Loot the bolt and turn in the completed wolf cull contract | the tree-lined road to Glassmere | 77/60 | 29.2 s |
| 18 | I back away slowly along the track toward the bleaching frames below the water gates, sword in hand, eyes on the lead wolf. | Erzähler | open_run_duration | Disengage from the three-wolf ambush and move toward the bleachers and help | the tree-lined road to Glassmere | 77/60 | 17.8 s |
| 19 | I call down to the woman: "Three trained wolves have the road — one of them chewed your bleached cloth. Someone here should know about that,… | Erzähler | open_run_duration | Warn the bleachers and seek help or a route to Glassmere | the tree-lined road to Glassmere | 77/60 | 19.7 s |
| 20 | I shoulder the bolt and climb down the slope to Marta. "Take me to the gate road, then — and once I reach the Guild hall, I'll bring them wo… | Erzähler | open_run_duration | Accept Marta's escort down to the gate road and promise to report the wolves to the Guild | the gate road inside the wall line | 77/60 | 22.1 s |
| 21 | I walk the gate road toward the market and the Guild hall's slate tower, keeping the guard in view. | Erzähler | open_run_duration | Travel to the Glassmere Guild hall | Adventurers' Guild hall, Glassmere | 77/60 | 14.7 s |
| 22 | I set the bolt on the counter. "A straight turn-in — and I've got word from Marta's yard about three more trained-seeming wolves worrying th… | Erzähler | open_run_duration | Turn in the wolf cull and report the three wolves to the Guild | Adventurers' Guild hall, Glassmere | 77/60 | 18.1 s |
| 23 | I mark my name under the report line and slide the ledger back to the clerk. | Erzähler | open_run_duration | Record the wolf report under my name and finish the turn-in | Adventurers' Guild hall, Glassmere | 77/60 | 16.1 s |
| 24 | I take the wedged bolt from the floor, tuck it with mine, and read the four papers on the board. | Erzähler | open_run_duration | Pick up stray cloth and check the board for work | Adventurers' Guild hall, Glassmere | 77/60 | 15.9 s |
| 25 | I take the Willowgate Ford contract off the board. "This one — I'll check the boundary stone." | Erzähler | open_run_duration | Accept the easiest F-rank contract: Boundary Stone at Willowgate Ford | Adventurers' Guild hall, Glassmere | 77/60 | 17.8 s |
| 26 | I take the stamped slip and head out the gate road, then follow the ford road west and south to Willowgate Ford. | Erzähler | open_run_duration | Travel to Willowgate Ford for the boundary stone contract | Willowgate Ford | 77/60 | 15.0 s |
| 27 | I examine the stone and the disturbed ground closely — how deep the scoop is, whether there are hoofprints — then head back along the ford r… | Erzähler | open_run_duration | Inspect the leaning stone, then return and turn in the contract | Adventurers' Guild hall, Glassmere | 77/60 | 26.1 s |
| 28 | #assign WIL 2 INT 2 VIT 1 | System (Befehl) | open_run_duration | Spend level-up stat points | Adventurers' Guild hall, Glassmere | 77/60 | 3.1 s |
| 29 | I thank the clerk and head out to find an affordable inn for the night before dark. | Erzähler | open_run_duration | Find lodging and rest overnight | Glassmere | 77/61 | 19.9 s |
| 30 | I take a cot in the loft at the Crooked Oar for six copper, pay the keeper, then sleep there until morning. | Erzähler | open_run_duration | Lodging and overnight recovery | The Crooked Oar | 77/62 | 19.9 s |
| 31 | I ask the keeper for a cot in the loft for the night at six copper. If he agrees, I pay him the six copper and sleep there until morning. |  | open_run_duration | Secure lodging and rest overnight after the contract turn-in | The Crooked Oar | 77/62 | 5.7 s |
| 32 | I get up in the morning, eat something at the bar, and head to the Guild hall in Glassmere. | Erzähler | open_run_duration | Book the morning and return to the Guild | The Crooked Oar | 77/62 | 11.5 s |
| 33 | I'll take the porridge and bread for three copper, please. If that's agreed, I eat and head to the Guild hall in Glassmere. | Erzähler | open_run_duration | Buy breakfast at the agreed price, then travel to the Guild hall | The Crooked Oar | 77/62 | 14.9 s |
| 34 | I pay the keeper three copper for the porridge and bread and eat it at the end of the counter. | Erzähler | open_run_duration | Buy the offered breakfast at the named price, then reach the Guild hall | The Crooked Oar | 77/62 | 14.2 s |
| 35 | I thank the keeper, return the board and jar, and head to the Adventurers' Guild hall in Glassmere. | Erzähler | open_run_duration | Reach the Guild hall after breakfast | Adventurers' Guild hall, Glassmere | 77/63 | 11.8 s |
| 36 | I approach the counter and ask the clerk what contracts are on the board suitable for a solo adventurer with a blade and little experience. | Erzähler | open_run_duration | Find a contract at the Guild hall | Adventurers' Guild hall, Glassmere | 77/63 | 16.5 s |
| 37 | "The dock serpents, please — read me into that one properly, then I'll take it." | Erzähler | open_run_duration | Have the serpent cull contract explained and accept it | Adventurers' Guild hall, Glassmere | 77/63 | 21.8 s |
| 38 | I thank the clerk, pocket the slip, and ask if there's a good place to stay the night near the southern shallows before I head out at dawn. | Erzähler | open_run_duration | Confirm ACTIVE contract, arrange lodging for the night before hunting serpents | Adventurers' Guild hall, Glassmere | 77/63 | 12.7 s |
| 39 | I head out of the Guild hall to the Drowned Eel by the south water-gates and ask the keeper for a cot in the loft for two copper. | Erzähler | open_run_duration | Take lodging at the Drowned Eel for the night before the dawn serpent hunt | the Drowned Eel | 77/64 | 17.7 s |
| 40 | I answer her yes to the stew, and say I'll take the cot as she offered: two copper for the loft, one copper for a bowl of stew, three copper… | Erzähler | open_run_duration | Complete lodging and supper purchase at the Drowned Eel before dawn hunt | the Drowned Eel | 77/64 | 13.9 s |
| 41 | I find a seat near the skinner woman and ask her what bait works best for the flats serpents, and whether the big one off the third marker i… | Erzähler | open_run_duration | Gather local hunting tips before turning in for the night | the Drowned Eel | 77/64 | 16.8 s |
| 42 | I turn to the innkeeper and ask her straight: is the bowl of eel-gut middens free to a customer as she said, or is it a copper as the skinne… | Erzähler | open_run_duration | Resolve the open bait offer with the innkeeper and buy the bait if it costs one copper | the Drowned Eel | 77/64 | 15.8 s |
| 43 | I finish the stew, thank the keeper, climb the ladder and turn in on the cot to sleep until first light. | Erzähler | open_run_duration | Sleep overnight before the dawn serpent hunt | the Drowned Eel | 77/64 | 23.0 s |
| 44 | #status | System (Befehl) | open_run_duration | Verify time and condition after the night before collecting the bait and hunting | the Drowned Eel | 77/64 | 3.0 s |
| 45 | I come down and ask the keeper for the bucket of fresh middens she promised, then set out for the southern reed flats to hunt the dock serpe… | Erzähler | open_run_duration | Collect the promised bait and begin the serpent hunt | the reed flats along Glassmere's southern shallows | 77/68 | 18.8 s |
| 46 | I tie the bucket to my belt, wade to the first flagged trap and scatter a handful of middens on the water where I heard the gurgle, sword dr… | Erzähler | open_run_duration | Bait the reeds and draw the first serpent out for the cull | the reed flats along Glassmere's southern shallows | 77/68 | 16.8 s |
| 47 | I strike at the serpent the moment it comes in reach of the slick, cutting low at its head with my longsword. | Erzähler | open_run_duration | Attack the baited dock serpent for the cull | the reed flats along Glassmere's southern shallows | 77/68 | 11.8 s |
| 48 | I scatter another handful of middens right at my boots and stand still over the slick, blade ready, waiting for the serpent to come within r… | Erzähler | open_run_duration | Lure the serpent into reach for a valid attack | the reed flats along Glassmere's southern shallows | 77/68 | 11.8 s |
| 49 | I cut low at the serpent's head with my longsword before it can strike. | Erzähler | open_run_duration | Attack the serpent now within reach for the cull | the reed flats along Glassmere's southern shallows | 76/68 | 12.4 s |
| 50 | I wade to the next flagged trap along the line, scatter a handful of middens on the water there, and wait with my blade ready. | Erzähler | open_run_duration | Continue the serpent cull at the next baited spot | the reed flats along Glassmere's southern shallows | 76/68 | 16.5 s |
| 51 | I set my feet and cut at the serpent's head the moment it comes within reach of my blade. | Erzähler | open_run_duration | Attack Dock Serpent B for the cull | the reed flats along Glassmere's southern shallows | 76/68 | 11.1 s |
| 52 | I scatter the rest of the middens right at my boots and stand still over the slick, waiting for the serpent to close into reach of my blade. | Erzähler | open_run_duration | Lure Serpent B into reach for a valid attack | the reed flats along Glassmere's southern shallows | 76/68 | 12.8 s |
| 53 | I strike down at the striking serpent's head with my longsword. | Erzähler | open_run_duration | Attack Serpent B now in reach (ENGAGED) | the reed flats along Glassmere's southern shallows | 73/68 | 11.3 s |
| 54 | I finish Dock Serpent B with a Basic Attack while it lies thrashing at my knee. | Erzähler | open_run_duration | Kill the wounded serpent to complete the cull | the reed flats along Glassmere's southern shallows | 73/68 | 10.6 s |
| 55 | I pull my fangs and hide tally together, then move cautiously toward the reeds to find the source of the gurgle, sword ready. | Erzähler | open_run_duration | Continue the cull toward 6 kills | the reed flats along Glassmere's southern shallows | 73/68 | 12.0 s |
| 56 | I move back onto the open flats near the dead serpents and stand quiet over the shallows with my blade ready, waiting to see if the gurgle s… | Erzähler | open_run_duration | Continue the cull toward 6 kills — wait for the lurking thing to approach | the reed flats along Glassmere's southern shallows | 73/68 | 13.8 s |
| 57 | I strike at the third serpent's head the moment it comes within reach of my blade. | Erzähler | open_run_duration | Attack Serpent C at the reed line to continue the cull | the reed flats along Glassmere's southern shallows | 73/68 | 10.0 s |
| 58 | I wade forward through the slack channel toward Serpent C, closing to ENGAGED range before striking at its head. | Erzähler | open_run_duration | Close distance with Serpent C to attack | the reed flats along Glassmere's southern shallows | 63/68 | 11.5 s |
| 59 | I finish Serpent C with a Heavy Slash at its exposed neck. | Erzähler | open_run_duration | Kill the wounded serpent to advance the cull | the reed flats along Glassmere's southern shallows | 63/68 | 15.3 s |
| 60 | #assign STR 3 VIT 2 | System (Befehl) | open_run_duration | Spend level-up points on the warrior's core stats | the reed flats along Glassmere's southern shallows | 63/68 | 3.4 s |
| 61 | I drag the three dead serpents up onto the mud above the tideline, then start back along the flats toward the keeper's place to wait out the… | Erzähler | open_run_duration | Secure the kills, then prepare for the keeper's morning hunt with fresh bait | the eel keeper's steading | 63/70 | 20.6 s |
| 62 | "Thank you, ma'am. Three down, three still owed. I'll take the linen and a chair by your kettle till first light, and the eel-gut middens af… | Erzähler | open_run_duration | Accept the keeper's care and shelter, then rest until the morning bait | the eel keeper's steading | 63/70 | 15.8 s |
| 63 | "Then the cot over the stove, ma'am — thank you." I eat the bread with dripping, drink the brew, and sleep on the cot until first light for … | Erzähler | open_run_duration | Rest at the keeper's steading until the promised bait at dawn | the eel keeper's steading | 115/84 | 19.3 s |
| 64 | I take the half bucket of eel-gut middens, thank her, and head out with the punt at first light to hunt the remaining three serpents on the … | Erzähler | open_run_duration | Continue the serpent cull using the bait, working from the punt | landing behind the steading with a punt | 115/84 | 29.9 s |
| 65 | I row toward the wardens' punt and the pale thing tangled on the reeds beside it, keeping clear of the deep water to my right. | Erzähler | open_run_duration | Investigate the empty wardens' punt before continuing the hunt | landing behind the steading with a punt | 115/84 | 19.4 s |
| 66 | I back my punt quietly out of the shallows by the wardens' boat, keeping to the reed-rows, and put distance between us and the channel befor… | Erzähler | open_run_duration | Withdraw from the lurking wake and resume the serpent hunt on safer water | landing behind the steading with a punt | 115/84 | 15.5 s |
| 67 | I swing the oar in a hard blow at the serpent's head as it strikes for the stern. | Erzähler | open_run_duration | Fight the striking dock serpent | landing behind the steading with a punt | 115/84 | 11.7 s |
| 68 | I ready the oar and strike again at the serpent's head the moment it comes within reach, keeping the bucket between my boots. | Erzähler | open_run_duration | Press the fight against Dock Serpent D | landing behind the steading with a punt | 115/84 | 14.5 s |
| 69 | I scatter a handful of the eel-gut middens into the water off the stern and hold the oar ready for whatever comes to the bait. | Erzähler | open_run_duration | Use the bait to draw the serpent out of cover | landing behind the steading with a punt | 115/84 | 11.7 s |
| 70 | I bring the oar blade down hard on the feeding serpent's skull at the gunwale. | Erzähler | open_run_duration | Strike the baited serpent while it feeds in reach | landing behind the steading with a punt | 115/84 | 10.6 s |
| 71 | I ship the oar and wait low in the punt, watching the reed-rows northward as the warden boat comes on past the fifth hoop. | Erzähler | open_run_duration | Observe the approaching warden boat without moving into the deep channel | landing behind the steading with a punt | 115/84 | 17.7 s |
| 72 | I hold the punt steady alongside the skiff and ask the wardens where the big one shows itself, and what they'd have me do about it. | Erzähler | open_run_duration | Hear the wardens' warning about the fifth serpent and weigh joining them | landing behind the steading with a punt | 115/84 | 17.0 s |
| 73 | "I'll be your fourth boat. Tell me where you want me and when this afternoon, and I'll bring my oar and follow your marks." | Erzähler | open_run_duration | Join the wardens' drive hunt for the big fifth serpent | landing behind the steading with a punt | 115/84 | 24.9 s |
| 74 | "Midday at the weir gates — I'll be there." I pull for the steading landing to hand the keeper the two dead serpents and their skins before … | Erzähler | open_run_duration | Report and sell the two new kills to the keeper before heading to the weir at midday | the eel keeper's steading | 115/84 | 39.2 s |
| 75 | "Eight copper for the two, skinned — the meat's yours. Take the skins off clean if you can; I've a hunt to eat for." I accept and let her st… | Erzähler | open_run_duration | Sell the two serpent kills and skins to the keeper before midday | the eel keeper's steading | 115/84 | 19.3 s |
| 76 | I take the offered breakfast and eat while she salts the carcasses, then ready my oar for the pull to the weir gates before midday. | Erzähler | open_run_duration | Eat at the steading and prepare for the midday weir hunt | the eel keeper's steading | 115/84 | 16.8 s |
| 77 | I take the goose-grease and work it into my oar-hands and the oar itself, then ask her: "If that big one runs before midday — before the hor… | Erzähler | open_run_duration | Prepare the oar and clarify the horn-and-timing signal with the keeper before the midday h… | the eel keeper's steading | 115/84 | 15.3 s |
| 78 | I thank the keeper and take up my oar, then set off up the water for the weir gates past the sixth hoop; if I arrive before midday, I hold a… | Erzähler | open_run_duration | Travel to the weir for the midday drive hunt | the weir gates where the channel narrows | 115/84 | 12.1 s |
| 79 | I hold at the sandy shallows below the weir landing, oar ready, and wait for the wardens' horn before going in. | Erzähler | open_run_duration | Wait for the midday horn at the weir as instructed | the weir gates where the channel narrows | 115/84 | 20.3 s |
| 80 | "I'll take the third oar — Harl's boy can pull the boat beside me." I hold the punt in the shallows and wait for the warden's word on where … | Erzähler | open_run_duration | Join the midday drive as the fourth arm | the weir gates where the channel narrows | 115/84 | 16.2 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 6 (notiert vor Zug 7): Coin dropped to 30 copper after the 2 silver registration fee; Power Rank F, Novice plate received.
- zu Zug 8 (notiert vor Zug 9): ENGINE RESULT blocked 'look for sign of the wolf' as 'arrival pending'; now that I've arrived, I'll act in the confirmed scene.
- zu Zug 10 (notiert vor Zug 11): Contract kill is 0/1; the den path is one wide, and something is still inside.
- zu Zug 11 (notiert vor Zug 12): Engine marked my den approach NOT ARRIVED while narration told it anyway; the HUD still lists only the bleachers as present and no wolf, so I'm redoing the approach from the confirmed location.
- zu Zug 12 (notiert vor Zug 13): Engine confirmed arrival this time; wolf still listed as known population, not yet engaged.
- zu Zug 14 (notiert vor Zug 15): First attack was blocked: wolf at SHORT, Basic Attack can't reach; the miss let it pass behind me.
- zu Zug 16 (notiert vor Zug 17): Contract seal shows READY; the earlier 'movement in the den' sign was never resolved, but the kill confirmed 1/1.
- zu Zug 17 (notiert vor Zug 18): Three trained-seeming wolves blocked the road and the lead one howled down the valley, possibly calling more; the earlier turn-in was halted mid-road.
- zu Zug 18 (notiert vor Zug 19): The wolves chewed lime-white cloth like the bolt; the yard has a watch hut with a horn and empty dog chains.
- zu Zug 20 (notiert vor Zug 21): The wolves let Marta and me pass without contest — trained or larder-fed, as she says; her yard may be worth reporting to the Guild on their behalf too.
- zu Zug 25 (notiert vor Zug 26): Contract turned active with a sealed slip to return; clerk says the stone site is at the road split at the willows.
- zu Zug 28 (notiert vor Zug 29): #assign shows stats raised but 'Free Stat Points left: 5' — spent points seem unrecorded; will verify with #status before spending again.
- zu Zug 29 (notiert vor Zug 30): The stat panel still shows 'Free Stat Points left: 5' after the assign — will check with #status tomorrow before spending again.
- zu Zug 30 (notiert vor Zug 31): Engine refused the first lodging attempt for a missing seller offer even though the keeper then took payment in narration; HUD time still shows Day 1 18:22, so I re-perform the purchase with the offer established first.
- zu Zug 31 (notiert vor Zug 32): Narration confirms overnight sleep at the Crooked Oar, but HUD time stayed Day 1 18:22; lodging purchase was never booked — trying a simpler input to let the engine book the morning.
- zu Zug 33 (notiert vor Zug 34): Engine still refused the purchase claiming no binding total, though the keeper said 'Three copper for the lot' — possibly the 'Warenangebot (1)' panel must be accepted explicitly.
- zu Zug 34 (notiert vor Zug 35): HUD time still shows Day 1, 18:47 evening despite narrated morning and confirmed breakfast purchase.
- zu Zug 35 (notiert vor Zug 36): HUD time finally advanced to Day 1 19:07 and arrival at the Guild hall is confirmed; it is evening.
- zu Zug 37 (notiert vor Zug 38): Contract is ACTIVE in HUD (0/6 serpents). Clerk says pay is seventy-five copper, but the board panel said 7 Silver 5 Copper — same value, just noted.
- zu Zug 39 (notiert vor Zug 40): Engine marked purchase as 'arrival pending' with Warenangebot (1); keeper already counted the two copper for the cot.
- zu Zug 40 (notiert vor Zug 41): Cot purchase is booked but coin not yet handed over; engine confirms completion at reply end. Skinner is aware and volunteering advice — first talkative local.
- zu Zug 41 (notiert vor Zug 42): Price conflict: engine says no binding total named; keeper said middens are free to a customer, Osric says a copper. Also keeper earlier said 'Osric' — perhaps she called me that by mistake or Osric is a regular.
- zu Zug 42 (notiert vor Zug 43): Bait resolved: keeper gives fresh middens free at first light, and will buy serpent skins. Time is 19:32; only a completed sleep result can confirm morning.
- zu Zug 43 (notiert vor Zug 44): Narrator shows morning at the Drowned Eel with the promised bucket ready, but the HUD still reads Day 1, 19:32 and the sleep was marked 'arrival pending' — confirming state before relying on it.
- zu Zug 44 (notiert vor Zug 45): Narrator shows morning, but HUD time is stale (Day 1, 19:32); sleep still pending. Crier warns wardens re-sound the third-marker channel at first tide — southern flats boats keep clear until two horn blasts.
- zu Zug 46 (notiert vor Zug 47): A silent pale green glow moves in the deep channel — something else is down there; reeds stir behind the serpent too.
- zu Zug 50 (notiert vor Zug 51): Serpent B is larger (HP 24) and approaching aggressively; punt lantern moving along the marker channel; pale green glow in deep channel noted again.
- zu Zug 51 (notiert vor Zug 52): Serpent B circles at SHORT reach, checking twice without committing; punt lantern stopped moving south; pale green glow in deep channel recurs.
- zu Zug 53 (notiert vor Zug 54): Thigh scored again by the bite; punt lantern motionless far south and a recurring pale green glow/gurgle nearby.
- zu Zug 54 (notiert vor Zug 55): Cull at 2/6; recurring gurgle in the reeds is growing closer — investigating it.
- zu Zug 55 (notiert vor Zug 56): Search in the reeds failed (PER check); gurgle and pale shape remain unidentified — possible larger threat. Wounds accumulated: STA 73, thigh scored twice.
- zu Zug 56 (notiert vor Zug 57): Serpent C (28 HP, SHORT) emerged from the searched reeds, drawn by the dead serpents.
- zu Zug 57 (notiert vor Zug 58): Movement was required to bring Serpent C into range; it did not close on its own.
- zu Zug 60 (notiert vor Zug 61): #assign reported 5 points left after spending 5 of the +5 from Level 4 — check HUD; possible skill offer Ironward Riposte still unaccepted.
- zu Zug 61 (notiert vor Zug 62): Contract still 3/6; her earlier promise stands.
- zu Zug 64 (notiert vor Zug 65): Wardens' punt dark, empty, anchor rope run into the water; something pale and maybe cloth tanged in its reeds.
- zu Zug 65 (notiert vor Zug 66): Wardens' boat shows signs of a large serpent attack; something big is lurking near the deep channel.
- zu Zug 66 (notiert vor Zug 67): Combat began: Dock Serpent D, HP 28/28, unaware at first strike. It attacked from the wake after shadowing the punt.
- zu Zug 67 (notiert vor Zug 68): HUD still shows Dock Serpent D at 28/28 despite my blow — the strike connected narratively but no damage is recorded yet.
- zu Zug 70 (notiert vor Zug 71): Dock Serpent D defeated by ambush crit; 4/6 on the contract, loot taken. Wardens' paired horn plus a third single flat note, with oars approaching from the north.
- zu Zug 71 (notiert vor Zug 72): Wardens confirm 4/6 kills and offer intel on a large fifth serpent; two new sign types: repeated single flat horn notes north and the wardens' paired calls.
- zu Zug 72 (notiert vor Zug 73): Wardens say she'll take a punt apart; agreeing to row under their marks mitigates that. Kill count 4/6 still needs her as the sixth.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t15 | 15 | 1 | – | ja | 1 | gewonnen, 75 XP |
| enc.t46 | 49 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t50 | 53 | 1 | – | nein | 1 | gewonnen, 120 XP |
| enc.t55 | 58 | 1 | – | nein | 1 | gewonnen, 180 XP |
| enc.t66 | 70 | 1 | – | ja | 1 | gewonnen, 180 XP |

## Quests

- **Cull the Dock Serpents of the Reed Flats** — active (Zug 37)
  - Aufgabe: Kill 6 dock serpents grown fat and bold in the eel traps at the reed flats along Glassmere's southern shallows. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 6 dock serpents grown fat and bold in the eel traps killed at the reed flats along Glassmere's southern shallows.
- **Cull one wolf at the streamside bleaching yards below Glassmere's water gates** — active (Zug 7) → completed (Zug 22), READY
  - Aufgabe: Kill 1 wolf at the streamside bleaching yards below Glassmere's water gates. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 wolf killed at the streamside bleaching yards below Glassmere's water gates.
- **Check the Boundary Stone at Willowgate Ford** — active (Zug 25) → completed (Zug 27), READY
  - Aufgabe: Reach Willowgate Ford and see whether the wardens' boundary stone there still stands.
  - Endzustand: A Guild-registered adventurer has reached Willowgate Ford and laid eyes on the boundary stone; whatever its state, the wardens know the site has been visited and can rely on the report.

## Auffälligkeiten

- Zug 6, Nachricht 11 (planner_repaired): the planner's first answer needed a repair
- Zug 30, Nachricht 59 (planner_repaired): the planner's first answer needed a repair
- Zug 30, Nachricht 60 (extraction_repaired): the extractor's first answer needed a repair
- Zug 31, Nachricht 61 (planner_failed): the planner failed: buy seq 1: the price words "six" carry no single amount in his message (quote_not_found); quote exactly his one price, or set price_evidence to null
- Zug 31, Nachricht 61 (planner_repaired): the planner's first answer needed a repair
- Zug 34, Nachricht 67 (planner_repaired): the planner's first answer needed a repair
- Zug 39, Nachricht 77 (planner_repaired): the planner's first answer needed a repair
- Zug 40, Nachricht 79 (planner_repaired): the planner's first answer needed a repair
- Zug 43, Nachricht 86 (extraction_repaired): the extractor's first answer needed a repair
- Zug 64, Nachricht 128 (finish): extract ended with finish_reason "length"
- Zug 74, Nachricht 148 (extraction_repaired): the extractor's first answer needed a repair
- Spieler: 20× keine gültige JSON-Entscheidung (Züge 4, 6, 7, 13, 14, 15, 18, 28, 40, 48, 49, 50, 52, 56, 57, 63, 66, 69, 71, 77)
- Einrichtung: reload restored test chat "Avereth Live 20261207-233754Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 1 Aufruf(e) mit finish_reason "length" (Nr. 185 extract)

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: schema 5, npc_continuity 2, world_rule 4, regard_holder 2, guild_canon_price 1, engine_owned_memory 1, anchor_first_contact 2, thread_change 15, regard_evidence 3, scene_context 2, standpoint_evidence 3, attack_commitment 3, group_unclear 1, travel_time 1, ambient 4, engine_owned_fact 3, anchor_scope 1, no_go 1, guild_payout 1, offer 5, time_authority 5, recover 2, arrival_evidence 1, npc_presence 2, party_decision 1, promise_evidence 1, quest_count 1, knowledge_source 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 20/80 Erstantworten ungültig (25.0 %); 20 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 81 | 6 | 1.5 s | 4.1 s | 14665 | 12800 | 133 | 44 | stop 81 | 0 |
| board | 1 | 0 | 14.0 s | 14.0 s | 3307 | 3072 | 1716 | 572 | stop 1 | 0 |
| narrator | 74 | 0 | 4.5 s | 7.1 s | 13086 | 9088 | 497 | 83 | stop 74 | 0 |
| extract | 77 | 3 | 4.6 s | 9.9 s | 16657 | 13568 | 625 | 280 | stop 76, length 1 | 0 |
| forge | 1 | 0 | 0.6 s | 0.6 s | 395 | 0 | 66 | 0 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 28:27 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 29.6 s) | 1:05 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 21:15 min — Median 15.9 s, p90 22.1 s, max 39.2 s |
| 80 Züge, Spieler-Entscheidung | 2:40 min — Median 1.7 s, 20 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:44 min / 0:14 min / 6:35 min / 7:12 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 17.9 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 11:57 min, 80 Züge ≈ 23:55 min (ohne Einrichtung) |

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
