# Avereth Live-Test 20261207-230110Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** mage (mage.arcane_bolt, mage.arcane_ward) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Mage: a curious newcomer who listens to witnesses, follows promising leads and prepares for danger.
- **Züge:** 80 · **Dauer:** 25:40 min · **LLM-Aufrufe der Engine/des Erzählers:** 236
- **Beobachtete Abdeckung:** 18 unterschiedliche gebuchte Reiseziele · 3 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 1 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 14
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 851f62782682 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8902, Start 14.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/A0-24042/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/A0-24042/api/v1/models: 434 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, z-ai/glm-5.2:tee, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-230110Z-roadside_livelihood“, Seed 24042 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Mage. | Engine (Menü/Rückfrage) | creation_complete | Select base class | public roadside verge outside Glassmere | 80/60 | 3.0 s |
| 2 | I pick Arcane Bolt and Arcane Ward. | Engine (Menü/Rückfrage) | creation_complete | Finish class creation with two starter skills | public roadside verge outside Glassmere | 80/72 | 2.7 s |
| 3 | I walk toward the gates of Glassmere and enter the city, looking for the Adventurers' Guild. | Erzähler | open_run_duration | Enter town and find the Guild for work | Adventurers' Guild hall, Glassmere | 80/72 | 23.6 s |
| 4 | I approach the clerk and say, "I'm new here and looking for work. What does it take to register as an adventurer, and what contracts suit a … | Erzähler | open_run_duration | Register at the Guild and find a suitable novice contract | Adventurers' Guild hall, Glassmere | 80/72 | 14.2 s |
| 5 | I hand over two silver to the clerk. "Sign me up, please. | Erzähler | open_run_duration | Register with the Guild | Adventurers' Guild hall, Glassmere | 80/72 | 11.4 s |
| 6 | I take the notice "A Snapping Dog on the South Verge" to the clerk and ask her to make it active for me. | Erzähler | open_run_duration | Accept a suitable novice contract | Adventurers' Guild hall, Glassmere | 80/72 | 8.8 s |
| 7 | I take the contract slip. "Thanks — I'll head for the South Verge and see about that dog. Which way out of town is fastest?" | Erzähler | open_run_duration | Start the active dog contract | Adventurers' Guild hall, Glassmere | 80/72 | 12.0 s |
| 8 | I follow the fresh dog tracks from the verge toward the treeline, keeping my eyes out for the feral dog. | Erzähler | open_run_duration | Track and hunt the feral dog for the active contract | the roadside verge outside Glassmere | 80/72 | 35.5 s |
| 9 | I ready my staff and cast Flame Lance at the feral dog in the hazel screen. | Erzähler | open_run_duration | Attack the feral dog from range before it closes | the roadside verge outside Glassmere | 80/72 | 9.2 s |
| 10 | #skills | System (Befehl) | open_run_duration | Check which attack skills Alaric actually knows before engaging the dog | the roadside verge outside Glassmere | 80/72 | 2.7 s |
| 11 | I cast Arcane Bolt at the feral dog. | Erzähler | open_run_duration | Attack the dog with a known skill | the roadside verge outside Glassmere | 80/72 | 9.2 s |
| 12 | I close the distance on foot, then cast Arcane Bolt at the feral dog once I'm within range. | Erzähler | open_run_duration | Close to Arcane Bolt range and attack the dog | the roadside verge outside Glassmere | 80/62 | 10.7 s |
| 13 | I head back through the south gate to the Glassmere Guild hall to turn in the dog contract. | Erzähler | open_run_duration | Turn in the completed contract at the Guild | Adventurers' Guild hall, Glassmere | 80/65 | 9.5 s |
| 14 | #assign INT 3 WIL 2 | System (Befehl) | open_run_duration | Spend level 2 free stat points on INT and WIL for stronger spellcasting | Adventurers' Guild hall, Glassmere | 80/65 | 2.7 s |
| 15 | I look over the Guild contract board and ask the clerk what novice work is posted today. | Erzähler | open_run_duration | Find the next suitable contract at the Guild | Adventurers' Guild hall, Glassmere | 80/65 | 9.0 s |
| 16 | I'll take Senna's job. The tin coo retrieval suits a newcomer better than wolves or a proper dungeon. | Erzähler | open_run_duration | Accept the tin coo retrieval contract | Adventurers' Guild hall, Glassmere | 80/65 | 13.9 s |
| 17 | I take the slip and head out through the south gate, following the track past the brickfields toward the path behind the charcoal burners' m… | Erzähler | open_run_duration | Travel to the kiln hut and search for the tin coo | Senna's old kiln hut | 80/69 | 11.6 s |
| 18 | I put my boot to the lower plank and shove the swollen door hard until it gives. | Erzähler | open_run_duration | Force the jammed door open | Senna's old kiln hut | 80/69 | 7.7 s |
| 19 | I take a firmer piece from the rotted woodpile and use it as a lever, wedging it into the gap at the top of the door to pry the swollen plan… | Erzähler | open_run_duration | Force the jammed door with a lever | Senna's old kiln hut | 80/69 | 10.1 s |
| 20 | #skills | System (Befehl) | open_run_duration | Check whether I have a fire spell that could dry and shrink the swollen door planks | Senna's old kiln hut | 80/69 | 3.0 s |
| 21 | Since no fire spell is available, I draw my knife and shave the swollen wood away from the door's bottom edge, thinning the fat wedged plank… | Erzähler | open_run_duration | Free the jammed door by shaving the swollen bottom edge | Senna's old kiln hut | 80/69 | 9.4 s |
| 22 | I pile the dry shavings against the door's bottom edge and light them with my flint, kindling a fire to dry and shrink the swollen planks. | Erzähler | open_run_duration | Dry the swollen door with fire to free the tin coo | Senna's old kiln hut | 80/69 | 18.9 s |
| 23 | I step inside the hut and pick up the small metal object lying near the wall. | Erzähler | open_run_duration | Recover the tin coo before the villagers arrive | Senna's old kiln hut | 80/69 | 11.1 s |
| 24 | I pick up Senna's tin coo from the floor. | Erzähler | open_run_duration | Recover Senna's tin coo before the villagers arrive | Senna's old kiln hut | 80/69 | 11.6 s |
| 25 | I hold up the cup and say, "I came on Guild contract — Senna's tin coo was to be recovered from this hut. I found it here; I'm taking it bac… | Erzähler | open_run_duration | Explain my presence to the villagers and complete the quest turn-in | Senna's old kiln hut | 80/69 | 18.4 s |
| 26 | "That's the way of it," I say to Harn. "It's Guild work, so I'll carry the cup down to Senna. Good meeting you both." I step out of the hut … | Erzähler | open_run_duration | Turn in the cup to Senna | Adventurers' Guild hall, Glassmere | 80/71 | 25.8 s |
| 27 | I've delivered the coo and the Guild has paid — #assign INT 3 WIL 2 | Erzähler | open_run_duration | Spend level-up points and continue at the Guild hall | Adventurers' Guild hall, Glassmere | 80/71 | 17.4 s |
| 28 | "I'll take you up on that," I tell Senna. "And I'm looking for my next job — what's the story on that wolf pack up the Pine Walk?" | Erzähler | open_run_duration | Ask about the wolf contract at the board | Adventurers' Guild hall, Glassmere | 80/71 | 17.9 s |
| 29 | "I'll take the wolf contract," I tell the clerk. "What do I need to do to make it ACTIVE before I head up the Pine Walk?" | Erzähler | open_run_duration | Accept the standing wolf culling listing and confirm it is ACTIVE before travelling | Adventurers' Guild hall, Glassmere | 80/71 | 16.0 s |
| 30 | Before heading north, I stop by the market for travel food and check my gear; if a merchant has anything useful for a lone mage fighting wol… | Erzähler | open_run_duration | Prepare for the wolf hunt before travelling | market square off the north road | 80/72 | 29.9 s |
| 31 | I buy road food: two loaves, two links of sausage and two cheese rounds — accepting the stated prices, 12 cp total. | Erzähler | open_run_duration | Buy confirmed travel food | market square off the north road | 80/72 | 16.7 s |
| 32 | I buy the two cheese rounds from the cheesewife, accepting her price of five coppers for the pair. | Erzähler | open_run_duration | Finish buying road food and prepare to head north | market square off the north road | 80/72 | 9.4 s |
| 33 | I accept the offer of the common F-Rank robe at 48 cp — I buy it and put it on. If that goes through, I head out the north gate onto the Pin… | Erzähler | open_run_duration | Buy wet-weather gear and start the wolf hunt | the pine walks north of Glassmere | 80/78 | 17.3 s |
| 34 | I examine the ewe carcass and its tracks for signs of the pack — direction and numbers — then continue along the Walk, keeping watch for wol… | Erzähler | open_run_duration | Scout the kill site and continue hunting the wolf pack | game trail off the Pine Walk | 80/78 | 13.4 s |
| 35 | I follow the game trail eastward toward the knocking, quietly, staff ready to cast if wolves show. | Erzähler | open_run_duration | Scout the sign toward the wolf pack | game trail off the Pine Walk | 80/78 | 14.6 s |
| 36 | I cast my attack spell at Wolf A while it is distracted with the bone. | Erzähler | open_run_duration | Begin the wolf fight with a surprise attack | game trail off the Pine Walk | 80/68 | 12.5 s |
| 37 | #assign WIL 2 INT 2 VIT 1 | System (Befehl) | open_run_duration | Spend level-up points on magic durability | game trail off the Pine Walk | 80/68 | 3.1 s |
| 38 | I skin nothing here but mark the spot, then continue along the game trail away from the clearing, watching for more wolves or further sign. | Erzähler | open_run_duration | Continue the cull toward 4 wolves | the dye-house | 80/79 | 17.1 s |
| 39 | I step to the dye-house door and call out, "Good afternoon — is this Senna's dye-house? I'm Alaric, the new mage; the cheesewife said I migh… | Erzähler | open_run_duration | Meet the dyer-man and follow the dye-house lead | the dye-house | 80/79 | 24.1 s |
| 40 | I step in out of the wet and thank him. "The kiln hut — you and the thin woman saw me inside it that day? I never went in; I only found the … | Erzähler | open_run_duration | Clarify the kiln-hut sighting mystery and report the first wolf kill to the dyer | the dye-house | 80/79 | 23.5 s |
| 41 | "We'll speak plainly, Marda — I never stood in that hut with a cup. Whatever you saw, it wasn't me. Are you certain it was my face?" | Erzähler | open_run_duration | Press the mystery: question Marda about what she saw in the kiln hut | the dye-house | 80/79 | 13.7 s |
| 42 | I shake my head. "I couldn't say who — a dented tin cup and a grey robe are all I know of it too. If the cup turns up or the robe shows itse… | Erzähler | open_run_duration | Pursue the kiln-hut mystery lightly and gather drover rumours for the Guild | the dye-house | 80/79 | 18.9 s |
| 43 | "That will find me. Thank you both — and if anything comes of the cut nets or that fire on the walk, I'll want to know before I go back up t… | Erzähler | open_run_duration | Report the drovers' losses to the Guild and check for other contracts | Adventurers' Guild hall, Glassmere | 80/80 | 18.9 s |
| 44 | I tell the clerk I'll stay on the wolf cull, then head out of the hall and north toward the pine walks to keep hunting while the light lasts… | Erzähler | open_run_duration | Continue the wolf cull toward 4 kills | the pine walks north of Glassmere | 80/87 | 20.0 s |
| 45 | I head into the pines along the drovers' track, listening for the knocking sound and watching for wolf sign while the light lasts. | Erzähler | open_run_duration | Continue the wolf cull hunt on the pine walks | the pine walks north of Glassmere | 80/87 | 15.4 s |
| 46 | I leave the pack trail unfollowed and head back south along the drovers' track to the road, returning toward Glassmere to find lodging befor… | Erzähler | open_run_duration | Retreat from the wolf sign before dark and recover overnight | the Copper Kettle | 80/98 | 13.2 s |
| 47 | I'll take both — room and supper. Three copper total, is that right? | Erzähler | open_run_duration | Buy lodging and supper at the named price | the Copper Kettle | 80/98 | 15.7 s |
| 48 | I pay her the copper for the supper and start eating while it's hot. | Erzähler | open_run_duration | Buy the supper as offered and eat, then sleep | the Copper Kettle | 80/98 | 10.2 s |
| 49 | I finish the stew, climb to the second door upstairs, and turn in for the night, sleeping until morning. | Erzähler | open_run_duration | Recover overnight at the Copper Kettle | the Copper Kettle | 80/98 | 22.4 s |
| 50 | I go down to the bar and buy the bread and dripping for a copper, then ask the landlady about the scraping chair and short voice in the nigh… | Erzähler | open_run_duration | Buy breakfast and ask about the night disturbance | the Copper Kettle | 80/98 | 24.8 s |
| 51 | I finish the bread and dripping and head out the north gate toward the pine walk to continue the wolf cull hunt, watching for wolf sign alon… | Erzähler | open_run_duration | Continue the Cull the Pine-Walk Wolf Pack hunt on the pine walks | the pine walks north of Glassmere | 80/104 | 16.2 s |
| 52 | I follow the fresh tracks north along the track's edge, staff ready, keeping quiet and alert for the wolves. | Erzähler | open_run_duration | Hunt the wolf pack via fresh sign | peaty hollow with the slain ewe | 80/104 | 22.8 s |
| 53 | I cast Flame Lance at the unaware yearling feeding at the carcass. | Erzähler | open_run_duration | Attack the yearling for the wolf cull | peaty hollow with the slain ewe | 80/104 | 8.2 s |
| 54 | #skills | System (Befehl) | open_run_duration | Check known attack skills to use against the yearling | peaty hollow with the slain ewe | 80/104 | 3.5 s |
| 55 | I cast Arcane Bolt at the unaware yearling feeding at the carcass. | Erzähler | open_run_duration | Attack the yearling with a known skill | peaty hollow with the slain ewe | 80/104 | 8.0 s |
| 56 | I move quietly down into the hollow's edge, closing to MEDIUM range on the yearling's flank, then cast Arcane Bolt at it. | Erzähler | open_run_duration | Close range and attack the unaware yearling | peaty hollow with the slain ewe | 80/104 | 12.8 s |
| 57 | I stop trying to sneak, walk openly down into the hollow straight toward the yearling until it is within MEDIUM range, then cast Arcane Bolt… | Erzähler | open_run_duration | Close openly into the hollow and attack the yearling | peaty hollow with the slain ewe | 80/104 | 10.4 s |
| 58 | I cast Arcane Bolt at the yearling feeding at the carcass. | Erzähler | open_run_duration | Attack the yearling now at MEDIUM range | peaty hollow with the slain ewe | 80/94 | 9.0 s |
| 59 | With the yearling dead and the light gone, I leave the hollow and walk back along my trail toward Glassmere and Harn's camp. | Erzähler | open_run_duration | Return to the drovers' camp after the kill, night travel | yard behind the dye-house (Harn's camp) | 80/102 | 17.0 s |
| 60 | I take the folded blanket by the fire, wrap up in it, and sleep until morning. | Erzähler | open_run_duration | Sleep at Harn's camp until morning | yard behind the dye-house (Harn's camp) | 100/128 | 10.2 s |
| 61 | I tell Harn I'm off to the Guild hall to report the sheep killings, then head there. | Erzähler | open_run_duration | Report to the Guild and check the wolf contract | Adventurers' Guild hall, Glassmere | 100/128 | 21.6 s |
| 62 | I report to the clerk: two yearlings taken on the Pine Walk, one big wolf still out there, and I'm ready to claim my kills on the contract. | Erzähler | open_run_duration | Report the wolf kills and advance the contract | Adventurers' Guild hall, Glassmere | 100/128 | 13.3 s |
| 63 | The big one stood grey and brown, well over any wolf I've seen — I'd put it near hip-height. I'll take the slip and hunt the other three. | Erzähler | open_run_duration | Answer the clerk's questions and keep the contract to finish the remaining kills | Adventurers' Guild hall, Glassmere | 100/128 | 14.1 s |
| 64 | I take the slip, thank the clerk, and ask her the quickest route from the market back onto the pine walk before I head out north. | Erzähler | open_run_duration | Continue the cull contract — three more wolves | Adventurers' Guild hall, Glassmere | 100/128 | 18.3 s |
| 65 | I head west through the market to the drovers' gate and follow the drove lane sign past the tannery ponds toward the pine walks. | Erzähler | open_run_duration | Travel by the clerk's quickest route to the pine walk to hunt the remaining three wolves | the pine walks north of Glassmere | 100/128 | 13.3 s |
| 66 | I take the left fork along the tree-line and follow the sheep-nibbled hurdles into the pines, keeping an eye out for fresh wolf tracks. | Erzähler | open_run_duration | Hunt the remaining three wolves on the cull contract | the pine walks north of Glassmere | 100/128 | 17.0 s |
| 67 | "Good morning. I'm on Guild wolf-cull business, not after your sheep. That third mile where the ewe was pulled — which way from here, and di… | Erzähler | open_run_duration | Get the shepherd's lead on the wolf's location | the pine walks north of Glassmere | 100/128 | 19.7 s |
| 68 | I thank the shepherd and set off north past the third stile, climbing carefully where the north side is rotted, looking for the crow-scared … | Erzähler | open_run_duration | Follow the shepherd's lead to the kill site | the crow-scared elm at the peaty dip | 100/128 | 22.3 s |
| 69 | I back away slowly toward the wall gap, staff raised, watching the wolves and giving them room. | Erzähler | open_run_duration | Disengage from an outnumbering wolf pack before they close | the crow-scared elm at the peaty dip | 100/128 | 19.1 s |
| 70 | I slip through the wall gap, put the wall between me and the pack, and head back south along the pine walk toward the drove lane, keeping cl… | Erzähler | open_run_duration | Withdraw safely from the outnumbering pack and leave the area | the drove lane | 100/128 | 18.7 s |
| 71 | I follow the drove lane south into Glassmere and go to the Guild hall to report: one wolf down, three to go, and two things the clerk should… | Erzähler | open_run_duration | Return to the Guild with the hunt report and the cut-nets lead | Newmill bridge over the mill leat | 100/128 | 17.1 s |
| 72 | I follow the miller's man's directions: back half a mile, left at the second gate, and take the hill road over by the kilns toward Glassmere… | Erzähler | open_run_duration | Detour by the hill road to reach the Guild hall in Glassmere | hill road over the fells to the kilns | 100/128 | 18.5 s |
| 73 | I pause by the burned kiln hut a moment to look it over — how fresh the fire, whether anything was taken or left — then continue down the hi… | Erzähler | open_run_duration | Note the burned hut, then reach Glassmere to turn in the wolf report | Adventurers' Guild hall, Glassmere | 100/128 | 17.7 s |
| 74 | I report to the clerk: one wolf down on the pine walk, three to go — and a whole pack of four holding the third mile, plus old Berrin's mist… | Erzähler | open_run_duration | Turn in the partial wolf report and pass on the leads | Adventurers' Guild hall, Glassmere | 100/128 | 23.7 s |
| 75 | Yes — please read me the fresh notices on the board. | Erzähler | open_run_duration | Get the new Guild board notices from the clerk | Adventurers' Guild hall, Glassmere | 100/128 | 16.5 s |
| 76 | I'll take the Lost Kiln Ledger of Senna's Hut — I've just come from that hut and I know it. | Erzähler | open_run_duration | Accept the ledger quest tied to the burned hut | Adventurers' Guild hall, Glassmere | 100/128 | 15.7 s |
| 77 | I set out from Glassmere by the hill road back to Senna's old kiln hut, and once there I search for the ledger in the bread oven at the back… | Erzähler | open_run_duration | Recover Senna's ledger from the burned hut and bring it back to the Guild | Senna's old kiln hut | 100/128 | 13.9 s |
| 78 | I go down toward the wood-chopping past the kilns and hail the worker: 'Good evening — I'm up from the hut. Did anyone pass here today or tw… | Erzähler | open_run_duration | Ask the wood-chopper about witnesses to the fire and the missing ledger | woodcutter's yard past the kilns | 100/128 | 21.9 s |
| 79 | I lean on my staff. "The fire was no accident — brushwood against a door pegged shut from outside. And today someone walked up to that hut a… | Erzähler | open_run_duration | Press the woodcutter for a description of the cloaked walker and offer to go up together b… | woodcutter's yard past the kilns | 100/128 | 18.8 s |
| 80 | I search the hut's interior and the soft ash around it for fresh tracks or signs that today's cloaked visitor found something and carried it… | Erzähler | open_run_duration | Hunt for the ledger and the walker's traces while the woodcutter watches the road | woodcutter's yard past the kilns | 100/128 | 13.5 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 3 (notiert vor Zug 4): The clerk and notice board are available; HUD lists no other people present yet.
- zu Zug 6 (notiert vor Zug 7): Contract is confirmed ACTIVE; reward 30 copper at turn-in.
- zu Zug 7 (notiert vor Zug 8): Engine earlier flagged NOT ARRIVED at the verge, but narration now shows the verge reached with fresh tracks; I state travel explicitly this turn.
- zu Zug 9 (notiert vor Zug 10): Flame Lance was assumed from creation but is not a known spell; need to verify actual starter skills.
- zu Zug 10 (notiert vor Zug 11): Starter skills are Arcane Bolt/Ward, not Flame Lance.
- zu Zug 14 (notiert vor Zug 15): Paid 30 cp for the dog contract; wallet 60 cp, level 2, stats assigned INT 9 WIL 8.
- zu Zug 19 (notiert vor Zug 20): The lever snapped through rotten eave wood; the door is swollen fat at the bottom edge and the narration hints fire or shaving could help.
- zu Zug 20 (notiert vor Zug 21): No fire or drying spell among my three skills; only Arcane Bolt and Ward. Narration suggests shaving as the untested alternative.
- zu Zug 22 (notiert vor Zug 23): The door is now open and the hut entered; two villagers are approaching but unaware of me.
- zu Zug 24 (notiert vor Zug 25): Villagers discovered me inside the opened hut; the cup counts as recovered per engine.
- zu Zug 25 (notiert vor Zug 26): Tess claims she returned the borrowed cup, with a defensive edge; Harn seems doubtful but drops it.
- zu Zug 26 (notiert vor Zug 27): Level 3 reached; clerk offered more contracts.
- zu Zug 29 (notiert vor Zug 30): Contract confirmed ACTIVE, 0/4 kills, eight silver per head.
- zu Zug 35 (notiert vor Zug 36): Wolf A is MEDIUM, 32 HP, aware but not yet looking at me.
- zu Zug 38 (notiert vor Zug 39): Lead says the dyer-man and thin woman saw Alaric inside the kiln hut — odd, I was never there; worth clarifying in conversation.
- zu Zug 39 (notiert vor Zug 40): Harn confirms Senna is the weaver, not the dyer; a second, unseen younger person is working in the dye-house.
- zu Zug 40 (notiert vor Zug 41): Harn says the hut door was jammed by swollen rains and a fire was set against its outside; wolf contract is 1/4.
- zu Zug 41 (notiert vor Zug 42): Marda retracts her identification: only the dented tin cup is certain, not the grey-robed man; she now says aloud someone else set the fire.
- zu Zug 43 (notiert vor Zug 44): The Guild has nothing filed for the nets, fire, or grey woman — only the cull slip covers the walks; new postings will appear on the board.
- zu Zug 45 (notiert vor Zug 46): Fresh three-wolf trail heading south with one notably larger print; deliberately gnawed splinter like something tied and bored.
- zu Zug 49 (notiert vor Zug 50): Engine refused the sleep as 'arrival pending' though the narration showed a full night passing — likely a booking mismatch; the morning scene stands.
- zu Zug 50 (notiert vor Zug 51): HUD time says Day 1, 21:17 (night) while the narration shows morning — same clock mismatch as the sleep refusal; the morning scene stands per newest narration. Cul paid early and left without breakfast, possibly a lead worth mentioning to the Guild.
- zu Zug 56 (notiert vor Zug 57): Two refusals both cite LONG range with no effective movement; a direct approach inside the hollow should close the distance.
- zu Zug 57 (notiert vor Zug 58): HUD now lists Wolf Yearling A at MEDIUM and unaware, unlike the prior refusals that kept it at LONG.
- zu Zug 62 (notiert vor Zug 63): The engine counted only 1 of 4 wolves — the yearling — so three more kills are needed before the desk pays.
- zu Zug 63 (notiert vor Zug 64): Contract stays ACTIVE at 1/4; clerk wrote the big wolf into the rolls as uncounted. The cut mist-nets near the third stile and the fire on the walk suggest someone else is out there.
- zu Zug 66 (notiert vor Zug 67): Search for tracks on the left line failed; the bell-shepherd says the kill was at the third mile, north.
- zu Zug 68 (notiert vor Zug 69): Contract says 1/4 but four wolves present; encounter group size exceeds remaining kills.
- zu Zug 69 (notiert vor Zug 70): Four wolves held their line and never closed; the big one seemed to show me the elm kill-site before withdrawing. Contract still 1/4 with the whole pack present — too many for one novice mage.
- zu Zug 71 (notiert vor Zug 72): Newmill bridge arch dropped; lane closed, hill road is the only route. Turn-in blocked while on the road.
- zu Zug 72 (notiert vor Zug 73): Burned kiln hut is a new unexplained lead on the hill road; quarry men avoid looking at it. Bridge still blocked, hill road is the route.
- zu Zug 73 (notiert vor Zug 74): Scorched grey wool scrap found in the burned kiln hut; fire set against a shut door, fresh boot print at the sill — matches Marda's retracted account.
- zu Zug 75 (notiert vor Zug 76): Ledger quest marked part-complete already: hut reached but ledger not recovered — the fire may have been about it despite the clerk's wager.
- zu Zug 76 (notiert vor Zug 77): Ledger quest is ACTIVE with a search target; the clerk notes the fire may have destroyed the oven contents, and the wolves remain 3/4 on the wolf contract.
- zu Zug 77 (notiert vor Zug 78): Search failed: no ledger in the bread oven, not even cloth or button — it may have been taken before the fire. Quest panel offers settling for 30 cp.
- zu Zug 79 (notiert vor Zug 80): Only one walker went up today; the quest may settle for 30 cp if the ledger can't be found.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t11 | 12 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t33 | 36 | 1 | – | nein | 1 | gewonnen, 180 XP |
| enc.t53 | 58 | 1 | – | nein | 1 | gewonnen, 180 XP |

## Quests

- **A Snapping Dog on the South Verge** — active (Zug 6) → completed (Zug 13)
  - Aufgabe: Kill 1 feral dog at the roadside verge outside Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 feral dog killed at the roadside verge outside Glassmere.
- **Cull the Pine-Walk Wolf Pack** — active (Zug 29)
  - Aufgabe: Kill 4 wolf at the pine walks north of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 wolf killed at the pine walks north of Glassmere.
- **A Boar Rooting Up the Fenthollow** — expired (Zug 61)
  - Aufgabe: Kill 1 wild boar at the reedbeds of Fenthollow marsh, east of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 wild boar killed at the reedbeds of Fenthollow marsh, east of Glassmere.
- **Clear Glimmerdeep Grotto, Level 1** — expired (Zug 61), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **A Weaver's Tin Coo at the Kiln Hut** — active (Zug 16) → completed (Zug 26)
  - Aufgabe: Old Senna left her late mother's tin coo at her old kiln hut on the wooded rise when she gave up charcoal-burning. She wants the hut visited and the tin coo brought back to the Guild hall.
  - Endzustand: The tin coo from the kiln hut is returned to Senna at the Guild hall.
- **The Lost Kiln Ledger of Senna's Hut** — active (Zug 76)
  - Aufgabe: Mira Senna left her ledger of glaze recipes and sale marks at her old kiln hut when she closed it seasons ago; the weather held and now she wants it found and brought back to the Guild hall before damp can ruin it.
  - Endzustand: Senna's ledger is found at the old kiln hut and returned to the Guild hall into her hands.

## Auffälligkeiten

- Zug 17, Nachricht 33 (planner_repaired): the planner's first answer needed a repair
- Zug 19, Nachricht 37 (planner_repaired): the planner's first answer needed a repair
- Zug 22, Nachricht 43 (planner_repaired): the planner's first answer needed a repair
- Zug 31, Nachricht 61 (planner_repaired): the planner's first answer needed a repair
- Zug 32, Nachricht 63 (planner_repaired): the planner's first answer needed a repair
- Zug 40, Nachricht 79 (planner_repaired): the planner's first answer needed a repair
- Zug 47, Nachricht 93 (planner_repaired): the planner's first answer needed a repair
- Zug 48, Nachricht 95 (planner_repaired): the planner's first answer needed a repair
- Zug 49, Nachricht 98 (extraction_repaired): the extractor's first answer needed a repair
- Zug 50, Nachricht 99 (planner_repaired): the planner's first answer needed a repair
- Zug 56, Nachricht 111 (planner_repaired): the planner's first answer needed a repair
- Zug 59, Nachricht 118 (extraction_repaired): the extractor's first answer needed a repair
- Zug 69, Nachricht 137 (planner_repaired): the planner's first answer needed a repair
- Zug 78, Nachricht 155 (planner_repaired): the planner's first answer needed a repair
- Spieler: 9× keine gültige JSON-Entscheidung (Züge 31, 35, 37, 49, 52, 59, 68, 72, 79)
- Einrichtung: reload restored test chat "Avereth Live 20261207-230110Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon_price 1, no_go 4, time_authority 8, scene_context 13, area 1, schema 4, quest_goal 1, regard_evidence 3, object_source 1, quest_dependency 1, engine_owned_fact 1, guild_payout 1, knowledge_source 4, thread_change 5, offer 2, pc_inventory 2, ambient 3, arrival_evidence 2, world_rule 5, npc_continuity 2, thread_source 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 9/80 Erstantworten ungültig (11.3 %); 9 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 85 | 12 | 1.1 s | 2.2 s | 14754 | 12544 | 116 | 51 | stop 85 | 0 |
| board | 3 | 1 | 4.4 s | 12.6 s | 3575 | 3072 | 932 | 29 | stop 3 | 0 |
| narrator | 73 | 0 | 4.2 s | 6.4 s | 13234 | 9216 | 462 | 70 | stop 73 | 0 |
| extract | 75 | 2 | 4.0 s | 9.6 s | 16567 | 13568 | 625 | 271 | stop 75 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 25:40 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 14.5 s) | 0:35 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 19:45 min — Median 14.4 s, p90 23.5 s, max 35.5 s |
| 80 Züge, Spieler-Entscheidung | 1:55 min — Median 1.2 s, 9 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:03 min / 0:21 min / 6:16 min / 6:35 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 16.2 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 10:50 min, 80 Züge ≈ 21:40 min (ohne Einrichtung) |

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
