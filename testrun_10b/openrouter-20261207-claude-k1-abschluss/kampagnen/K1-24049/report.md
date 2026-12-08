# Avereth Live-Test 20261207-223731Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Warrior: a practical traveller who likes dependable companions and wants to repay an early kindness.
- **Züge:** 80 · **Dauer:** 23:04 min · **LLM-Aufrufe der Engine/des Erzählers:** 218
- **Beobachtete Abdeckung:** 11 unterschiedliche gebuchte Reiseziele · 3 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 2 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 12
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 3eed710d039b (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8904, Start 28.6 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/K1-24049/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/K1-24049/api/v1/models: 434 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, z-ai/glm-5.2:tee, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-223731Z-roadside_livelihood“, Seed 24049 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Warrior as my base class. | Engine (Menü/Rückfrage) | creation_complete | Start character creation as Warrior | public roadside verge outside Glassmere | 80/60 | 2.9 s |
| 2 | I choose Heavy Slash and Guard as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation with two legal starter skills | public roadside verge outside Glassmere | 85/60 | 2.7 s |
| 3 | I shoulder my pack and walk along the road toward Glassmere, looking for travelers or carts heading the same way. | Erzähler | open_run_duration | Leave the verge and head into town to find work and people | public roadside verge outside Glassmere | 85/60 | 14.3 s |
| 4 | I stop beside the cart and ask Renner and Mistress Sarrow what the quarrel needs — coin now, or cloth to sell? If a helping hand or an escor… | Erzähler | open_run_duration | Join the roadside dispute as a chance to meet people and find paid work | public roadside verge outside Glassmere | 85/60 | 14.7 s |
| 5 | "Aye, that's the sort I am. Renner, take me along the river road to Brenholt and I'll guard the cart — fair share of whatever the cloth fetc… | Engine (Menü/Rückfrage) | open_run_duration | Offer to escort Renner's cloth to Brenholt for pay | public roadside verge outside Glassmere | 85/60 | 7.1 s |
| 6 | I nod to Sarrow — "You'll have your six silver when the cloth sells, on my guard's honor too" — then turn to Renner: the mule's rest, so if … | Erzähler | open_run_duration | Seal the escort deal and set off toward Brenholt with Renner | the river road to Brenholt | 85/60 | 29.8 s |
| 7 | Keep the cart between us and the trees and walk it brisk through the stand — I'll keep my sword loose and eyes on that gap in the hedge. | Erzähler | open_run_duration | Pass the wolf-sign stretch safely with Renner | the river road to Brenholt | 85/60 | 11.7 s |
| 8 | Renner, those breach-paths are worth a word at the factor's — and if the Guild in Brenholt has a wolf cull posted, that's pay and a path bot… | Erzähler | open_run_duration | Continue escort to Brenholt and flag the wolf sign for a paid hunt | the river road to Brenholt | 85/60 | 11.2 s |
| 9 | Renner, if the factor can advance six silver against the cloth, we pay Sarrow's debt at the selling and it's off your back. Now let's reach … | Erzähler | open_run_duration | Continue the escort to Brenholt, raising the six-silver debt with the factor | the river road to Brenholt | 85/60 | 12.2 s |
| 10 | We reach Brenholt at last — let's take the factor first, so the debt's settled before anything else. Renner, lead the way to Ossory's and I'… | Erzähler | open_run_duration | Arrive in Brenholt and go to the factor Ossory with Renner | the factor's house | 85/60 | 22.6 s |
| 11 | "Aye, four silver earnest now and the balance at the count — that suits us, Magister. Renner can hold it toward Sarrow's six until the rest … | Erzähler | open_run_duration | Accept Ossory's four-silver earnest offer on the cloth | the factor's house | 85/60 | 14.1 s |
| 12 | "Guild hall next, then — I want a look at the board before the light goes. Renner, the taproom after, first round's on my sword-hand." I cro… | Erzähler | open_run_duration | Visit the Brenholt Guild hall to check contracts, especially the wolf cull on the river ro… | Adventurers' Guild hall in Brenholt | 85/60 | 16.0 s |
| 13 | I'd like to register — but let me see what coin I'm carrying first. | Erzähler | open_run_duration | Check funds before committing to the two-silver registration | Adventurers' Guild hall in Brenholt | 85/60 | 8.9 s |
| 14 | I'm inside the hall at the counter now — I take the pen and sign my name for the two-silver registration. |  | open_run_duration | Register at the Guild by signing and paying the two-silver fee | Adventurers' Guild hall in Brenholt | 85/60 | 7.6 s |
| 15 | I register at the Guild, paying the two-silver fee and signing my name. | Erzähler | open_run_duration | Register at the Guild | Adventurers' Guild hall in Brenholt | 85/60 | 12.5 s |
| 16 | I stand at the counter in the Adventurers' Guild hall in Brenholt, take the pen the clerk offers, and ask her to register me for two silver. | Erzähler | open_run_duration | Complete Guild registration after repeated refusals despite HUD showing the hall | Adventurers' Guild hall in Brenholt, Brenholt | 85/60 | 15.1 s |
| 17 | I take the steel plate with a nod of thanks. "Market day for the board, then. Is there anything the Guild would take now from a fresh novice… | Erzähler | open_run_duration | Register done; ask about work available now versus waiting for market day | Adventurers' Guild hall in Brenholt, Brenholt | 85/60 | 20.9 s |
| 18 | I walk to the board on the left wall and read the five notices, looking for work a fresh novice blade can take. | Erzähler | open_run_duration | Read the Guild board for a suitable contract | Adventurers' Guild hall in Brenholt, Brenholt | 85/60 | 9.9 s |
| 19 | I take the boar notice from the board and bring it to the counter. "This one suits me — set it under my name, please." | Erzähler | open_run_duration | Accept the boar contract at the Guild counter and verify it is ACTIVE | Adventurers' Guild hall in Brenholt, Brenholt | 85/60 | 13.7 s |
| 20 | I take the new plate and hold it up. "There's the proper bite — now set the boar notice under my name, please." | Erzähler | open_run_duration | Accept the boar contract with the corrected Guild plate | Adventurers' Guild hall in Brenholt, Brenholt | 85/60 | 13.1 s |
| 21 | I put two silver on the counter and sign the roll. "There's the fee and my name — now the boar notice goes under it." | Erzähler | open_run_duration | Complete the Guild registration properly, then accept the boar contract | Adventurers' Guild hall in Brenholt, Brenholt | 85/60 | 13.4 s |
| 22 | With the contract active, I check my blade one more time and set out south along the river road toward the tannery's coppice to hunt the boa… | Erzähler | open_run_duration | Travel to the coppice and hunt the two boars | the oak coppice south of the river road | 85/60 | 11.9 s |
| 23 | I draw my longsword and move into the coppice quietly along the wind's edge, scanning for the boars among the young oaks. | Erzähler | open_run_duration | Hunt the two boars for the active contract | the oak coppice south of the river road | 85/60 | 11.5 s |
| 24 | I set my feet and lunge at the nearer boar — the yearling — driving my longsword into its flank before the sow can turn. | Engine (Menü/Rückfrage) | open_run_duration | Hunt the two boars for the active contract | the oak coppice south of the river road | 85/60 | 3.8 s |
| 25 | Basic Attack: I drive my longsword into the yearling's flank. | Erzähler | open_run_duration | Hunt the two boars for the active contract | the oak coppice south of the river road | 85/60 | 10.0 s |
| 26 | I close the last body-length and engage the yearling, driving my longsword into its flank. | Erzähler | open_run_duration | Hunt the two boars for the active contract | the oak coppice south of the river road | 85/60 | 8.4 s |
| 27 | I wade through the soft ground to close into ENGAGED range of Wild Boar B, then drive my longsword into its flank with a Basic Attack. | Erzähler | open_run_duration | Close the distance and attack the yearling | the oak coppice south of the river road | 81/60 | 8.2 s |
| 28 | Basic Attack: I drive my longsword into the wounded yearling's flank before it can turn. | Erzähler | open_run_duration | Finish the yearling while it is engaged and hurt | the oak coppice south of the river road | 77/60 | 11.9 s |
| 29 | Basic Attack: I finish the wounded yearling with a thrust to the flank before the sow can shield it. | Erzähler | open_run_duration | Kill the yearling (contract boar), then deal with the sow or withdraw | the oak coppice south of the river road | 77/60 | 9.8 s |
| 30 | I note the quest still reads 0/2 despite my kill, then follow the sow's fresh trail into the oaks, sword ready, keeping to the clearer groun… | Erzähler | open_run_duration | Complete the two-boar contract count | the oak coppice south of the river road | 77/60 | 10.3 s |
| 31 | #quests | System (Befehl) | open_run_duration | Check why the contract tally still reads 0/2 after two confirmed kills | the oak coppice south of the river road | 77/60 | 2.8 s |
| 32 | I wipe my blade and head back through the coppice toward the tanner's sheds, to report both boars killed and have the clerk update the contr… | Erzähler | open_run_duration | Complete the boar contract by reporting both kills to the clerk | the tanner's sheds | 77/60 | 15.8 s |
| 33 | "Two of theirs so far — a yearling, and I think the old sow is still out there. I lost her trail in the oaks. I'll take that bench and some … | Erzähler | open_run_duration | Report progress to Hessel, treat the leg, learn where the remaining boars are | the tanner's sheds | 77/60 | 22.1 s |
| 34 | For an hour, until the light's low — then I want a look at that rotted gate corner with Hessel before it goes. | Erzähler | open_run_duration | Rest the leg at the bench, then inspect the gate crossing before dark | the rotted gate corner past the second shed | 77/60 | 17.4 s |
| 35 | I tell Hessel and the boy to get behind the fence and keep clear — I'm not taking a big boar in the dark with a bound leg — then I head back… | Erzähler | open_run_duration | Withdraw from the big boar at night, lodge in town, turn in the contract count | the river road to Brenholt | 77/60 | 18.5 s |
| 36 | I follow the river road west into Brenholt and find the nameless inn with the copper kettle over its door. If the room and supper are still … | Erzähler | open_run_duration | Reach Brenholt lodging, pay, sleep until morning | pallet in the room over the stables at the copper kettle inn | 77/60 | 19.3 s |
| 37 | #sleep until morning | System (Befehl) | open_run_duration | Sleep at the confirmed lodging to recover | pallet in the room over the stables at the copper kettle inn | 77/60 | 3.1 s |
| 38 | Morning: I strap on my armor, break fast with what's left, and head to the Guild hall in Brenholt to report my two boar kills and update the… | Erzähler | open_run_duration | Turn in the boar contract at the Guild hall | Adventurers' Guild hall in Brenholt, Brenholt | 77/60 | 13.8 s |
| 39 | I tell the clerk the boars are dead in the coppice whether the rolls show it or no, and ask where the rest of the sounder roots — I'll go ba… | Erzähler | open_run_duration | Get fresh direction on the boar contract, then hunt the remaining boars | Adventurers' Guild hall in Brenholt, Brenholt | 77/60 | 12.5 s |
| 40 | I ask the clerk if any other takers or partners are on the board for the boar notice — I'd sooner split the deep coppice work with a second … | Erzähler | open_run_duration | Find a partner for the big boars in the deep coppice | Adventurers' Guild hall in Brenholt, Brenholt | 77/60 | 13.7 s |
| 41 | I take the novice contract to cull one wolf on the river road to Brenholt, telling the clerk I'll clear it in the morning before heading int… | Erzähler | open_run_duration | Accept the level-1 wolf cull as a manageable stepping-stone while the boar slip stays open | Adventurers' Guild hall in Brenholt, Brenholt | 77/60 | 13.1 s |
| 42 | I head back to the copper-kettle inn for the night and sleep until morning, so I'm rested for the wolf cull on the river road at dawn. | Erzähler | open_run_duration | Sleep at confirmed lodging to recover before the morning wolf hunt | pallet in the room over the stables at the copper kettle inn | 85/60 | 17.6 s |
| 43 | I finish breakfast and head out the south gate onto the river road toward the ford, keeping an eye on the verges for the wolf. | Erzähler | open_run_duration | Hunt the wolf on the river road for the active cull | the river road to Brenholt | 85/60 | 12.6 s |
| 44 | I continue along the road toward the ford, watching the alder edge for the wolf. | Erzähler | open_run_duration | Hunt the wolf for the active cull | the river road to Brenholt | 85/60 | 14.4 s |
| 45 | I draw my sword, step off the road to put the fence at my back, and close on the wolf at the gate, keeping my shield-side toward the alders … | Erzähler | open_run_duration | Fight Wolf A for the active cull | the river road to Brenholt | 85/60 | 15.5 s |
| 46 | I take the closing lean wolf head-on, cutting at it with my sword as it comes past my shield. | Engine (Menü/Rückfrage) | open_run_duration | Fight the charging wolf | the river road to Brenholt | 85/60 | 4.9 s |
| 47 | I attack Wolf A: I cut at the wolf working through the gate gap before it can pull free. | Erzähler | open_run_duration | Fight the named scene target Wolf A for the cull | the river road to Brenholt | 85/60 | 13.2 s |
| 48 | I step the two strides in to Wolf A and cut at it once I am engaged. | Erzähler | open_run_duration | Close to ENGAGED with Wolf A and attack for the cull | the river road to Brenholt | 81/60 | 13.9 s |
| 49 | I finish Wolf A with a Basic Attack, keeping my shield toward the lean wolf closing from my left. | Engine (Menü/Rückfrage) | open_run_duration | Kill Wolf A for the cull before the other wolves reach me | the river road to Brenholt | 81/60 | 4.9 s |
| 50 | I use my major action: Basic Attack on Wolf A. Minor action: Guard toward the lean wolf on my left. | Engine (Menü/Rückfrage) | open_run_duration | Finish Wolf A while covering the lean wolf | the river road to Brenholt | 81/60 | 4.7 s |
| 51 | My major action is a Basic Attack on Wolf A. | Erzähler | open_run_duration | Finish the cull target | the river road to Brenholt | 81/60 | 14.4 s |
| 52 | I collect the lamb by its forelegs and carry it back through the gate to the fold. | Erzähler | open_run_duration | Deliver the killed lamb and wind down the wolf cull; then head toward Brenholt with the pe… | the river road to Brenholt | 81/60 | 13.3 s |
| 53 | "That's the big one dead at the gate — one wolf down. The lamb was already torn; I'm carrying it back to you now." | Erzähler | open_run_duration | Report the cull kill and deliver the lamb to the fold's owner | the river road to Brenholt | 81/60 | 18.5 s |
| 54 | "Scarred jaw, big through the neck — that's him. I'll take that fire and pottage while I bind my leg, then be on my way. Thanks for the word… | Erzähler | open_run_duration | Accept the shepherd's offered food and fire, tend the bleeding leg, then head on toward Br… | the river road to Brenholt | 81/60 | 17.7 s |
| 55 | I thank the shepherd for the fire and food, then take the westward track toward Brenholt. | Erzähler | open_run_duration | Head on to Brenholt along the burners' track | Brenholt | 81/60 | 17.0 s |
| 56 | I enter the Guild hall and ask the clerk to accept my completed wolf cull at the river road, presenting the kill. | Erzähler | open_run_duration | Turn in the wolf cull contract at the Guild hall | Adventurers' Guild hall in Brenholt, Brenholt | 81/60 | 26.3 s |
| 57 | I ask the clerk to confirm the boar coppice contract is still active and where the tannery's oak coppice lies from here. | Erzähler | open_run_duration | Set out for the boar contract with clear directions | Adventurers' Guild hall in Brenholt, Brenholt | 81/60 | 10.9 s |
| 58 | I thank the clerk and set out along the river road to the burners' turning, then head south into the alders toward the tannery's oak coppice… | Erzähler | open_run_duration | Travel to the boar coppice contract site | the oak coppice south of the river road | 81/60 | 14.1 s |
| 59 | I hold at the fence gap and call out toward the slope: "Hello there! I'm the Guild hunter for the boars — anyone working close by should cle… | Erzähler | open_run_duration | Warn the person downslope before engaging multiple boars | the oak coppice south of the river road | 81/60 | 15.9 s |
| 60 | "You head up the hill and stay clear — I'll manage. Which way is that dip from here, left of the track or right?" I ready my sword and shiel… | Erzähler | open_run_duration | Get the gatherer clear and learn where the mud dip lies before going in | the oak coppice south of the river road | 81/60 | 12.5 s |
| 61 | I follow the fresh boar prints carefully, keeping left of the soft dip, and stop where I can see downhill to scout before committing closer. | Erzähler | open_run_duration | Track and engage the tusker cautiously | the oak coppice south of the river road | 81/60 | 19.7 s |
| 62 | I shout loudly to spook the four feeding sows downhill, holding my position with sword and shield ready in case any charge back uphill. | Erzähler | open_run_duration | Break up the group and thin the sounder with cover advantage | the oak coppice south of the river road | 81/60 | 12.0 s |
| 63 | I brace behind my shield and meet the tusker's charge, thrusting my longsword at him as he closes. | Engine (Menü/Rückfrage) | open_run_duration | Receive the boar's charge on the shield and counter-thrust | the oak coppice south of the river road | 81/60 | 4.9 s |
| 64 | I use Basic Attack. Bracing behind my shield, I thrust my longsword at the charging tusker as he closes. | Erzähler | open_run_duration | Fight the tusker with Basic Attack | the oak coppice south of the river road | 81/60 | 12.4 s |
| 65 | I use Basic Attack. Bracing behind my shield, I thrust my longsword at the tusker as he reaches the rim. | Erzähler | open_run_duration | Meet the tusker's charge with shield and counter-thrust | the oak coppice south of the river road | 81/60 | 12.5 s |
| 66 | I step forward past my shield and use Basic Attack, thrusting my longsword into the tusker's shoulder. | Erzähler | open_run_duration | Engage the tusker at close range and kill it | the oak coppice south of the river road | 69/60 | 21.0 s |
| 67 | I use Basic Attack, thrusting again at the wounded tusker's good shoulder before he charges. | Erzähler | open_run_duration | Finish the wounded boar with cheap attacks | the oak coppice south of the river road | 58/60 | 11.5 s |
| 68 | I receive the charge on my shield and thrust my longsword into the tusker's chest as he hits it. | Engine (Menü/Rückfrage) | open_run_duration | Finish the wounded boar | the oak coppice south of the river road | 58/60 | 4.8 s |
| 69 | I use Basic Attack. I receive the charge on my shield and thrust my longsword into the tusker's chest as he hits it. | Erzähler | open_run_duration | Finish the wounded boar with a cheap attack | the oak coppice south of the river road | 47/60 | 10.3 s |
| 70 | I shove the carcass off me and drive my longsword through the boar's throat with Basic Attack to finish him. | Erzähler | open_run_duration | Finish the dying boar before the others close | the oak coppice south of the river road | 47/60 | 13.4 s |
| 71 | #assign STR 3 VIT 2 | System (Befehl) | open_run_duration | Spend the five free Stat Points from Level 3 on strength and vitality | the oak coppice south of the river road | 47/60 | 3.8 s |
| 72 | I check my stats with #status, since the points I just assigned do not seem to have registered. | Erzähler | open_run_duration | Verify stat spending before engaging the remaining boars | the oak coppice south of the river road | 47/60 | 10.2 s |
| 73 | I back away uphill toward the river road, shield raised, counting the one confirmed kill as my cue to withdraw before the sounder notices me… | Erzähler | open_run_duration | Withdraw from the four remaining boars with the contract's first kill secured | the river road to Brenholt | 47/60 | 12.5 s |
| 74 | I walk east along the river road toward Brenholt and the Guild hall, to report the one boar so far and ask whether half of a two-kill contra… | Erzähler | open_run_duration | Reach Guild hall and settle contract status | Adventurers' Guild hall in Brenholt, Brenholt | 47/60 | 21.6 s |
| 75 | I check my skill offers with #skills before heading back out, since a Riposte Guard offer has been pending. | Erzähler | open_run_duration | Resolve the pending skill offer before returning to finish the second boar | Adventurers' Guild hall in Brenholt, Brenholt | 47/60 | 11.4 s |
| 76 | #skill Riposte Guard ACCEPT | System (Befehl) | open_run_duration | Accept the pending Riposte Guard offer | Adventurers' Guild hall in Brenholt, Brenholt | 47/60 | 3.6 s |
| 77 | #skill Riposte Guard | System (Befehl) | open_run_duration | Check the correct command to accept the pending Riposte Guard offer | Adventurers' Guild hall in Brenholt, Brenholt | 47/60 | 3.5 s |
| 78 | I ask the clerk behind the counter how one accepts a skill offer from the slate — the plain command keeps coming back unknown. | Erzähler | open_run_duration | Resolve the pending Riposte Guard offer via the clerk | Adventurers' Guild hall in Brenholt, Brenholt | 47/60 | 12.9 s |
| 79 | Standing in the Guild hall, I turn my plain intent toward the slate: I accept the Riposte Guard offer, and mean yes. | Erzähler | open_run_duration | Accept the pending skill offer by intent, as the clerk suggested | Adventurers' Guild hall in Brenholt, Brenholt | 47/60 | 10.2 s |
| 80 | I thank the clerk and head south to the oak coppice to finish the second boar before dark. | Erzähler | open_run_duration | Complete the boar contract's second kill | the oak coppice south of the river road | 47/60 | 14.9 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 5 (notiert vor Zug 6): Party panel confirms Renner joined; no System confirmation yet of any pay or debt arrangement.
- zu Zug 9 (notiert vor Zug 10): Engine still listed location as river road; narration now shows arrival at bridge square, so I restate travel to confirm.
- zu Zug 10 (notiert vor Zug 11): Engine offered 4 silver, not the 6 asked; I accept it as partial toward the promised six, with the balance at the count.
- zu Zug 11 (notiert vor Zug 12): Ossory accepted the deal verbally after engine refused my line (sell: he does not hold it) — coins are Renner's, four of six toward Sarrow's debt; balance at market-day count.
- zu Zug 12 (notiert vor Zug 13): Guild board is bare until market day; clerk offers registration for two silver. Coins so far are Renner's — need to know my own purse.
- zu Zug 13 (notiert vor Zug 14): Engine refused registration with 'not at a Guild hall' while narration placed me at the counter; I restate being inside the hall before signing.
- zu Zug 15 (notiert vor Zug 16): Engine refuses guild.register with 'not at a Guild hall' even though HUD location reads 'Adventurers' Guild hall in Brenholt' — third failure; restate with the exact hall name.
- zu Zug 16 (notiert vor Zug 17): Registration succeeded after the branch was established; three silver remain at hand; Guild plate received (Novice rank).
- zu Zug 17 (notiert vor Zug 18): A second present (Ossory/Renner deal) shows 'Here' in the HUD but the narrator only shows the clerk in the hall.
- zu Zug 21 (notiert vor Zug 22): Boar contract is now ACTIVE (0/2). Registration fee was 20 copper, coin at 30.
- zu Zug 23 (notiert vor Zug 24): Boars are SHORT range and unaware; striking the yearling risks the sow charging, as the clerk warned.
- zu Zug 29 (notiert vor Zug 30): HUD shows contract progress 0/2 even though Wild Boar B is confirmed defeated and looted — a possible counter lag or bug.
- zu Zug 32 (notiert vor Zug 33): Turn-in refused: not at a Guild hall — contract count updates only there. Quest is a total kill goal, not two fixed beasts.
- zu Zug 33 (notiert vor Zug 34): Salve and binding applied by Berta; quest is a total-kill goal, turn-in only at a Guild hall.
- zu Zug 35 (notiert vor Zug 36): Engine said NOT ARRIVED and that his way does not lead to Brenholt while narration described arrival and payment of three silver at the copper-kettle inn — treating the System result as authoritative and re-attempting the journey explicitly.
- zu Zug 36 (notiert vor Zug 37): Engine refused arrival while narration described it, but the HUD now confirms Brenholt and the copper-kettle inn room; purchases with no named total were refused, though HUD shows 20:40 at the inn — sleeping to settle the day.
- zu Zug 37 (notiert vor Zug 38): Narration already had him pay 20 coppers and sleep at the copper-kettle inn; #sleep was an unknown command, so recovery is unconfirmed in the HUD.
- zu Zug 38 (notiert vor Zug 39): Engine counts 0/2 despite two confirmed kills; clerk says kills must be 'real in the rolls' — unclear what records them.
- zu Zug 39 (notiert vor Zug 40): Kills at the coppice edge don't register against the contract; engine counts 0/2. HUD shows evening 21:05 despite narrated morning — travelling for the hunt may need to wait for day.
- zu Zug 40 (notiert vor Zug 41): HUD says evening 21:05 night while narration showed a morning in the Guild hall — engine time governs, so any hunt waits for morning and sleep first.
- zu Zug 41 (notiert vor Zug 42): Wolf cull now confirmed ACTIVE (0/1) alongside the boar slip; engine time is night 21:05, so the hunt waits for morning.
- zu Zug 44 (notiert vor Zug 45): Wolf A scene is now active (HP 23/23); the previous 'not arrived' refusals were resolved once I actually reached the ford dip.
- zu Zug 46 (notiert vor Zug 47): The lean second wolf and third voice are not registered targets in the active scene — only Wolf A is attackable.
- zu Zug 49 (notiert vor Zug 50): System requires choosing at most one major and one minor action; the previous combined attack was not resolved.
- zu Zug 50 (notiert vor Zug 51): The System keeps refusing the combined 'major + minor' wording even when split by labels; try one action alone this turn.
- zu Zug 51 (notiert vor Zug 52): Wolf A defeated; cull quest shows 1/1. Level 2 with 5 unspent stat points pending.
- zu Zug 54 (notiert vor Zug 55): The System previously marked the shelter visit as NOT ARRIVED, though the scene there resolved; watch location panels until Brenholt is confirmed.
- zu Zug 57 (notiert vor Zug 58): Payout recorded as 30 cp but coin shows +3 Silver; HUD coin figures need watching. Renner's debt promise from town still pending.
- zu Zug 63 (notiert vor Zug 64): System asked which skill to use for the attack; answered Basic Attack.
- zu Zug 65 (notiert vor Zug 66): System requires a declared step into ENGAGED range before the attack can land.
- zu Zug 70 (notiert vor Zug 71): Skill offer Riposte Guard is pending acceptance via #skills; contract shows 1/2 defeated toward a 2-kill total, with four boars still rooting.
- zu Zug 71 (notiert vor Zug 72): Assign of STR 3 / VIT 2 shows 'Free Stat Points left: 5', as if nothing was spent; HUD still shows the pending Riposte Guard skill offer.
- zu Zug 72 (notiert vor Zug 73): The assign command shows points spent yet reports 5 free points remaining — the stat spending is not registering.
- zu Zug 73 (notiert vor Zug 74): Wolf signs on the hedge remain in the HUD but the narrator's newest reply described only empty rain and the boar carcass behind; treat HUD signs as older intel.
- zu Zug 74 (notiert vor Zug 75): The assign command spent points but still reported 5 free — spending may not be registering. Contract confirmed held, full 80 paid on the second kill.
- zu Zug 75 (notiert vor Zug 76): Stat spending previously showed 5 free points despite being spent — recheck #status after next assign.
- zu Zug 76 (notiert vor Zug 77): The ACCEPT keyword appended to the skill name made the command unknown — acceptance likely needs the plain skill name or a different syntax.
- zu Zug 77 (notiert vor Zug 78): The System rejects both 'Riposte Guard' and the ACCEPT variant as unknown skills, though the offer is plainly listed as pending.
- zu Zug 78 (notiert vor Zug 79): Clerk confirms skill offers are private System slates settled by intent rather than a recitable command; no agent has seen an acceptance fail.
- zu Zug 79 (notiert vor Zug 80): Riposte Guard finally learned via plain intent as the clerk suggested — the pending-offer mystery is resolved.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t24 | 27 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t42 | 48 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t57 | 66 | 1 | – | nein | 1 | gewonnen, 230 XP |

## Quests

- **Boars Rooting Up the Tannery's Oak Coppice** — active (Zug 21)
  - Aufgabe: Kill 2 wild boar at the oak coppice south of the river road. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 wild boar killed at the oak coppice south of the river road.
- **Wolves Flocking the Charcoal Burners' Camp** — expired (Zug 56)
  - Aufgabe: Kill 5 wolf at the charcoaling grounds north of Brenholt. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 5 wolf killed at the charcoaling grounds north of Brenholt.
- **Marsh Slimes Choking the Reed Cutters' Ferry Path** — expired (Zug 56)
  - Aufgabe: Kill 4 marsh slime at the ferry path through the Glassmere reed flats. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 marsh slime killed at the ferry path through the Glassmere reed flats.
- **Cull one wolf at the river road to Brenholt** — active (Zug 41) → completed (Zug 56)
  - Aufgabe: Kill 1 wolf at the river road to Brenholt. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 wolf killed at the river road to Brenholt.
- **The Factor's Survey Seal Left at the Toll Stone** — expired (Zug 56)
  - Aufgabe: The Brenholt factor's clerk left the house's lead survey seal at the old toll stone while checking toll marks on the river road, and the office cannot witness contracts without it. Whoever goes finds the seal and brings it back to the Guild
  - Endzustand: The factor's survey seal is found at the old toll stone and returned to the Guild hall in Brenholt.

## Auffälligkeiten

- Zug 3, Nachricht 6 (extraction_repaired): the extractor's first answer needed a repair
- Zug 4, Nachricht 8 (extraction_repaired): the extractor's first answer needed a repair
- Zug 6, Nachricht 12 (extraction_repaired): the extractor's first answer needed a repair
- Zug 14, Nachricht 27 (planner_failed): the planner failed: $.commands[1] (pay): .to: matches none of anyOf
- Zug 14, Nachricht 27 (planner_repaired): the planner's first answer needed a repair
- Zug 33, Nachricht 65 (planner_repaired): the planner's first answer needed a repair
- Zug 36, Nachricht 72 (extraction_repaired): the extractor's first answer needed a repair
- Zug 45, Nachricht 89 (planner_repaired): the planner's first answer needed a repair
- Zug 54, Nachricht 107 (planner_repaired): the planner's first answer needed a repair
- Zug 61, Nachricht 121 (planner_repaired): the planner's first answer needed a repair
- Zug 66, Nachricht 131 (planner_repaired): the planner's first answer needed a repair
- Zug 73, Nachricht 146 (extraction_repaired): the extractor's first answer needed a repair
- Spieler: 21× keine gültige JSON-Entscheidung (Züge 7, 10, 17, 19, 24, 27, 32, 35, 39, 44, 46, 52, 53, 59, 62, 63, 65, 66, 73)
- Einrichtung: reload restored test chat "Avereth Live 20261207-223731Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 1 Chat-Completion-Aufruf(e) ohne Engine-Block und ohne Engine-Rolle (Nr. 10): hat SillyTavern den Engine-Block weggekürzt (Kontextgröße) oder lief eine fremde Generierung?

System-Panels: CLARIFY 5, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: knowledge_source 2, thread_change 3, standpoint_evidence 3, regard_evidence 3, time_authority 6, arrival_evidence 1, plan_evidence 1, no_go 2, scene_context 5, schema 8, guild_canon_price 1, guild_branch 1, guild_payout 1, world_rule 6, guild_canon 1, ambient 2, engine_owned_fact 2, quest_count 2, anchor_first_contact 1, passage 3, time_cap 1, group_unclear 2, creature_continuity 5, anchor_absent 1, engine_owned_memory 1, attack_commitment 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 19/80 Erstantworten ungültig (23.8 %); 21 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 79 | 6 | 1.2 s | 2.6 s | 14861 | 12544 | 117 | 36 | stop 79 | 0 |
| narrator | 65 | 0 | 3.9 s | 5.5 s | 13092 | 8960 | 504 | 108 | stop 65 | 0 |
| extract | 70 | 5 | 3.8 s | 8.2 s | 16802 | 13568 | 676 | 270 | stop 70 | 0 |
| other | 1 | 0 | 1.8 s | 1.8 s | 279 | 0 | 57 | 24 | stop 1 | 0 |
| board | 2 | 0 | 6.9 s | 8.8 s | 3324 | 0 | 1548 | 241 | stop 2 | 0 |
| forge | 1 | 0 | 0.8 s | 0.8 s | 395 | 0 | 80 | 12 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 23:04 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 28.6 s) | 1:02 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 16:42 min — Median 12.5 s, p90 19.7 s, max 29.8 s |
| 80 Züge, Spieler-Entscheidung | 1:56 min — Median 1.3 s, 21 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:53 min / 0:14 min / 5:03 min / 4:59 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 14.0 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 9:19 min, 80 Züge ≈ 18:38 min (ohne Einrichtung) |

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
