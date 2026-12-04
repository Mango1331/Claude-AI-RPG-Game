# Avereth Live-Test 20261204-172230Z-travel_abc

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** rogue (rogue.razor_cut, rogue.piercing_thrust) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** travel_abc („A/B/C travel comparison — natural movement, revisits and new places“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8790, Temperatur 0.8), Stil: curious traveller: always on the move, eager to see the next street, building, road or landmark, returns to places that were useful or interesting, keeps actions short and concrete
- **Züge:** 40 · **Dauer:** 12:00 min · **LLM-Aufrufe der Engine/des Erzählers:** 111
- **Beobachtete Abdeckung:** 8 unterschiedliche gebuchte Reiseziele · 1 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 4
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.285 |
| Git | fcb0343e9105 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/openrouter.mjs |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8123, Start 15.0 s |
| Browser | chrome 158.0.8127.36 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8790/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8790/api/v1/models: 438 Modell(e) (qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview:free, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, mistralai/devstral-2512, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, mistralai/mistral-saba, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, mistralai/mistral-large-2407, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, anthracite-org/magnum-v4-72b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, mistralai/mixtral-8x22b-instruct, mistralai/mistral-large, openai/gpt-3.5-turbo-0613, openai/gpt-3.5-turbo-16k, mancer/weaver, undi95/remm-slerp-l2-13b, gryphe/mythomax-l2-13b, openai/gpt-4, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 352 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.14 aus diesem Build (Profil verknüpft „Avereth World Lore v0.14“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261204-172230Z-travel_abc“, Seed 285 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| open_run_duration | ja | ✔ | 40 | 80 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select Rogue in the creation menu | public roadside verge outside Alderwatch | 80/60 | 2.8 s |
| 2 | I choose Razor Cut and Piercing Thrust as my two skills. | Engine (Menü/Rückfrage) | creation_complete | Complete creation | public roadside verge outside Alderwatch | 80/60 | 2.7 s |
| 3 | I walk along the road to the gates of Alderwatch. | Erzähler | open_run_duration | Enter the town | West Gate of Alderwatch | 80/60 | 16.5 s |
| 4 | I thank the warden and walk through the gate into the market square. | Erzähler | open_run_duration | Move into the town proper | Alderwatch market square | 80/60 | 10.3 s |
| 5 | I cross the square to the smith's with the crossed shield and cheap sword sign, and step inside to look at daggers. | Erzähler | open_run_duration | Visit the smithy, browse gear | Smithy of Alderwatch | 80/60 | 9.6 s |
| 6 | I step into the smithy and greet the smith: 'Morning. I'm looking for a good dagger — what do you have?' | Erzähler | open_run_duration | Browse daggers at the smithy | Smithy of Alderwatch | 80/60 | 12.9 s |
| 7 | "I'll take the common dagger at eighty copper." I pay the smith the 80 cp and take the dagger, then check my remaining coin in my purse. | Erzähler | open_run_duration | Buy the common dagger from the smith | Smithy of Alderwatch | 80/60 | 12.6 s |
| 8 | I leave the dagger on the bench and head back out into the market square, then walk over to the eel-man's stall to see what he's selling and… | Erzähler | open_run_duration | Leave the smithy without buying and try another merchant | Eel-man's stall | 80/60 | 18.3 s |
| 9 | "What's the pan eel cost, and do you buy anything from travellers? I've only silver on me." | Erzähler | open_run_duration | Talk with the eel-man: ask prices and whether he buys goods | Eel-man's stall | 80/60 | 8.9 s |
| 10 | "Two strips with the jar, then — three copper. And where's this hunter's exchange of yours? I may have trade for them instead." | Engine (Menü/Rückfrage) | open_run_duration | Buy a snack and ask for the hunter's exchange location | Eel-man's stall | 80/60 | 21.0 s |
| 11 | Take two strips with the pickled jar for 4 copper — and point me to that hunter's exchange of yours. | Erzähler | open_run_duration | Buy snack at corrected price and ask directions | Eel-man's stall | 80/60 | 18.0 s |
| 12 | I eat the eel strips on the spot, then walk across the square to the long shed with the antler over the door and ask for Hedda at the long t… | Erzähler | open_run_duration | Move to the hunter's exchange and look to sell wolf pelts | Hunter's Exchange hall | 80/60 | 13.4 s |
| 13 | "Hedda — a traveller's question. What do you take in here, and what's it worth? I've no goods on me yet, but I pass through strange places a… | Erzähler | open_run_duration | Ask Hedda what the exchange buys and values | Hunter's Exchange hall | 80/60 | 14.8 s |
| 14 | "I'll carry word when I've something worth the fee — but point me first: which roads out of Alderwatch lead to woods-strange? Ruins, caves, … | Erzähler | open_run_duration | Get directions to a nearby explorable place | Hunter's Exchange hall | 80/60 | 16.4 s |
| 15 | I thank Hedda and head out of the hall, taking the north road toward the old watchtower on the bald hill where the forest starts. | Erzähler | open_run_duration | Travel the north road to the old watchtower | old watchtower on the bald hill | 80/60 | 11.4 s |
| 16 | I step through the doorway into the tower and look around the dark interior, listening and sniffing for whatever denning under the foundatio… | Erzähler | open_run_duration | Explore the watchtower interior | old watchtower on the bald hill | 80/60 | 13.0 s |
| 17 | I back out of the doorway and follow the old cart-track around the hill's landward side to look at the thick bracken ring along the base of … | Erzähler | open_run_duration | Circumspectly scout the bracken ring on the landward side of the tower | old watchtower on the bald hill | 80/60 | 10.9 s |
| 18 | I crouch at the cold hole's mouth without entering it and search the bracken mat and wall footing around it for anything lost or dropped — a… | Erzähler | open_run_duration | Search the den's exterior for signs and the lost bow | old watchtower on the bald hill | 80/60 | 17.6 s |
| 19 | I take the torn bowstring and the broken arrow with the horn nock, then follow the worn run downhill toward the tree-line at a careful walk. | Erzähler | open_run_duration | Collect found signs and follow the animal run toward the trees | tree-line of the birch stand | 80/60 | 10.7 s |
| 20 | I follow the run under the birch shade, bending left along the wood's edge, keeping to the packed lane and watching ahead. | Erzähler | open_run_duration | Follow the animal run into the birch stand | tree-line of the birch stand | 80/60 | 12.4 s |
| 21 | I freeze a moment and call out softly into the darker green: "Anyone there? I'm on the animal's track — the snares on this run are cut." | Erzähler | open_run_duration | Make contact with whoever just snapped wood down the run | tree-line of the birch stand | 80/60 | 12.0 s |
| 22 | I hold up the broken arrow so she can see it. "Off the run above — at the den mouth in the old watchtower's foundation. You said a nephew lo… | Erzähler | open_run_duration | Show Wren the arrow and ask about the nephew's bow | tree-line of the birch stand | 80/60 | 16.0 s |
| 23 | "Big, or heavy at least — it pulls anchor roots out of the ground, and its den's full of split bones. But it cut your wires with a blade, wh… | Erzähler | open_run_duration | Report the den to Wren and propose following the run together | tree-line of the birch stand | 80/60 | 16.0 s |
| 24 | I walk the rest of the run with Wren, staying on the lane beside her and watching the darker green as she checks her lines. | Erzähler | open_run_duration | Continue down the trapline with Wren | tree-line of the birch stand | 80/60 | 16.0 s |
| 25 | "Agreed — let's get off the run. Lead the way wherever you go when the light goes; I'll walk with you." | Erzähler | open_run_duration | Leave the run with Wren and follow her home | Wren's stead | 80/60 | 14.2 s |
| 26 | "Alaric. I'll take that food, gladly — and I'll tell you what I found in the den while we eat." | Erzähler | open_run_duration | Accept Wren's hospitality and share the den findings over a meal at her stead | Wren's stead | 80/60 | 16.4 s |
| 27 | "That quiver spot on the wall — did the quiver go with the bow? And I'll go up the hill with you at first light to see what's wearing Tam's … | Erzähler | open_run_duration | Agree to investigate the watchtower with Wren and ask about the missing quiver | Wren's stead | 80/60 | 11.2 s |
| 28 | I take the blanket on the hearth bench and sleep until morning, ready to go up the hill with Wren at first light. | Erzähler | open_run_duration | Rest at Wren's stead before the dawn climb | Wren's stead | 80/60 | 14.6 s |
| 29 | "Ready. Lead us up the hill to the watchtower — I'll walk with you and keep eyes on the mist line." | Erzähler | open_run_duration | Set out with Wren toward the watchtower on the bald hill | tree-line of the birch stand | 80/60 | 18.4 s |
| 30 | I step out of cover slowly beside Wren, hands open and away from my blades, and call: "Easy — we're not here for you. Those are Tam's boots … | Erzähler | open_run_duration | Attempt to parley with the armed stranger before it turns to a fight | tree-line of the birch stand | 80/60 | 19.5 s |
| 31 | "Alaric. Wren and I came up to see what's denned there too. Let's settle it together — you get your account, the bow goes back to Wren after… | Engine (Menü/Rückfrage) | open_run_duration | Propose joining forces with the stranger against the den beast | tree-line of the birch stand | 80/60 | 5.6 s |
| 32 | "Then no strings — just a shared hunt. Three of us at the den mouth beat one. Call it, stranger: do we walk up together or in turn?" | Engine (Menü/Rückfrage) | open_run_duration | Continue parley; propose coordinating the den hunt without a formal party | tree-line of the birch stand | 80/60 | 4.7 s |
| 33 | "Fair enough — no invite, just timing. Name yourself and tell us how you want the den mouth worked: together or in turns." | Erzähler | open_run_duration | Continue the parley without triggering a party prompt | tree-line of the birch stand | 80/60 | 14.1 s |
| 34 | "Agreed, Ordic — you first, Wren stands off with the bow, I hold her flank at the den mouth. Say when you're ready to call it. | Erzähler | open_run_duration | Accept Ordic's plan and position for the den hunt | tree-line of the birch stand | 80/60 | 32.0 s |
| 35 | "Then I stand with you — one short at the mouth, no arrow. Call it, Ordic." | Erzähler | open_run_duration | Choose to hold the den mouth with Ordic and let him call the beast | tree-line of the birch stand | 80/60 | 15.4 s |
| 36 | I draw my blades and hold my flank a spear-length off Ordic's right, waiting for the beast to clear the den mouth before striking at it. | Erzähler | open_run_duration | Fight the den beast alongside Ordic | tree-line of the birch stand | 80/60 | 20.5 s |
| 37 | I circle behind the wounded den beast and strike at its hindquarters with both blades, keeping clear of its kick. | Erzähler | open_run_duration | Fight the den beast alongside Ordic | tree-line of the birch stand | 80/60 | 11.1 s |
| 38 | The beast won't be circled at range — I close the distance with a lunge at its flank alongside Ordic, blades ready for the kick. | Erzähler | open_run_duration | Close to ENGAGED and attack the den beast with Ordic | tree-line of the birch stand | 80/60 | 11.9 s |
| 39 | I drive both blades into the exposed hindquarter while Ordic holds it. | Erzähler | open_run_duration | Strike the den beast's open flank | tree-line of the birch stand | 66/60 | 12.9 s |
| 40 | I say it plain: it's Ordic's to finish — I keep my blades clear and let the trapper end it. | Erzähler | open_run_duration | Give Ordic the mercy stroke on the dying beast | tree-line of the birch stand | 66/60 | 10.3 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 2 (notiert vor Zug 3): Creation completed; location is roadside outside Alderwatch. My earlier merchant offer was premature — no merchant was present yet.
- zu Zug 10 (notiert vor Zug 11): Eel-man's offer said 3 cp for two strips plus jar, but the System priced it at 4 cp (2 per strip); he also buys only fish-related goods, so pelts go to the hunter's exchange instead.
- zu Zug 11 (notiert vor Zug 12): Purchase confirmed at 4 cp as expected; eel-man gave clear directions to the hunters' hall north side of the square.
- zu Zug 23 (notiert vor Zug 24): Wren has joined as companion (present, aware). Location consistent: tree-line of the birch stand; the closer snap source still unexplained.
- zu Zug 24 (notiert vor Zug 25): HUD shows two ✎ Take items on the ground; nothing taken yet. A cold ground-draft against the wind — unexplained.
- zu Zug 25 (notiert vor Zug 26): HUD confirms arrival at Wren's stead with Wren present; the second 'present' entry is labelled Hunter (the new hunter NPC) — an odd duplicate of the scene tag, worth watching.
- zu Zug 29 (notiert vor Zug 30): Narration placed the dead hare and feather in the lane, but the HUD still lists them as takeable on the ground here — likely a missed pickup, worth noting. Two visible threats (Stranger LONG, Den Beast A 28/28); not committed to combat.
- zu Zug 30 (notiert vor Zug 31): Parley is holding — distance moved to MEDIUM, arrow still nocked but not aimed.
- zu Zug 31 (notiert vor Zug 32): The System shows a 'null declined the invitation' — seems my words were read as a party invite despite no command; the stranger NPC declined. Will coordinate by talk instead.
- zu Zug 32 (notiert vor Zug 33): System keeps misreading plain speech as a party invite — 'null declined' twice. Avoiding words like 'together/join' phrased as commands.
- zu Zug 34 (notiert vor Zug 35): Narration itself confirms Wren is not on the hill, matching the HUD — apparently she vanished between the climb and here; noted as a person/event oddity.
- zu Zug 37 (notiert vor Zug 38): First failed attack taught the range rule: Basic Attack needs the target ENGAGED and my reach doesn't close it — must declare closing movement with the strike.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t36 | 39 | 1 | – | nein | – | offen |

## Quests

Keine angenommen.


## Auffälligkeiten

- Zug 10, Nachricht 19 (planner_repaired): the planner's first answer needed a repair
- Zug 34, Nachricht 68 (extraction_repaired): the extractor's first answer needed a repair
- Zug 34, Nachricht 68 (extractor_recovery): the extractor required empty recovery (status applied)
- Zug 34, Nachricht 68 (finish): extract ended with finish_reason "length"
- Runner-Hinweis (dem Spieler nicht gezeigt): Rename ChatRenaming chat…
- Spieler: 11× keine gültige JSON-Entscheidung (Züge 9, 10, 13, 14, 17, 18, 19, 22, 27, 37, 39)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 1 Chat-Completion-Aufruf(e) ohne Engine-Block und ohne Engine-Rolle (Nr. 85): hat SillyTavern den Engine-Block weggekürzt (Kontextgröße) oder lief eine fremde Generierung?
- 1 Aufruf(e) mit finish_reason "length" (Nr. 92 extract)

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: schema 5, offer 1, knowledge_source 1, thread_change 5, party_decision 4, plan_evidence 2, plan_place 2, standpoint_evidence 1, time_authority 3, world_rule 1, thread_source 1, group_unclear 1, creature_continuity 2.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 1, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 11/40 Erstantworten ungültig (27.5 %); 11 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 39 | 1 | 1.2 s | 2.6 s | 13718 | 12544 | 114 | 40 | stop 39 | 0 |
| narrator | 35 | 0 | 4.3 s | 5.2 s | 12528 | 8960 | 565 | 78 | stop 35 | 0 |
| extract | 36 | 0 | 4.0 s | 9.1 s | 15297 | 13568 | 776 | 401 | stop 35, length 1 | 1 |
| other | 1 | 0 | 0.6 s | 0.6 s | 307 | 0 | 53 | 22 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 12:00 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 15.0 s) | 0:31 min |
| 40 Züge, Spiel (Senden bis HUD nach der Extraktion) | 9:07 min — Median 13.2 s, p90 19.5 s, max 32.0 s |
| 40 Züge, Spieler-Entscheidung | 0:51 min — Median 1.1 s, 11 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:14 min / 0:00 min / 2:41 min / 3:10 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 14.9 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 9:57 min, 80 Züge ≈ 19:55 min (ohne Einrichtung) |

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
