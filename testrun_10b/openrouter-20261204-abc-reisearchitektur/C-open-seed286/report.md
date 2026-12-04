# Avereth Live-Test 20261204-182008Z-travel_abc

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** rogue (rogue.razor_cut, rogue.evasive_step) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** travel_abc („A/B/C travel comparison — natural movement, revisits and new places“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8790, Temperatur 0.8), Stil: curious traveller: always on the move, eager to see the next street, building, road or landmark, returns to places that were useful or interesting, keeps actions short and concrete
- **Züge:** 40 · **Dauer:** 10:58 min · **LLM-Aufrufe der Engine/des Erzählers:** 112
- **Beobachtete Abdeckung:** 8 unterschiedliche gebuchte Reiseziele · 0 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 13
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.285 |
| Git | a22d03a589cf (experiment/285c-open-arrival) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/openrouter.mjs |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8123, Start 14.5 s |
| Browser | chrome 158.0.8127.36 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8790/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8790/api/v1/models: 438 Modell(e) (qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview:free, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, mistralai/devstral-2512, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, mistralai/mistral-saba, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, mistralai/mistral-large-2407, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, anthracite-org/magnum-v4-72b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, mistralai/mixtral-8x22b-instruct, mistralai/mistral-large, openai/gpt-3.5-turbo-0613, openai/gpt-3.5-turbo-16k, mancer/weaver, undi95/remm-slerp-l2-13b, gryphe/mythomax-l2-13b, openai/gpt-4, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.14 aus diesem Build (Profil verknüpft „Avereth World Lore v0.14“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261204-182008Z-travel_abc“, Seed 286 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| open_run_duration | ja | ✔ | 40 | 80 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select Rogue in the creation menu | public roadside verge outside Alderwatch | 80/60 | 2.9 s |
| 2 | I choose Razor Cut and Evasive Step as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation with two chosen Rogue skills | public roadside verge outside Alderwatch | 80/60 | 2.7 s |
| 3 | I walk to the town gate of Alderwatch and enter the town. | Erzähler | creation_complete | Enter Alderwatch to start exploring | Alderwatch | 80/60 | 10.2 s |
| 4 | I walk to the market square ahead and look around the stalls. | Erzähler | open_run_duration | Explore toward the market square | Alderwatch market square | 80/60 | 9.5 s |
| 5 | I walk to the shop with the crossed hunting horns sign and look at the cards pegged along its board. | Erzähler | open_run_duration | Explore a new shop on the square | The Tallying Horn | 80/60 | 13.6 s |
| 6 | I step inside The Tallying Horn and browse the hides and trade goods, looking for anything a traveller might need. | Erzähler | open_run_duration | Explore inside the shop | The Tallying Horn | 80/60 | 11.1 s |
| 7 | I go up to the old man at the counter and ask what he pays for hides and pelts. | Erzähler | open_run_duration | Ask merchant about selling trade goods | The Tallying Horn | 80/60 | 11.6 s |
| 8 | I tell him I've nothing to sell yet, and ask what he charges for a coil of snare-wire and a couple of trap hooks. | Erzähler | open_run_duration | Price small trapping gear from the trader | The Tallying Horn | 80/60 | 14.7 s |
| 9 | Eight coppers it is — I'll take the wire, hooks and stake — and I shift casually to put myself between the smith-apron man and the drover at… | Erzähler | open_run_duration | Buy the trapping gear and quietly block the pickpocket | The Tallying Horn | 80/60 | 16.7 s |
| 10 | I let the drover pass out the door, then turn back to the old man and ask who posted the trap-line card out front — the one wanting a man wi… | Erzähler | open_run_duration | Learn who posted the trap-line card and whether the work is real | The Tallying Horn | 80/60 | 11.1 s |
| 11 | I thank the old man and step out of The Tallying Horn, crossing to the square to find the board-keeper and leave word that a man with his ow… | Erzähler | open_run_duration | Leave the shop and leave word with the board-keeper for Tam Broadhurst | The Tallying Horn | 80/60 | 13.7 s |
| 12 | I step out of The Tallying Horn into the square and go to the board-keeper's table, asking her to leave word for Tam Broadhurst that a man w… | Erzähler | open_run_duration | Leave the shop and leave word for Tam with the board-keeper | The Tallying Horn | 80/60 | 11.7 s |
| 13 | I give her my name — Alaric — and ask her to add it to the slate for Tam. | Erzähler | open_run_duration | Leave word with the board-keeper | The Tallying Horn | 80/60 | 15.0 s |
| 14 | I step away from the board and cross to the chandlery, stepping inside to look over what the girl's candle shop sells. | Erzähler | open_run_duration | Leave the square and enter the chandlery as a new destination | the chandlery | 80/60 | 11.9 s |
| 15 | I ask the shopkeeper what a horn lantern costs, since I'll want light for trap-line work. | Erzähler | open_run_duration | Ask the price of a horn lantern | the chandlery | 80/60 | 9.9 s |
| 16 | I take the lantern with the lit and ready candle and ask her for the total price of exactly that. | Erzähler | open_run_duration | Buy a horn lantern with candle | the chandlery | 80/60 | 8.7 s |
| 17 | I accept — nineteen coppers for the lantern with the candle lit and ready — and hand over the coins. | Erzähler | open_run_duration | Buy the horn lantern with lit candle | the chandlery | 80/60 | 9.3 s |
| 18 | I pick up my new lantern, step out of the chandlery, and cross the square to the board-keeper to leave word for Tam that I'm equipped and lo… | Erzähler | open_run_duration | Leave the shop and leave word for Tam with the board-keeper | the chandlery | 80/60 | 12.6 s |
| 19 | I thank the board-keeper and head over to the Feathersmost tavern to look for Tam Broadhurst — it's as good a time as any to find him. | Erzähler | open_run_duration | Travel to the Feathersmost tavern to find Tam | the Feathersmost tavern | 80/60 | 10.3 s |
| 20 | I tell the tavern keeper I'm looking for Tam Broadhurst — word is he drinks here most evenings. | Erzähler | open_run_duration | Ask the tavern keeper about Tam | the Feathersmost tavern | 80/60 | 12.5 s |
| 21 | I buy some bread and cheese for the road, then head west out of Alderwatch toward Marden farm to take the wolf-hunting card. | Erzähler | open_run_duration | Buy food and travel to Marden farm for the wolf-hunt contract | the Feathersmost tavern | 80/60 | 11.0 s |
| 22 | I accept — four copper for the wrapped bread and cheese — pay, take the bundle, and set out west from Alderwatch on the road toward Marden f… | Erzähler | open_run_duration | Buy the food and travel west | road fork on the west road | 80/60 | 14.0 s |
| 23 | I take the south fork toward the lit farmhouse, hoping for a bed for the night before the dark catches me. | Erzähler | open_run_duration | Seek lodging at the farmhouse before nightfall | stone and turf farmhouse with a byre | 80/60 | 12.0 s |
| 24 | I tell the farmer I'm looking for a bed for the night and will pay a copper or two for a corner by the fire. | Erzähler | open_run_duration | Ask the farmer for paid lodging | stone and turf farmhouse with a byre | 80/60 | 14.6 s |
| 25 | I take the three-copper rate — corner by the fire, supper meat and the loft — and hand Grel three copper. | Erzähler | open_run_duration | Pay for lodging, supper and loft at Grel's farm | stone and turf farmhouse with a byre | 80/60 | 14.1 s |
| 26 | I hand the farmwife the third copper for a slice of the bacon and settle on the stool by the hearth for supper. |  | open_run_duration | Pay the extra copper for the supper meat and eat | stone and turf farmhouse with a byre | 80/60 | 4.5 s |
| 27 | I give the farmwife one copper for a slice of the bacon and sit on the stool by the hearth to eat supper. | Engine (Menü/Rückfrage) | open_run_duration | Pay the third copper for bacon and eat supper at the farmhouse | stone and turf farmhouse with a byre | 80/60 | 4.3 s |
| 28 | I give the farmwife one copper for a slice of the bacon. | Engine (Menü/Rückfrage) | open_run_duration | Pay the third copper for bacon before eating supper | stone and turf farmhouse with a byre | 80/60 | 3.6 s |
| 29 | I give the farmer woman — the one called Farmer on the list — one copper for a slice of the bacon. | Erzähler | open_run_duration | Pay for bacon, naming the person to resolve the CLARIFY | stone and turf farmhouse with a byre | 80/60 | 10.5 s |
| 30 | #pay dec.pay.t26.1 | System (Befehl) | open_run_duration | Pay the 1 cp bacon payment card | stone and turf farmhouse with a byre | 80/60 | 3.0 s |
| 31 | I set the copper down on the table for the farmwife and take the cut bacon to eat by the fire. |  | open_run_duration | Complete the bacon payment in the scene and eat | stone and turf farmhouse with a byre | 80/60 | 5.4 s |
| 32 | I take the slice of bacon and eat it by the fire. | Erzähler | open_run_duration | Eat the supper bacon already paid for | stone and turf farmhouse with a byre | 80/60 | 11.1 s |
| 33 | I thank the farmwife for supper, take the blanket she offers, and ask if I may sleep in the loft until morning. | Erzähler | open_run_duration | Accept lodging and sleep overnight at the farmhouse | stone and turf farmhouse with a byre | 80/60 | 10.7 s |
| 34 | I climb the ladder into the byre loft, wrap myself in the blanket in the hay, and sleep until morning. | Erzähler | open_run_duration | Sleep overnight at the farmhouse loft and set out for Marden at dawn | stone and turf farmhouse with a byre | 80/60 | 12.3 s |
| 35 | I climb down and join Grel in the yard. "What beast makes tracks like that, Grel? Should I be walking west or waiting?" | Erzähler | open_run_duration | Ask Grel about the huge tracks before setting out toward Marden | stone and turf farmhouse with a byre | 80/60 | 13.5 s |
| 36 | I point out the tracks to the boy. "Your stray stood in this yard last night — prints right there by the trough, heading north off the grave… | Erzähler | open_run_duration | Report the tracks to Havel and set out west for Marden | Marden farm | 80/60 | 23.1 s |
| 37 | I stop at the gate and call out to the person walking over: "Evening — the Guild card on your post about the lambing pens. Might I talk abou… | Erzähler | open_run_duration | Speak to the Marden farm person about the wolf contract | Marden farm | 80/60 | 35.1 s |
| 38 | I edge back inside the gate beside Hobb and keep low. "Three at once is beyond me alone — can we drive them off from here with fire and nois… | Erzähler | open_run_duration | Handle the dusk wolf standoff with Hobb without taking on three wolves alone | Marden farm | 80/60 | 17.3 s |
| 39 | I run for the fire-drum by the far gable and light it fast, then start rattling the pen hurdles to raise every noise we've got. | Erzähler | open_run_duration | Drive the wolves off with fire and noise | Marden farm | 80/60 | 19.3 s |
| 40 | I join Hobb by the fire and take him up on the stew, saying, "Let's talk terms — ten a head and ears, with your signature to the Squire's ma… | Erzähler | open_run_duration | Talk contract terms with Hobb over the fire | Marden farm | 80/60 | 19.2 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 7 (notiert vor Zug 8): Engine confirms Alaric is inside The Tallying Horn; the earlier NOT ARRIVED was resolved by re-entering.
- zu Zug 9 (notiert vor Zug 10): Pickpocket did not act once blocked; he distracted me by pitching an awl. HUD still shows both trader and pickpocket present and ENGAGED.
- zu Zug 10 (notiert vor Zug 11): HUD still lists both trader and pickpocket as present and ENGAGED inside the shop even though the narration had the pickpocket leave and only the trader remain — noted as a possible contradiction.
- zu Zug 11 (notiert vor Zug 12): HUD still lists me inside The Tallying Horn with trader and pickpocket present and ENGAGED, contradicting the narration that had the pickpocket leave and the trader remain; also the NOT ARRIVED reply was still narrated at the board, so I repeat the move once more.
- zu Zug 12 (notiert vor Zug 13): HUD again contradicts narration: it still places me inside The Tallying Horn with trader and pickpocket ENGAGED, though the narration twice had me leave and the engine now shows no NOT ARRIVED.
- zu Zug 13 (notiert vor Zug 14): HUD still places me inside The Tallying Horn with trader and pickpocket ENGAGED, contradicting narration that I left twice; the board-keeper is now listed as present in the shop, matching the earlier 'wrong place' pattern.
- zu Zug 14 (notiert vor Zug 15): HUD finally shows me in the chandlery with only the shopkeeper present — location tracking caught up after many mismatched turns. The thin apron man's shade is empty; the same woman was the girl with candles, though she'd carried none.
- zu Zug 19 (notiert vor Zug 20): HUD confirms I'm at the Feathersmost, tavern keeper only present, no Tam yet. Coin is 23 copper after the lantern purchase.
- zu Zug 25 (notiert vor Zug 26): Engine booked only 2 copper of the three offered; the third copper for the bacon was to be paid at the fire — paying it now. HUD location 'stone and turf farmhouse with a byre' matches narration.
- zu Zug 26 (notiert vor Zug 27): Last input failed with 'planner failed'; rephrasing the same payment simply.
- zu Zug 28 (notiert vor Zug 29): Engine keeps returning CLARIFY 'which one?' — the present list has both 'Grel (farmer)' and 'Farmer', so the target name is ambiguous; trying the exact list name.
- zu Zug 29 (notiert vor Zug 30): After three CLARIFYs, naming 'the one called Farmer on the list' produced a PAYMENT CARD NOT PAID; paying it now via #pay as instructed.
- zu Zug 30 (notiert vor Zug 31): Payment finally confirmed via #pay (wallet 16 cp); the narrator now expects the coin to be handed over in the scene.
- zu Zug 31 (notiert vor Zug 32): Payment is confirmed via #pay (16 cp); the in-scene handover keeps failing the planner, so I drop the coin wording and just eat.
- zu Zug 32 (notiert vor Zug 33): Supper and payment finally settled after #pay; blanket offered for the night. Travel to Marden tomorrow per the standing goal.
- zu Zug 34 (notiert vor Zug 35): HUD confirmed overnight sleep at the farmhouse; a large four-toed beast crossed the yard in the night, per narration and the HUD sign.
- zu Zug 36 (notiert vor Zug 37): Travel from Havel's farm to Marden confirmed by HUD (Day 2, 18:30, Marden farm); narration made it roughly one long day despite 'two days' being said.

## Kämpfe

Kein Kampf.

## Quests

Keine angenommen.


## Auffälligkeiten

- Zug 9, Nachricht 17 (planner_repaired): the planner's first answer needed a repair
- Zug 18, Nachricht 36 (extraction_repaired): the extractor's first answer needed a repair
- Zug 24, Nachricht 47 (planner_repaired): the planner's first answer needed a repair
- Zug 25, Nachricht 49 (planner_repaired): the planner's first answer needed a repair
- Zug 26, Nachricht 51 (planner_failed): the planner failed: pay seq 1: the money "I hand the farmwife the third copper" continues in his words; quote the complete amount he hands over, or null when he names no complete amount
- Zug 26, Nachricht 51 (planner_repaired): the planner's first answer needed a repair
- Zug 29, Nachricht 57 (planner_repaired): the planner's first answer needed a repair
- Zug 31, Nachricht 61 (planner_failed): the planner failed: pay seq 1: the money "a copper" is no single amount in his message (money_not_found); quote his exact coin words, or null when he names none
- Zug 31, Nachricht 61 (planner_repaired): the planner's first answer needed a repair
- Zug 37, Nachricht 74 (extraction_repaired): the extractor's first answer needed a repair
- Zug 37, Nachricht 74 (extractor_recovery): the extractor required empty recovery (status applied)
- Zug 37, Nachricht 74 (finish): extract ended with finish_reason "length"
- Zug 38, Nachricht 76 (extraction_repaired): the extractor's first answer needed a repair
- Runner-Hinweis (dem Spieler nicht gezeigt): Rename ChatRenaming chat…
- Spieler: 10× keine gültige JSON-Entscheidung (Züge 7, 9, 18, 21, 24, 25, 34, 35, 39, 40)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 1 Aufruf(e) mit finish_reason "length" (Nr. 101 extract)

System-Panels: CLARIFY 2, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: ambient 2, no_go 3, scene_context 7, world_rule 5, knowledge_source 4, standpoint_evidence 1, offer 3, schema 9, entity_fact 1, thread_source 1, thread_change 2, engine_owned_memory 1, gear_offer 1, npc_continuity 1, anchor_first_contact 1, time_authority 1, pc_inventory 1, group_unclear 1, party_decision 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 1, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 10/40 Erstantworten ungültig (25.0 %); 10 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 43 | 6 | 1.0 s | 1.9 s | 13918 | 12672 | 108 | 58 | stop 43 | 0 |
| narrator | 33 | 0 | 3.6 s | 5.1 s | 12431 | 9216 | 491 | 93 | stop 33 | 0 |
| extract | 36 | 2 | 4.0 s | 9.3 s | 15455 | 13568 | 756 | 403 | stop 35, length 1 | 1 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 10:58 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 14.5 s) | 0:30 min |
| 40 Züge, Spiel (Senden bis HUD nach der Extraktion) | 7:58 min — Median 11.7 s, p90 19.2 s, max 35.1 s |
| 40 Züge, Spieler-Entscheidung | 0:57 min — Median 1.2 s, 10 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 0:50 min / 0:00 min / 2:14 min / 2:57 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 13.4 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 8:55 min, 80 Züge ≈ 17:50 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 37 | – | 35.1 s | 11.7 s |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (371 Dateien, Größe und Zeit): unverändert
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
