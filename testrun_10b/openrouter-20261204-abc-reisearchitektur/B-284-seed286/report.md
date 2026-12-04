# Avereth Live-Test 20261204-175550Z-travel_abc

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** rogue (rogue.razor_cut, rogue.piercing_thrust) · Regelstand 2 (Warrior, Mage, Rogue)
- **Ziel-Dungeon:** Old Crown Catacombs, Ebene 1 (Vertrag quest.clear_the_old_crown_catacombs_level_1)
- **Leitfaden:** travel_abc („A/B/C travel comparison — natural movement, revisits and new places“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8790, Temperatur 0.8), Stil: curious traveller: always on the move, eager to see the next street, building, road or landmark, returns to places that were useful or interesting, keeps actions short and concrete
- **Züge:** 40 · **Dauer:** 11:25 min · **LLM-Aufrufe der Engine/des Erzählers:** 111
- **Beobachtete Abdeckung:** 7 unterschiedliche gebuchte Reiseziele · 3 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 1
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.284 |
| Git | 0fe1ba537102 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/openrouter.mjs |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8123, Start 16.0 s |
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
| Kampagne | Chat „Avereth Live 20261204-175550Z-travel_abc“, Seed 286 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| open_run_duration | ja | ✔ | 40 | 80 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select Rogue in the creation menu | public roadside verge outside Alderwatch | 80/60 | 2.9 s |
| 2 | I pick Razor Cut and Piercing Thrust as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Complete Rogue creation | public roadside verge outside Alderwatch | 80/60 | 2.7 s |
| 3 | I walk into Alderwatch and head straight toward the market square. | Erzähler | open_run_duration | Enter Alderwatch and explore | Alderwatch market square | 80/60 | 9.9 s |
| 4 | I walk over to the stall with the painted sword-and-arrow sign and look at what the merchant sells. | Erzähler | open_run_duration | Find a weapons/armour merchant in the market square | Alderwatch market square | 80/60 | 20.0 s |
| 5 | I ask the merchant whether he'll take 4 silver for the secondhand shortbow on the table. | Erzähler | open_run_duration | Continue browsing the hunting goods shop, consider a small purchase | Alderwatch market square | 80/60 | 15.4 s |
| 6 | I buy the secondhand shortbow for 4 silver. | Erzähler | open_run_duration | Purchase the confirmed shortbow | Alderwatch market square | 80/60 | 11.4 s |
| 7 | I accept the offer: four silver for the secondhand shortbow, and I hand over the coins. | Engine (Menü/Rückfrage) | open_run_duration | Complete the shortbow purchase at the confirmed price | Alderwatch market square | 80/60 | 4.5 s |
| 8 | I offer him 40 cp — four silver — for the secondhand shortbow. | Erzähler | open_run_duration | Resolve the price conflict and buy the shortbow at the merchant's stated four silver | Alderwatch market square | 80/60 | 18.5 s |
| 9 | I count forty copper into the merchant's open palm and take the shortbow. | Erzähler | open_run_duration | Complete the shortbow purchase at the merchant's confirmed 40 cp total | Alderwatch market square | 80/60 | 14.0 s |
| 10 | I accept the engine price and buy the shortbow for 80 copper, counting out the coins. | Erzähler | open_run_duration | Complete the shortbow purchase at the binding 80 cp price | Alderwatch market square | 80/60 | 9.0 s |
| 11 | I leave the coins on the trestle and step away from the stall — the bow will have to wait. I walk across the market square toward the Guild … | Erzähler | open_run_duration | Give up on the unaffordable bow and move to a new location | Adventurers' Guild hall, Alderwatch | 80/60 | 18.5 s |
| 12 | I walk up to the counter and tell the balding clerk I'm a new Rogue looking to see the contracts board — what's open to an F-Rank newcomer? | Erzähler | open_run_duration | Browse Guild contracts | Adventurers' Guild hall, Alderwatch | 80/60 | 11.1 s |
| 13 | Two silver by the market rate — that's forty copper, which I have. I count out the forty copper and ask the clerk to register me as a Rogue. | Erzähler | open_run_duration | Pay for Guild registration with my 40 cp | Adventurers' Guild hall, Alderwatch | 80/60 | 10.3 s |
| 14 | Twenty copper it is — I push the extra coins back, count out twenty copper, sign my name in the ledger as a Rogue, and step onto the measuri… | Erzähler | open_run_duration | Pay the corrected 20 cp fee and register as a Rogue | Adventurers' Guild hall, Alderwatch | 80/60 | 15.7 s |
| 15 | I tuck the Guild plate away and walk over to the contracts board to read what's posted for Novices. | Erzähler | open_run_duration | Browse the Guild contracts board as a registered Novice | Adventurers' Guild hall, Alderwatch | 80/60 | 29.3 s |
| 16 | I pick my Guild plate up off the flagstones and pin back my own slip — I accept 'The Stray That Bites'. | Erzähler | open_run_duration | Recover the dropped plate and accept the level-1 cat contract | Adventurers' Guild hall, Alderwatch | 80/60 | 13.1 s |
| 17 | With the READY slip tucked away, I walk out of the Guild hall and cross to the market square to look for the feral cat by the fish stalls. | Erzähler | open_run_duration | Travel to the market square to hunt the contracted cat | Alderwatch market square | 80/60 | 11.9 s |
| 18 | I approach the big man in the blue apron at the fish stalls and ask if he's seen the feral cat that's been troubling the market — Guild busi… | Erzähler | open_run_duration | Ask fishmongers about the contracted cat's whereabouts | Alderwatch market square | 80/60 | 12.3 s |
| 19 | I ask the fishmonger for a scrap head or hide as bait, then crouch and peer into the shadowed gaps under the stalls. | Erzähler | open_run_duration | Lure or locate the feral cat under the stalls | Alderwatch market square | 80/60 | 15.5 s |
| 20 | I pick up the gray pike's head and set it in the open gap between the crates, then step back down the row and wait, watching the shadows fro… | Erzähler | open_run_duration | Set bait and watch for the cat | Alderwatch market square | 80/60 | 14.6 s |
| 21 | I draw my dagger and move in on the feral cat at the crate shadow, striking low as it stares me down. | Erzähler | open_run_duration | Attack the contracted feral cat | Alderwatch market square | 65/60 | 10.5 s |
| 22 | I use Piercing Thrust on the feral cat at close range. | Erzähler | open_run_duration | Finish the contracted cat | Alderwatch market square | 65/60 | 10.7 s |
| 23 | I wipe my blade, thank the fishmonger, and walk back to the Adventurers' Guild hall to turn in the completed contract The Stray That Bites. | Erzähler | open_run_duration | Return to the Guild hall and turn in the cat contract | Adventurers' Guild hall, Alderwatch | 65/60 | 12.2 s |
| 24 | I pick up the three silver and study the board for a new contract. | Erzähler | open_run_duration | Collect payout and browse the Guild board | Adventurers' Guild hall, Alderwatch | 65/60 | 10.1 s |
| 25 | I take The Cooper's Branding Iron contract from the board and accept it at the desk. | Erzähler |  | Accept an easy level-2 fetch contract | Adventurers' Guild hall, Alderwatch | 65/60 | 10.4 s |
| 26 | I leave the Guild hall and walk out through the west gate to Cooper's Row, heading for Marta Odry's work-shelter on the verge. | Erzähler | open_run_duration | Travel to the contract location | Marta Odry's work-shelter | 65/60 | 11.0 s |
| 27 | I approach the workbench slowly, watching the breathing shape under it, and search the tools for the brass branding iron while keeping my di… | Erzähler | open_run_duration | Search for the branding iron without startling the creature | Marta Odry's work-shelter | 65/60 | 14.4 s |
| 28 | I take the brass branding iron from the bench and back out of the lean-to, leaving the animal undisturbed. | Erzähler | open_run_duration | Collect the iron without waking the animal | public roadside verge outside Alderwatch | 65/60 | 11.3 s |
| 29 | I walk back east through the west gate to the Adventurers' Guild hall and turn in The Cooper's Branding Iron contract at the desk. | Erzähler | open_run_duration | Return to the Guild hall and turn in the completed contract | Adventurers' Guild hall, Alderwatch | 65/60 | 18.7 s |
| 30 | I take the coin from the counter, then ask the clerk if the Guild board has a good contract for a walk east or out of town — something easy … | Erzähler | open_run_duration | Collect payout and find a new contract for travel | Adventurers' Guild hall, Alderwatch | 65/60 | 16.6 s |
| 31 | #assign VIT 2 WIL 2 INT 1 | System (Befehl) | open_run_duration | Spend the 5 free stat points | Adventurers' Guild hall, Alderwatch | 65/60 | 3.0 s |
| 32 | I take the 'Clear the Old Crown Catacombs, Level 1' slip and accept the contract at the desk. | Erzähler | open_run_duration | Accept the catacombs contract | Adventurers' Guild hall, Alderwatch | 65/60 | 12.2 s |
| 33 | I head out of the Guild hall and take the west road west, following the clerk's directions to the fork past the toll post and up the chapel … | Erzähler | open_run_duration | Travel to the Old Crown Catacombs | the west road past the ruined chapel | 65/63 | 14.2 s |
| 34 | I cross the grave slabs and head down the undercroft steps into the catacombs. | Erzähler | open_run_duration | Enter the Old Crown Catacombs dungeon | chapel undercroft | 65/64 | 14.0 s |
| 35 | I move cautiously down the gallery toward the scraping sound, staying near the right wall with my dagger ready. | Erzähler | open_run_duration | Investigate the source of the scraping in the catacombs | chapel undercroft | 65/64 | 14.7 s |
| 36 | I strike at the unaware kneeling skeleton from behind, driving my dagger into its skull. | Erzähler | open_run_duration | Ambush the Restless Skeleton A | chapel undercroft | 65/64 | 10.4 s |
| 37 | I step into ENGAGED range and strike at the kneeling skeleton's skull. | Erzähler | open_run_duration | Close the gap and attack | chapel undercroft | 65/64 | 9.2 s |
| 38 | I move down the dark gallery toward the second scraping sound, keeping to the right wall with my dagger ready. | Erzähler | open_run_duration | Advance deeper into the catacombs toward the second skeleton | chapel undercroft | 65/64 | 19.5 s |
| 39 | I rush at the sword-dragging skeleton from behind, closing to ENGAGED and striking its skull with my dagger. | Erzähler | open_run_duration | Ambush Restless Skeleton B | chapel undercroft | 65/64 | 10.6 s |
| 40 | I strike again with Piercing Thrust at the skeleton's cracked skull. | Erzähler | open_run_duration | Finish Restless Skeleton B | chapel undercroft | 65/64 | 12.6 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 2 (notiert vor Zug 3): Creation confirmed; starting on roadside verge outside Alderwatch.
- zu Zug 4 (notiert vor Zug 5): Earlier pelts offer had no basis — I carry no pelts, so I dropped that idea. HUD confirms market square; engine says shopfront not yet reached despite narration.
- zu Zug 5 (notiert vor Zug 6): Engine price confirmed at 80 cp; accepting the offer now.
- zu Zug 7 (notiert vor Zug 8): Price conflict: System claims 80 cp (eight silver), merchant twice stated a binding four silver total. Trying four silver first as the merchant's offer stands.
- zu Zug 10 (notiert vor Zug 11): Third failure on the same purchase — I lack the coin (only 40 cp). Dropping it and moving on; contradiction noted: engine says 80 cp binding, merchant claims forty.
- zu Zug 11 (notiert vor Zug 12): Left the bow stall without completing the purchase — coin short for the binding 80 cp price; contradiction between merchant's 40 cp offer and engine's 80 cp noted.
- zu Zug 12 (notiert vor Zug 13): Exchange rate resolved: 80 cp = 4 silver, so 1 silver = 20 cp; the 2 silver fee equals exactly my 40 cp — just affordable.
- zu Zug 14 (notiert vor Zug 15): Registration complete: F power rank, Novice Guild rank, plate issued, 30 cp left. Clerk earlier misstated copper-silver rate (claimed 10:1 vs engine 5:1) — engine prices are authoritative.
- zu Zug 15 (notiert vor Zug 16): Narrator had me fumble and drop the plate; HUD shows it 'On the ground — Take'. Engine board offers 5 Novice contracts, several above level 1.
- zu Zug 17 (notiert vor Zug 18): Engine said 'arrival pending' but HUD confirms I'm in the market square — contradiction noted.
- zu Zug 20 (notiert vor Zug 21): Cat spawned as Feral Cat A, HP 30/30, SHORT — one-on-one fight against a young-dog-sized animal; it is aware of me.
- zu Zug 22 (notiert vor Zug 23): Combat resolved cleanly: cat defeated, quest marked READY. Minor oddity: loot (pelt and claws) appeared without any skinning action, and HP 65/80 after the fight.
- zu Zug 28 (notiert vor Zug 29): Odd smudge on the doorpost and a large unknown animal sheltering inside remain unexplained; quest marked READY for turn-in.
- zu Zug 31 (notiert vor Zug 32): Oddity: System says 5 free Stat Points left after my #assign of exactly 5; I may have 5 more than expected.
- zu Zug 38 (notiert vor Zug 39): Same ambush pattern as skeleton A: closing plus strike in one declared action succeeded there; last refusal was for omitting movement.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t20 | 21 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t35 | 37 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t37 | 39 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **The Stray That Bites** — active (Zug 16) → completed (Zug 23), READY
  - Aufgabe: Kill 1 feral cat at Alderwatch market square. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 feral cat killed at Alderwatch market square.
- **Clear the Old Crown Catacombs, Level 1** — active (Zug 32), Dungeon loc.old_crown_catacombs Ebene 1
  - Aufgabe: Clear level 1 of Old Crown Catacombs. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Old Crown Catacombs is clear.
- **The Cooper's Branding Iron** — active (Zug 25) → completed (Zug 29)
  - Aufgabe: Bring Marta Odry's brass branding iron back to the Guild from her leaning work-shelter on the roadside verge, where she left it before the storm.
  - Endzustand: Marta Odry's brass branding iron is brought back to the Guild.

## Auffälligkeiten

- Zug 38, Nachricht 76 (extraction_repaired): the extractor's first answer needed a repair
- Runner-Hinweis (dem Spieler nicht gezeigt): Rename ChatRenaming chat…
- Spieler: 10× keine gültige JSON-Entscheidung (Züge 6, 7, 10, 20, 22, 24, 27, 31, 33, 35)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: no_go 1, standpoint_evidence 1, guild_canon_price 1, anchor_first_contact 1, board_stable_player 1, ambient 1, thread_source 1, pc_inventory 1, world_rule 1, engine_owned_fact 2, engine_owned_detail 1, anchor_absent 1, schema 1, guild_payout 1, quest_dependency 1, thread_change 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 10/40 Erstantworten ungültig (25.0 %); 10 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 37 | 0 | 1.1 s | 3.9 s | 13983 | 12544 | 113 | 40 | stop 37 | 0 |
| narrator | 36 | 0 | 4.4 s | 5.8 s | 12847 | 8960 | 470 | 61 | stop 36 | 0 |
| extract | 37 | 1 | 3.0 s | 8.1 s | 15595 | 13312 | 478 | 186 | stop 37 | 0 |
| board | 1 | 0 | 15.9 s | 15.9 s | 3473 | 0 | 2280 | 728 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 11:25 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 16.0 s) | 0:33 min |
| 40 Züge, Spiel (Senden bis HUD nach der Extraktion) | 8:27 min — Median 12.2 s, p90 18.7 s, max 29.3 s |
| 40 Züge, Spieler-Entscheidung | 0:55 min — Median 1.5 s, 10 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:01 min / 0:16 min / 2:48 min / 2:26 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 14.0 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 9:21 min, 80 Züge ≈ 18:43 min (ohne Einrichtung) |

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
