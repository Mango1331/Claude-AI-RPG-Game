# Avereth Live-Test 20261208-002034Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgebrochen: unerwarteter UI-Zustand — turn 28: no reply after the message
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** mage (mage.arcane_bolt, mage.arcane_ward) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Mage: a curious newcomer who listens to witnesses, follows promising leads and prepares for danger.
- **Züge:** 28 · **Dauer:** 13:24 min · **LLM-Aufrufe der Engine/des Erzählers:** 80
- **Beobachtete Abdeckung:** 7 unterschiedliche gebuchte Reiseziele · 1 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 10
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | ac67d8aa3677 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8922, Start 21.6 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/K3-24042/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/K3-24042/api/v1/models: 434 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, z-ai/glm-5.2:tee, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261208-002034Z-roadside_livelihood“, Seed 24042 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Mage. | Engine (Menü/Rückfrage) | creation_complete | Select base class | public roadside verge outside Glassmere | 80/60 | 2.9 s |
| 2 | I pick Arcane Bolt and Arcane Ward. | Engine (Menü/Rückfrage) | creation_complete | Complete class creation with two starter skills | public roadside verge outside Glassmere | 80/72 | 2.7 s |
| 3 | I walk to the town gate and head into Glassmere toward the Adventurers' Guild. | Erzähler | creation_complete | Reach the Guild to find a starter contract | Adventurers' Guild hall, Glassmere | 80/72 | 20.8 s |
| 4 | I register with the Guild and pay the two silver. | Erzähler | creation_complete | Register with the Adventurers' Guild | Adventurers' Guild hall, Glassmere | 80/72 | 14.7 s |
| 5 | I hand the clerk two silver and sign my name as Alaric, hall of Glassmere. | Erzähler | creation_complete | Complete Guild registration | Adventurers' Guild hall, Glassmere | 80/72 | 16.0 s |
| 6 | I read the four notices marked with red strips on the board. | Erzähler | open_run_duration | Find a starter contract | Adventurers' Guild hall, Glassmere | 80/72 | 11.2 s |
| 7 | I take the Glasswing Moth notice to the clerk and ask her to book it under my name. | Erzähler | open_run_duration | Accept a starter contract at the Guild | Adventurers' Guild hall, Glassmere | 80/72 | 21.9 s |
| 8 | I ask the clerk whether the moths near the mill are dangerous for a novice on his own, and whether she's heard what to watch out for out the… | Erzähler | open_run_duration | Gather information before heading to Wethers Mill | Adventurers' Guild hall, Glassmere | 80/72 | 15.0 s |
| 9 | I leave the Guild by the south gate and follow the mill road toward Wethers Mill. | Erzähler | open_run_duration | Travel to the contract site at Wethers Mill | gravel ridge above Wethers Mill | 80/72 | 37.3 s |
| 10 | I walk down to the yard gate and call out to the woman by the barn: "I'm from the Guild — I've taken the contract to cull the Glasswing moth… | Erzähler | open_run_duration | Announce Guild business to the mill workers and get their guidance on hunting the moths | gravel ridge above Wethers Mill | 80/72 | 17.5 s |
| 11 | "In the yard, please." I lift the latch, enter the yard, show her the contract slip, and ask her to point out the safe path toward the east … | Erzähler | open_run_duration | Enter the yard, verify contract and get directions to the hunting spot | the millwrights' drying yard at Wethers Mill | 80/72 | 39.9 s |
| 12 | I cast my starter attack spell at Glasswing Moth A on the fodder stack. | Engine (Menü/Rückfrage) | open_run_duration | Attack the contract target | the millwrights' drying yard at Wethers Mill | 80/72 | 6.3 s |
| 13 | I cast Arcane Bolt at Glasswing Moth A on the fodder stack. | Erzähler | open_run_duration | Attack the contract target with the correct skill name | the millwrights' drying yard at Wethers Mill | 75/62 | 24.5 s |
| 14 | I cast Arcane Bolt at Glasswing Moth B hovering in front of me. | Erzähler | open_run_duration | Finish the second contract moth | the millwrights' drying yard at Wethers Mill | 75/52 | 26.2 s |
| 15 | I ask the woman whether the cull counts as done at two big moths, or whether she'd like me to go after the third one that drifted off toward… | Erzähler | open_run_duration | Confirm the cull is complete and offer to finish the third moth | the millwrights' drying yard at Wethers Mill | 75/52 | 18.8 s |
| 16 | I thank the woman, tell her I'll leave the drifter to her, and set off down the lane back toward Caelreth to report the cull at the Guild ha… | Erzähler | open_run_duration | Finish the contract and return to the Guild | Adventurers' Guild hall, Glassmere | 75/55 | 26.1 s |
| 17 | I hand the clerk the contract slip and report that both big Glasswing Moths at Wethers Mill are dead. | Erzähler | open_run_duration | Turn in the completed cull contract at the Guild hall | Adventurers' Guild hall, Glassmere | 75/55 | 28.0 s |
| 18 | I take the coins and ask the clerk whether there's anyone in town who treats bites properly, since I'd rather not lose the arm to rot. | Erzähler | open_run_duration | Collect pay and get the arm cleaned | Adventurers' Guild hall, Glassmere | 75/55 | 19.6 s |
| 19 | I thank the clerk, head to the blue door off the fish corner two streets up, and knock to see Mother Anney about a moth bite. | Erzähler | open_run_duration | Get the bitten arm treated by Mother Anney | Mother Anney's house, blue door off the fish corner | 75/56 | 21.8 s |
| 20 | I tell her the Guild sent me, the clerk at the hall recommended her, and I hold out my arm and pull the torn sleeve back so she can see the … | Erzähler | open_run_duration | Get the bitten arm treated by Mother Anney | Mother Anney's house, blue door off the fish corner | 75/56 | 22.2 s |
| 21 | I dig out two coppers, put them in her palm, and set my arm in the bowl. | Erzähler | open_run_duration | Pay Mother Anney and get the bite washed | Mother Anney's house, blue door off the fish corner | 75/56 | 20.0 s |
| 22 | "I just signed with the Guild — cleared the moths at Wethers Mill this morning. And I'm curious: that hollow-cheeked man hounding Bess's hus… | Erzähler | open_run_duration | Get the arm treated and learn about the fish-corner threat | Mother Anney's house, blue door off the fish corner | 75/56 | 23.1 s |
| 23 | I thank her, take up my staff, and head out to the Lens and Ladle two streets down for dinner. | Erzähler | open_run_duration | Get food and hear more of the town's talk | the Lens and Ladle | 75/57 | 23.1 s |
| 24 | "The stew and bread, then — a copper and a half." I put the coins on the counter and add: "What do people talk about here of an afternoon? A… | Erzähler | open_run_duration | Buy dinner and hear the tapster's talk | the Lens and Ladle | 75/57 | 49.0 s |
| 25 | "The two loaves for a half-copper, then." I put another half-copper on the counter and take my stew and bread to a table. |  | open_run_duration | Complete the bread purchase and eat | the Lens and Ladle | 75/57 | 10.2 s |
| 26 | I buy the two small loaves for a half-copper, put the coins on the counter, and carry my stew and bread to a table. | Erzähler | open_run_duration | Complete the bread purchase and eat dinner | the Lens and Ladle | 75/57 | 20.3 s |
| 27 | "The two loaves for one copper, like you said." I put a copper on the counter and carry my stew and bread to a table by the window. | Erzähler | open_run_duration | Complete the agreed bread purchase and eat dinner | the Lens and Ladle | 75/57 | 36.9 s |
| 28 | I finish my stew and cross over to Tam. "You mentioned the Guild may have posted the Northmead wolves — I'm a new mage looking for a hunt. A… | – | open_run_duration | Learn about the wolf job from the carter | the Lens and Ladle | 75/57 | 34.2 s **no reply after the message** |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 7 (notiert vor Zug 8): Contract shows 0/1 moths; kill and keep loot rule noted.
- zu Zug 9 (notiert vor Zug 10): Grain scattered along the lane smells sour and something pale is moving in the ditch grass — possible snare or bait hazard near the gate.
- zu Zug 11 (notiert vor Zug 12): Contract still 0/1; two MEDIUM moths (24 HP each) visible on the stack, a third above.
- zu Zug 12 (notiert vor Zug 13): System asked which skill — using Arcane Bolt.
- zu Zug 14 (notiert vor Zug 15): Contract panel shows 2/1 defeated — goal may already be met; overhead moth sign remains.
- zu Zug 15 (notiert vor Zug 16): Contract panel shows 2/1 defeated — goal exceeded; mana down to 52, bitten arm needs cleaning back in town.
- zu Zug 16 (notiert vor Zug 17): Level 2 with 5 free stat points and a Warenangebot panel appeared; chitin plates in loot; arm still needs cleaning.
- zu Zug 19 (notiert vor Zug 20): MP ticked up to 56 on travel despite being listed 52 earlier.
- zu Zug 21 (notiert vor Zug 22): Bite confirmed clean by Anney; paid 2 copper, COIN 58.
- zu Zug 27 (notiert vor Zug 28): Bread was bought twice in the ledger — possibly two separate purchases at different prices; note as oddity.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t12 | 13 | 2 | – | nein | 2 | gewonnen, 120 XP |

## Quests

- **Cull the Glasswing Moths at Wethers Mill** — active (Zug 7) → completed (Zug 17)
  - Aufgabe: Kill 1 glasswing moth at the millwrights' drying yard at Wethers Mill. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 glasswing moth killed at the millwrights' drying yard at Wethers Mill.

## Auffälligkeiten

- Zug 28 (Runner/UI): no reply after the message
- Zug 5, Nachricht 9 (planner_repaired): the planner's first answer needed a repair
- Zug 10, Nachricht 20 (extraction_repaired): the extractor's first answer needed a repair
- Zug 21, Nachricht 41 (planner_repaired): the planner's first answer needed a repair
- Zug 24, Nachricht 47 (planner_repaired): the planner's first answer needed a repair
- Zug 25, Nachricht 49 (planner_failed): the planner failed: buy seq 1: the price words "half-copper" carry no single amount in his message (quote_not_found); quote exactly his one price, or set price_evidence to null
- Zug 25, Nachricht 49 (planner_repaired): the planner's first answer needed a repair
- Zug 26, Nachricht 51 (planner_repaired): the planner's first answer needed a repair
- Seitenfehler: Bad Gateway     at sendOpenAIRequest (http://127.0.0.1:8922/scripts/openai.js:3199:19)     at async sendGenerationRequest (http://127.0.0.1:8922/script.js:6118:16)
- Hinweis (error): API returned an errorBad Gateway
- Spieler: 3× keine gültige JSON-Entscheidung (Züge 17, 22, 23)
- Server: Chat completion request error:  Bad Gateway {"error":{"message":"budget guard: upstream error terminated"}}
- Einrichtung: reload restored test chat "Avereth Live 20261208-002034Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon_price 2, anchor_first_contact 1, population 1, knowledge_source 1, world_rule 4, thread_change 2, schema 3, engine_owned_fact 1, offer 1, time_authority 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 3/28 Erstantworten ungültig (10.7 %); 3 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 31 | 5 | 2.2 s | 5.1 s | 14280 | 12544 | 117 | 41 | stop 31 | 0 |
| board | 1 | 0 | 7.7 s | 7.7 s | 3307 | 0 | 1262 | 435 | stop 1 | 0 |
| narrator | 24 | 0 | 6.9 s | 15.5 s | 12972 | 256 | 454 | 50 | stop 23 | 0 |
| extract | 24 | 1 | 5.9 s | 23.6 s | 16080 | 13568 | 509 | 232 | stop 24 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 13:24 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 21.6 s) | 0:54 min |
| 28 Züge, Spiel (Senden bis HUD nach der Extraktion) | 10:10 min — Median 21.3 s, p90 37.3 s, max 49.0 s |
| 28 Züge, Spieler-Entscheidung | 1:19 min — Median 1.6 s, 3 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:27 min / 0:08 min / 3:25 min / 3:28 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 24.6 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 16:24 min, 80 Züge ≈ 32:47 min (ohne Einrichtung) |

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
