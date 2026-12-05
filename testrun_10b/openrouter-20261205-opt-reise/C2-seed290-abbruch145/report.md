# Avereth Live-Test 20261205-011946Z-travel_abc2

## Kurzfassung

- **Ergebnis:** abgebrochen: Fehler im Runner — page.evaluate: Target crashed 
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** rogue (rogue.razor_cut, rogue.evasive_step) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** travel_abc2 („A / C-offen / C-modified — natural long play: getting around, places, people, dungeons“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8791, Temperatur 0.8), Stil: curious adventurer: likes to see new streets, buildings, roads and wild places, talks to the people he meets, takes up small jobs and leads that promise something interesting, goes back to places and people that were useful or friendly, keeps actions short and concrete
- **Züge:** 145 · **Dauer:** 43:02 min · **LLM-Aufrufe der Engine/des Erzählers:** 438
- **Beobachtete Abdeckung:** 36 unterschiedliche gebuchte Reiseziele · 2 Kämpfe · 2 Verkäufe (36 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 29
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.285 |
| Git | caff68c496c1 (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8126, Start 12.5 s |
| Browser | chrome 158.0.8127.36 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8791/r/C2-s290/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8791/r/C2-s290/api/v1/models: 436 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview:free, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, mistralai/devstral-2512, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, mistralai/mistral-saba, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, mistralai/mistral-large-2407, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, mistralai/mixtral-8x22b-instruct, mistralai/mistral-large, openai/gpt-3.5-turbo-0613, openai/gpt-3.5-turbo-16k, gryphe/mythomax-l2-13b, openai/gpt-4, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.14 aus diesem Build (Profil verknüpft „Avereth World Lore v0.14“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261205-011946Z-travel_abc2“, Seed 290 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue. | Engine (Menü/Rückfrage) | creation_complete | Select Rogue as base class in the creation menu | public roadside verge outside Alderwatch | 80/60 | 2.8 s |
| 2 | I choose Razor Cut and Evasive Step. | Engine (Menü/Rückfrage) | creation_complete | Complete Rogue creation with two starter skills | Market street by Alderwatch's gate | 80/60 | 2.7 s |
| 3 | I head toward Alderwatch's main gate and look for a Guild hall or notice board in town. | Erzähler | open_run_duration | Enter town and find the Guild | Market street by Alderwatch's gate | 80/60 | 11.4 s |
| 4 | I walk down the market street toward the branching and try to read the sign there. | Erzähler | open_run_duration | Explore the town and find a Guild hall | Adventurers' Guild hall, Alderwatch | 80/60 | 7.3 s |
| 5 | I follow the left street down Wagon Makers' Row to the Guild hall and go inside. | Erzähler | open_run_duration | Reach and enter the Guild hall | Adventurers' Guild hall, Alderwatch | 80/60 | 8.5 s |
| 6 | "New face — I'd like to register as a Rogue, and I'd like to see what contracts you have for beginners." | Erzähler | open_run_duration | Register at the Guild and ask about novice contracts | Adventurers' Guild hall, Alderwatch | 80/60 | 14.9 s |
| 7 | I pay the two silver registration fee, sign my name in the ledger, and press my hand on the measuring stone. | Erzähler | creation_complete | Complete Guild registration | Adventurers' Guild hall, Alderwatch | 80/60 | 7.3 s |
| 8 | "I'll take the serpent cull at the roadside verge, please — stamp that slip for me." | Erzähler | open_run_duration | Accept the level-1 serpent contract | public roadside verge outside Alderwatch | 80/60 | 7.8 s |
| 9 | I head out through the main gate to the roadside verge and look for a basking serpent on the warm gravel. | Erzähler | open_run_duration | Travel out to the verge and hunt the contracted serpent | public roadside verge outside Alderwatch | 80/60 | 10.2 s |
| 10 | I creep closer along the grass verge, staying downwind of the stone pile, and ready my shortbow to shoot the serpent if it stirs. | Erzähler | open_run_duration | Stalk and attack the basking serpent | public roadside verge outside Alderwatch | 80/60 | 10.8 s |
| 11 | I shoot my arrow at the serpent's head. | Erzähler | open_run_duration | Kill the contracted serpent with a shot from five paces | public roadside verge outside Alderwatch | 80/60 | 8.1 s |
| 12 | I step back quickly to a dozen paces to open the range, then loose my arrow at the serpent's head. | Erzähler | open_run_duration | Kill the contracted serpent with a bow shot from proper range | public roadside verge outside Alderwatch | 75/60 | 9.2 s |
| 13 | I close the remaining distance to ENGAGED range and strike at the serpent with my dagger. | Erzähler | open_run_duration | Attack the serpent in melee with the dagger | Adventurers' Guild hall, Alderwatch | 75/60 | 7.3 s |
| 14 | Contract kill is done — I head back along the road to the Alderwatch Guild hall to turn in the serpent slip. | Erzähler | open_run_duration | Return to Guild hall and report the completed cull | Adventurers' Guild hall, Alderwatch | 75/60 | 9.6 s |
| 15 | #assign VIT 2 WIL 2 INT 1 | System (Befehl) | open_run_duration | Spend level-up stat points, favoring survivability | apothecary on Cooper's Row | 75/60 | 2.7 s |
| 16 | I pocket the coins, thank the clerk, and head out of the Guild hall toward the apothecary on Cooper's Row to get my leg wound cleaned and bo… | Erzähler | open_run_duration | Get the wound treated at the apothecary | apothecary on Cooper's Row | 75/60 | 19.5 s |
| 17 | I sit down and say: "One copper for the cleaning and binding, please — and I'll take the numbing salve too. That's eleven coppers total." | Engine (Menü/Rückfrage) | open_run_duration | Accept the apothecary's named price for wound treatment plus salve | apothecary on Cooper's Row | 75/60 | 7.5 s |
| 18 | I buy the wound cleaning and binding for 1 copper and the numbing weed salve for 10 coppers — 11 coppers total — from the apothecary. | Erzähler | open_run_duration | Clarify the pending purchase with named goods, merchant and total price | apothecary on Cooper's Row | 75/60 | 12.7 s |
| 19 | I'll buy the numbing weed salve for 10 coppers as well, please. | Erzähler | open_run_duration | Complete the planned purchase of the salve | apothecary on Cooper's Row | 75/60 | 9.1 s |
| 20 | I buy one jar of the numbing weed salve from the apothecary for 10 coppers. | Erzähler | open_run_duration | Purchase the salve jar as a binding offer | hunter's exchange | 75/61 | 7.8 s |
| 21 | I thank the apothecary and head out to the hunter's exchange to ask about selling my two wolf pelts. | Erzähler | open_run_duration | Sell surplus loot at the hunter's exchange | hunter's exchange | 75/61 | 12.9 s |
| 22 | "Sixteen for the pair sounds fair — I'll take it." |  | open_run_duration | Accept the confirmed offer of 16 coppers for two wolf pelts | hunter's exchange | 75/61 | 5.0 s |
| 23 | I sell my two wolf pelts to the merchant here for sixteen coppers, as she offered. | Erzähler | open_run_duration | Complete the pelt sale with clearer phrasing | hunter's exchange | 75/61 | 17.8 s |
| 24 | "Sixteen coppers it is." I pocket the coin, then ask if she has any hunting knives or gear for sale, since she mentioned the trade in parts. | Erzähler | open_run_duration | Confirm the sale landed and ask about buying gear at the exchange | hunter's exchange | 75/61 | 21.0 s |
| 25 | I'll take the fine hunting knife for 140 coppers, please. | Engine (Menü/Rückfrage) | open_run_duration | Buy a proper skinning blade | hunter's exchange | 75/61 | 5.2 s |
| 26 | I'll take the fine hunting knife — the first of the two 140-copper ones — please. | Erzähler | open_run_duration | Buy the fine hunting knife as named position | hunter's exchange | 75/61 | 9.4 s |
| 27 | I'll take the common hunting knife at eighty coppers, then. | Erzähler | open_run_duration | Buy the affordable common knife instead | Woods by the old wolf trail | 75/65 | 10.4 s |
| 28 | I thank her and leave the exchange, heading out of Alderwatch along the road toward the woods where I hunted the wolves before. | Erzähler | open_run_duration | Leave town to hunt wolves for sellable parts | low oak ridge on the old wolf trail | 75/68 | 12.8 s |
| 29 | I follow the trail deeper into the woods, watching for fresh wolf sign. | Erzähler | open_run_duration | Track wolves to hunt for sellable parts | low oak ridge on the old wolf trail | 75/68 | 10.4 s |
| 30 | I head down into the fern-choked hollow where the crow called, moving quietly. | Erzähler | open_run_duration | Explore the hollow for wolves or tracks | deadfall and bramble stretch | 75/68 | 9.6 s |
| 31 | I move quietly down along the runnel toward the deadfall and bramble where the crow keeps calling. | Erzähler | open_run_duration | Investigate the crow disturbance near the runnel | deadfall and bramble stretch | 75/68 | 10.3 s |
| 32 | I edge closer to the deadfall and peer into the shadow under the trunk, keeping my knife in hand. | Erzähler | open_run_duration | Inspect the strange greenish glimmer under the fallen trunk | deadfall and bramble stretch | 75/68 | 13.7 s |
| 33 | I back away a few paces from the deadfall and watch the pulsing glimmer from a distance, knife ready. | Erzähler | open_run_duration | Observe the strange light in the carcass without touching it | low oak ridge on the old wolf trail | 75/71 | 8.8 s |
| 34 | I leave the light in the doe alone and head back to the old wolf trail, watching for fresh sign as I go. | Erzähler | open_run_duration | Return to hunting wolves for sellable parts | high ground of the low oak ridge | 75/73 | 9.3 s |
| 35 | I follow the wolf trail onward up the ridge spine toward its high ground. | Erzähler | open_run_duration | Continue along the trail toward the ridge top | high ground of the low oak ridge | 75/73 | 9.1 s |
| 36 | I scan the forest and bog country from the crest, looking for any moving shapes or fresh wolf sign on the far side of the saddle. | Erzähler | open_run_duration | Glass from the high ground for wolves or leads | low oak ridge on the old wolf trail | 75/75 | 8.2 s |
| 37 | I follow the old wolf trail down through the rock saddle to the far side of the ridge. | Erzähler | open_run_duration | Explore beyond the crest into unknown country | stream below the low breast of ground | 75/76 | 9.8 s |
| 38 | I cross the meadow on the deer trail toward the stream, keeping an eye out for fresh tracks. | Erzähler | open_run_duration | Explore the meadow and stream edge for game sign | stream below the low breast of ground | 75/76 | 9.3 s |
| 39 | I follow the stream's near bank downstream along the alders, watching the water and cover. | Erzähler | open_run_duration | Explore downstream along the stream | stream below the low breast of ground | 75/76 | 8.9 s |
| 40 | I keep following the bank around the shoulder where the timber thickens. | Erzähler | open_run_duration | Explore downstream past the bend | the timber on the far bank | 75/76 | 9.5 s |
| 41 | I follow the slow reach downstream past the deadfall, then cross the gravel bar and follow the folded grass into the timber on the far bank. | Erzähler | open_run_duration | Investigate the body-wide fold of grass at the deadfall | the timber on the far bank | 75/76 | 16.8 s |
| 42 | I follow the pressed line uphill into the beech dark, away from the water. | Erzähler | open_run_duration | Trail the big animal sign uphill | the timber on the far bank | 75/76 | 8.6 s |
| 43 | I turn back down the slope toward the stream, to follow it back before the light gets long. | Erzähler | open_run_duration | Head home along the stream before evening | Alderwatch west gate | 75/76 | 8.0 s |
| 44 | I follow the stream the rest of the way back to the meadow, then take the road toward town before dark. | Erzähler | open_run_duration | Return to town for the evening | Alderwatch west gate lodge | 75/76 | 15.3 s |
| 45 | I go to the lodge and speak to Warden Ossory. "Alaric, Guild-registered rogue, come back in from the stream before dark." | Erzähler | open_run_duration | Check in at the gate lodge for late entry | Alderwatch west gate lodge | 75/76 | 12.0 s |
| 46 | "Just fishing the west reach and following a game trail a while. Nothing else out there. Day's done, so I'm home." | Erzähler | open_run_duration | Answer Ossory's question and get into town for the evening | the Hearthstone | 75/76 | 13.9 s |
| 47 | I go to the Hearthstone for supper. | Erzähler | open_run_duration | Get evening food at the tavern Ossory recommended | the Hearthstone | 75/76 | 19.0 s |
| 48 | The sausage plate and a mug of ale, please — what's the total for the two? | Erzähler | open_run_duration | Order supper and get a bound price | the Hearthstone | 75/76 | 14.3 s |
| 49 | I nod and put three copper on the bar. "There's the three — thanks." | Erzähler | open_run_duration | Pay the agreed 3 copper for supper and ale | the Hearthstone | 75/76 | 16.6 s |
| 50 | I slide one copper over. "There's the copper for the mug of dark ale — pour it." | Erzähler | open_run_duration | Buy the ale for the confirmed 1 copper price | the Hearthstone | 75/76 | 8.6 s |
| 51 | #pay dec.pay.t46.1 | System (Befehl) | open_run_duration | Pay the confirmed 1 copper price card for the ale | the Hearthstone | 75/76 | 3.2 s |
| 52 | I take the mug and my plate to a table and eat my supper, washing it down with the ale. | Erzähler | open_run_duration | Eat the paid supper and ale | the Hearthstone | 75/76 | 17.3 s |
| 53 | ITEM + the mug of ale — I drink the mug of dark ale with my supper at the table, then return the empty mug to the bar. | Erzähler | open_run_duration | Answer the clarification question and finish supper with the paid ale | the Hearthstone | 95/76 | 15.2 s |
| 54 | I take the free bench by the fire, wrap up, and sleep until morning. | Erzähler | open_run_duration | Sleep for free on the fire bench | the Hearthstone | 95/76 | 13.6 s |
| 55 | "What's the price for something warm from the kettle and a slice of that fresh bread?" | Erzähler | open_run_duration | Get the breakfast price | the Hearthstone | 95/76 | 8.3 s |
| 56 | I slide the copper over. "I'm wanting it — the kettle and a slice, one copper." | Erzähler | open_run_duration | Buy the confirmed 1-copper breakfast | hunter's exchange | 95/76 | 9.5 s |
| 57 | I eat the bread with the warm brew, then set out for the hunters' exchange to see what that voice behind the shop was about. | Erzähler | open_run_duration | Finish breakfast and visit the hunters' exchange | hunter's exchange | 95/76 | 12.7 s |
| 58 | #bag | System (Befehl) | open_run_duration | Check what pelts and loot I actually carry before selling | hunter's exchange | 95/76 | 3.1 s |
| 59 | "Bringing in, maybe. What's your price on an F-Rank serpent skin — and what was that low voice back there? Friend of yours?" | Erzähler | open_run_duration | Ask price for the serpent skin and probe about the voice behind the curtain | hunter's exchange | 95/76 | 12.1 s |
| 60 | I fetch out the serpent skin and lay it round the counter for her inspection. "Whole, off the animal — you tell me what it's worth." | Erzähler | open_run_duration | Sell the serpent skin for its true inspected price | hunter's exchange | 95/76 | 10.9 s |
| 61 | I nod. "Twenty's fair — done." | Erzähler | open_run_duration | Accept the 20-copper offer | hunter's exchange | 95/76 | 16.4 s |
| 62 | "That concerns me. Trapper — tell me more about the shiny crust and where exactly your snares sat. I might walk up the ford road and look." | Erzähler | open_run_duration | Get details on the ford mystery | road split at the finger post | 95/76 | 16.6 s |
| 63 | I take his mittened hand. "Then let's walk — you to your south line, me as far as the split." | Erzähler | open_run_duration | Head out with the trapper toward the ford road | Ford on the guild road | 95/76 | 12.5 s |
| 64 | I follow the left-hand road toward the ford, keeping the willow bank on my right, and mind Harl's south line when I reach it. | Erzähler | open_run_duration | Walk to the ford, checking the crust and the south line on the way | North bank above the ford | 95/76 | 14.1 s |
| 65 | I cross the ford stones to the north bank and follow the drag groove up from the waterline, keeping my hands off the glaze and looking for w… | Erzähler | open_run_duration | Investigate the slime trail at Harl's north bank | North bank above the ford | 95/76 | 12.2 s |
| 66 | I pick through the churned patch of snow, looking for whatever it was doing there — tracks, dropped bait, a snare, anything. | Erzähler | open_run_duration | Examine the end of the drag trail | gravel shelf above the river's eddy | 95/76 | 9.9 s |
| 67 | The churned patch gives nothing — I follow the glaze north along the waterline instead, watching where it leads. | Erzähler | open_run_duration | Track the slime further up the north bank | gravel shelf above the river's eddy | 95/76 | 12.9 s |
| 68 | I creep closer along the gravel shelf, quiet and low, and if I get within reach I strike at its head from behind. | Erzähler | open_run_duration | Ambush the basking serpent from behind | gravel shelf above the river's eddy | 95/76 | 13.1 s |
| 69 | I dash the last stretch across the mud and strike at its head before it can rise. | Erzähler | open_run_duration | Close the gap and attack the serpent | Harl's south-bank trap line | 95/76 | 12.6 s |
| 70 | I wait a little at the bank watching the eddy for the serpent to resurface, then head back south along the river toward Harl's trap line. | Erzähler | open_run_duration | Move on after the serpent escaped; honour Ilva's request | Harl's exchange | 95/76 | 12.1 s |
| 71 | I turn south toward the ford and Harl's exchange, meaning to report what I found on the north bank. | Erzähler | open_run_duration | Return to Harl's exchange with the north-bank news | Harl's exchange | 95/76 | 13.8 s |
| 72 | "News, Berta. The north-bank line's fine — nothing's touched it — but whatever slid along the river fouled a spot north of the ford. There's… | Erzähler | open_run_duration | Report the north-bank findings to Berta | Harl's exchange | 95/76 | 13.2 s |
| 73 | #bag | System (Befehl) | open_run_duration | Check what pelts I actually hold before offering them | Harl's exchange | 95/76 | 3.5 s |
| 74 | "Not a snorkel. And I've no pelts to trade after all, Berta — please send Harl that word with Dorn, and point me the road: is this the way b… | Erzähler | open_run_duration | Correct the pelt offer (bag is empty of pelts), leave word with Berta and ask directions o… | Market street by Alderwatch's gate | 95/76 | 10.9 s |
| 75 | I thank Berta and set off across the ford by the stepping stones, then take the lane north where the hedge forks, aiming for the milestone a… | Erzähler | open_run_duration | Travel back toward Alderwatch via the ford and milestone | the Hearthstone | 95/76 | 13.6 s |
| 76 | I walk in through the open west gate and head up the market street toward the inn, mud and all. | Erzähler | open_run_duration | Return to Alderwatch and reach the inn for the evening | the Hearthstone | 95/76 | 20.1 s |
| 77 | I put the copper in the keeper's hand and take the settle by the fire with the dark ale. | Erzähler | open_run_duration | Pay first as asked and settle in at the Hearthstone | the Hearthstone | 95/76 | 10.2 s |
| 78 | I pick the copper up from the floor by my boot and hand it to the keeper again, then take the dark ale and the settle by the fire. | Erzähler | open_run_duration | Pay for the ale properly and settle in at the Hearthstone | the Hearthstone | 95/76 | 21.8 s |
| 79 | I set my own whole copper on the bar for the keeper and take the mug. "That's my coin this time — one copper for the dark ale, as you say." | Erzähler | open_run_duration | Complete the ale purchase with the keeper at the offered price | the Hearthstone | 95/76 | 10.9 s |
| 80 | I lean toward the keeper and keep my voice low. "Green sashes asking after the tanner's quarter end — trouble up there a stranger should ste… | Erzähler | open_run_duration | Ask the keeper quietly about the wardens' business | the Hearthstone | 95/76 | 10.7 s |
| 81 | I finish the ale at my ease and ask the keeper if he has a bed for the night. | Erzähler | open_run_duration | Ask about lodging at the Hearthstone | the Hearthstone | 95/76 | 7.9 s |
| 82 | I ask the keeper, quietly, whether the wardens have been by asking after strangers, and what their name is. | Erzähler | open_run_duration | Probe for info on the wardens | Berta's farmstead | 95/76 | 10.5 s |
| 83 | I finish my ale and head back to Berta's farm counter to ask after Harl's word about the serpent. | Erzähler | open_run_duration | Follow up Berta's promise at her counter | gravel shelf above the river's eddy | 95/76 | 13.6 s |
| 84 | "Another run at it, yes. This time I'll wait it out at the eddy proper instead of striking at the water. Any advice from Harl I should carry… | Erzähler | open_run_duration | Take up Berta's serpent lead again and ask for Harl's advice | gravel shelf above the river's eddy | 95/76 | 17.5 s |
| 85 | I spread the oilcloth over my shoulders and settle downwind on the grass above the bank, watching the eddy for the sun to hold on the water. | Erzähler | open_run_duration | Wait out the eddy as Harl advised | gravel shelf above the river's eddy | 95/76 | 13.3 s |
| 86 | I ease out the knife and strike at the basking serpentling from downwind, quick and low. | Erzähler | open_run_duration | Attack the exposed serpentling with the sun still on it | gravel shelf above the river's eddy | 95/76 | 9.2 s |
| 87 | I creep down along the bank to the wet gravel at the shelf's tip and lunge at the serpentling with the knife. | Engine (Menü/Rückfrage) | open_run_duration | Close to ENGAGED range, then attack the serpentling | gravel shelf above the river's eddy | 95/76 | 6.2 s |
| 88 | Basic Attack: I lunge at the serpentling with the knife. | Erzähler | open_run_duration | Close and strike using Basic Attack | gravel shelf above the river's eddy | 95/76 | 9.8 s |
| 89 | I wade into the shallows to close to ENGAGED with the serpentling and stab it with the knife (Basic Attack). | Erzähler | open_run_duration | Close the distance, then strike | Harl's south-bank trap line | 95/76 | 9.3 s |
| 90 | I wring out my boots and cross over the ford to the south bank to check on Ilva's cousin's trap line. | Erzähler | open_run_duration | Follow Ilva's request to the south bank trap line | Harl's south-bank trap line | 95/76 | 9.9 s |
| 91 | With the trap line untouched, I turn back north along the bank toward the road and the farmstead track before the light goes. | Erzähler | open_run_duration | Return from the trap line before dark | Berta's byre and shop room | 95/76 | 9.6 s |
| 92 | I take the guild road east toward the farmstead, passing the ford on the road. | Erzähler | open_run_duration | Move from trap line to the road ford, then on east toward Harl's farmstead for the evening | Berta's byre and shop room | 95/76 | 12.6 s |
| 93 | I'll wait at your counter while you send word with Dorn — and what's this about another run at the sliding thing in the eddy? | Erzähler | open_run_duration | Have Berta relay word to Harl and hear her offer | Berta's byre and shop room | 95/76 | 16.2 s |
| 94 | I'm willing — tell Harl noon, and I'll check the crust by eye first. And I'll take a bowl of that stew while Dorn loads. | Erzähler | open_run_duration | Accept the eddy job and stay for stew while word goes to Harl | gatepost by the drag-marked gate | 95/76 | 13.2 s |
| 95 | I set down the bowl and move to the gatepost to look at the mark close up — the cut, the shavings, any tracks in the mud around it. | Erzähler | open_run_duration | Examine the fresh-cut sign before Berta and Dorn take over | gatepost by the drag-marked gate | 95/76 | 15.4 s |
| 96 | I step back to the threshold and let Berta question Dorn — I keep my eyes on the road past the gate while they talk, watching for anyone sti… | Erzähler | open_run_duration | Let Dorn answer while watching the road | gatepost by the drag-marked gate | 95/76 | 11.9 s |
| 97 | You started to say something, Berta — what does a circle and a stroke mean to you? | Erzähler | open_run_duration | Press Berta on the mark's meaning before the light goes | Harl's south-bank trap line | 95/76 | 15.5 s |
| 98 | Berta, point me the way to the south bank — I'll walk out with the light while it lasts and tell Harl about the mark myself. | Erzähler | open_run_duration | Go to Harl at the south bank and report the gatepost mark | the pipe ember on the south-bank path | 95/76 | 13.1 s |
| 99 | I follow the willow path toward that pipe ember and call out, "Harl? It's Alaric from Berta's farm — I've word for you." | Erzähler | open_run_duration | Approach the smoker on Harl's trap line and make contact | the pipe ember on the south-bank path | 95/76 | 17.6 s |
| 100 | I hold my hands open and stay on the path. "Word from Berta's farm, meant for Harl's ear — but she said if it was the gatepost mark, tell yo… | Erzähler | open_run_duration | Deliver Berta's message to the hooded camp man | Harl's south-bank trap line | 95/76 | 14.0 s |
| 101 | "I'll walk the line with you," I say, and follow him down the bank path. | Erzähler | open_run_duration | Walk Harl's trap line with the marsh man | Harl's south-bank trap line | 95/76 | 11.9 s |
| 102 | "I'll walk the rest of the line with you," I say, and follow him past the third stake toward the fourth, watching the mud for more of that d… | Erzähler | open_run_duration | Continue the trap-line walk with the marsh man | Berta's byre and shop room | 95/76 | 14.5 s |
| 103 | "That's Harl went into the water, or near enough," I say quietly. "I'm no match for whatever dragged those snares in the dark. If we're doin… | Erzähler | open_run_duration | Propose returning over the ford to raise help instead of probing the water in the dark | Harl's south-bank trap line | 95/76 | 16.2 s |
| 104 | "I'm in," I tell Dorn and Berta. "I'll go out with the light with you — the camp man knows the line and I've seen where Harl went in. But we… | Erzähler | open_run_duration | Volunteer for the search party with light | Harl's south-bank trap line | 95/76 | 18.7 s |
| 105 | "Rope's mine, then," I say, and take the coil. "I'll walk to the fourth stake with the open lantern — you cover me with the hooded light fro… | Erzähler | open_run_duration | Volunteer for the stake approach with rope | Harl's south-bank trap line | 95/76 | 11.1 s |
| 106 | I turn back toward the third snare and call to Dorn: "Stake's whole — Harl went in here. Boots in the mud and a drag line north to the hummo… | Erzähler | open_run_duration | Report findings and call off the water approach | Harl's south-bank trap line | 95/76 | 15.4 s |
| 107 | "I'm for the hummock now, while it's lying quiet," I say, tightening the rope on my shoulder. "We cross the bank line slow and knock at its … |  | open_run_duration | Approach the hummock with the camp man and Dorn before daylight | Harl's south-bank trap line | 95/76 | 5.9 s |
| 108 | I shoulder the rope and start along the bank line toward the hummock, slow and testing each step. "Come on then — you two behind me, lantern… | Erzähler | open_run_duration | Approach the hummock in the dark with Dorn and the camp man | Harl's south-bank trap line | 95/76 | 15.1 s |
| 109 | I freeze at the camp man's signal and listen for the wooden scrape, then whisper: "That's Harl knocking — he's alive in there. I ease forwar… | Erzähler |  | Signal Harl and close in on the hummock | Harl's south-bank trap line | 95/76 | 12.3 s |
| 110 | I strain my ears against the rain, listening for movement out in the reed-bed, then answer the camp man quietly: "Nothing walking that I can… | Erzähler | open_run_duration | Listen to the reed-bed and hold position at the hummock while covering the gap | Harl's south-bank trap line | 95/76 | 15.4 s |
| 111 | I feed the rope through the gap to Harl's reaching hand and call quietly: "Grab on, Harl — we pull you out fast, the flood's rising. Dorn, h… | Erzähler | open_run_duration | Pull Harl out of the root gap with the rope before the flood cuts us off | Harl's south-bank trap line | 95/76 | 11.4 s |
| 112 | I keep hauling, one steady pull at a time, and call to Dorn: "Take his shoulders as he comes — pull him out and clear of the gap fast." | Erzähler | open_run_duration | Pull Harl fully out of the root gap before the water reaches us | Harl's south-bank trap line | 95/76 | 17.2 s |
| 113 | I grab Harl's other arm and help Dorn haul him back along the bank line, away from the rising water. "Walk with us, Harl — it went through t… | Erzähler | open_run_duration | Retreat with Harl to the bank while questioning him about the creature | Berta's farmstead | 95/76 | 14.1 s |
| 114 | I urge the others on: "Enough standing in the flood's path — let's get Harl back to the farmstead fire and hear the rest there. Camp man, yo… | Erzähler | open_run_duration | Get the group moving back toward the farmstead before the flood rises further | Berta's farmstead | 95/76 | 15.6 s |
| 115 | Inside by the fire, I ask Berta: "Look at his feet first — and warm broth if you have it. Harl, one question while you thaw: this drain — wh… | Erzähler | open_run_duration | Get Harl warm and press for the drain's water-side mouth | gatepost by the drag-marked gate | 95/76 | 13.3 s |
| 116 | I tell Berta: "Let me see what Harl says when he's warm and fed — right now I want a look at that gatepost mark again in proper light." I go… | Erzähler | open_run_duration | Re-examine the carved gatepost mark in lamp light | gatepost by the drag-marked gate | 95/76 | 12.3 s |
| 117 | I raise the lantern and examine the carved mark on the gatepost closely, tracing its lines with a finger. | Erzähler | open_run_duration | Examine the gatepost mark by lamp light | Berta's byre and shop room | 95/76 | 16.4 s |
| 118 | I head back inside with the lamp and find the hooded marsh man by the fire. "Dorn says you stood by this gate a while. I've just been readin… | Erzähler | open_run_duration | Question the hooded man about the gatepost mark | Berta's byre and shop room | 95/76 | 17.6 s |
| 119 | "Dorn, with me — let's have a look at that gate," I say, and go to the door with the lamp to check the yard. | Erzähler | open_run_duration | Investigate the knock at the gate | Berta's byre and shop room | 95/76 | 15.7 s |
| 120 | "Dorn, shut it and drop the bar. I'm not chasing a shoulder-print through a dark field at night — I'd rather watch the gate from the lamplig… | Erzähler | open_run_duration | Secure the gate instead of wandering into the dark, and check the smear | Berta's byre and shop room | 95/76 | 19.1 s |
| 121 | "First light, then — I'll walk to the crossroads with you and watch the pony tracks. Until then I'll keep by the fire and the barred gate." | Erzähler | open_run_duration | Wait through the night at Berta's, then go to the crossroads at first light | the crossroads | 95/76 | 18.0 s |
| 122 | I take the stew portion for the road and tell the marsh man: "I'm coming. Lead on to the crossroads — and I'll watch those pony tracks with … | Erzähler | open_run_duration | Set out with the marsh man to the crossroads at first light | the crossroads | 95/76 | 20.8 s |
| 123 | I crouch and study the turned, trodden patch where the pony stood, then ask the marsh man: "The near-fore shoe — anyone you know ride that b… | Erzähler | open_run_duration | Read the pony tracks and press the marsh man about the horse | the crossroads | 95/76 | 15.6 s |
| 124 | I follow the south way alongside him, watching the drying track, and say, "Then let's see where Noll was going before the high road wipes th… | Erzähler | open_run_duration | Track the pony prints south with the marsh man and press him for the third explanation | the crossroads | 95/76 | 20.8 s |
| 125 | I crouch beside the marsh man and look closely at the thread without touching it. "Heavier now, and in a hurry. Which way do you read it — t… | Erzähler | open_run_duration | Examine the thread and press the marsh man on the route | Drain mouth under the alder | 95/76 | 16.6 s |
| 126 | "The trail's drying and the thread says little — let's look at the alder first. Show me the drain's mouth, and I'll wade in for a look at th… | Erzähler | open_run_duration | Check the drain mouth instead of chasing the fading trail | Drain mouth under the alder | 95/76 | 17.5 s |
| 127 | I pull off my boots, wade into the notch under the alder's roots, and look for signs — the scuffed mud, the tunnel mouth, anything hidden in… | Erzähler | open_run_duration | Wade into the drain mouth to examine the notch | Drain mouth under the alder | 95/76 | 20.7 s |
| 128 | I pocket the pipe-clay knuckle, wade back out of the notch, and murmur to the marsh man: "Pipe-smoke's still fresh in the tunnel, and the re… | Erzähler | open_run_duration | Retrieve the pipe-clay clue and exit the notch, flagging the watcher in the reeds | Drain mouth under the alder | 95/76 | 14.0 s |
| 129 | I crouch down into the grass beside the marsh man, out of the skyline. "We sit quiet and let him move first — he knows he's being watched on… | Erzähler | open_run_duration | Choose to hide and let the watcher reveal himself | Drain mouth under the alder | 95/76 | 12.4 s |
| 130 | I hold still in the grass beside the marsh man, keeping my eyes on the stopped reeds, waiting for whoever it is to move first. | Erzähler | open_run_duration | Hold position and let the hidden watcher reveal himself | Drain mouth under the alder | 95/76 | 19.2 s |
| 131 | I rise slowly out of the grass, hands open, and call across the gravel: "Easy — we're not after you. You're hurt. Come up out of the mud." | Erzähler | open_run_duration | Show myself openly and offer help to the crawling man | Drain mouth under the alder | 95/76 | 14.7 s |
| 132 | I keep my hands open and crouch to his level. "This drain man — how many is he, and which way did he take the pony? Tell us that, and maybe … | Erzähler | open_run_duration | Question the crawling man about the drain user and the stolen pony | Drain mouth under the alder | 95/76 | 16.6 s |
| 133 | I edge back beside the marsh man and keep my voice low. "That light wasn't there before — is that him inside, or something he left burning? … | Erzähler | open_run_duration | Confer with the marsh man about the strange drain light and choose next move | Drain mouth under the alder | 95/76 | 19.7 s |
| 134 | I offer the crawling man my shoulder and say, "First we move you out of the mud and behind the bank — then the marsh man and I go south to t… | Erzähler | open_run_duration | Help the injured man out of the mud, then head south to the sawhill ruins with the marsh m… | Sawhill ruins | 95/76 | 20.9 s |
| 135 | I settle the crawling man's flask beside him and say, "Wait here out of the skyline — we'll come back this way with word." Then I turn to th… | Erzähler | open_run_duration | Set out south toward the sawhill ruins with the marsh man, then plan to check Harl's trap … | Sawhill ruins | 95/76 | 19.1 s |
| 136 | I keep low beside the log stack and examine the drag-scar and boot prints: which way did the pony go in, and is there blood in the churn? | Erzähler | open_run_duration | Read the tracks and drag-scar at the log stack before approaching the dark gap | low drip chamber under the Sawhill | 95/76 | 22.6 s |
| 137 | "Plainly, then: yes, we're going under together. I'll take the lead with a light — you watch the rope behind me." | Erzähler | open_run_duration | Agree to descend the sled slope with the marsh man, light first, rope as backup | worked loading chamber with the second sledge | 95/76 | 35.0 s |
| 138 | I take the three lead-sealed casks, then squeeze into the knee-high crawlspace, lantern first, and follow the cold draft toward the worked w… | Erzähler | open_run_duration | Collect the casks and continue into the crawlspace | true road under the chamber | 95/76 | 20.8 s |
| 139 | I study the chiseled square and shorter stroke for any other marks, then look over the half-loaded sledge before following the slope down. | Erzähler | open_run_duration | Inspect the chamber marks and sledge, then continue down the true road under | worked chamber at the corridor's end | 95/76 | 21.3 s |
| 140 | I follow the corridor down the hauler's walkway, lantern high, toward where the boot print and the knocking went. | Erzähler | open_run_duration | Descend the true road under the chamber | worked chamber at the corridor's end | 95/76 | 20.6 s |
| 141 | I hold the lantern low and keep my hands where he can see them. "Neither. Three of your casks are wedged up in the crawl behind me — your pa… | Erzähler | open_run_duration | Talk the cask man down and learn about the pony thief | worked chamber at the corridor's end | 95/76 | 20.7 s |
| 142 | "Noll: tall, marsh-pale like you but heavier, sandy stubble, a red scar across one knuckle, wearing a cracked leather jerkin. Two others at … | Erzähler | open_run_duration | Answer the cask man's question to learn who is who | Sawhill ruins | 95/76 | 25.7 s |
| 143 | "Your pace, then — you know the ground. I'll take the lead with the lantern going south toward the sawhill ruins, and watch for pony tracks … | Erzähler | open_run_duration | Agree to go south together at his pace and start following the gallery | Drain mouth under the alder | 95/76 | 18.4 s |
| 144 | "Midday and light to spare — then I'll at least walk to the drain gap with you and look into its mouth. If it's a crawl too far in daylight,… | Erzähler | open_run_duration | Inspect the drain gap before deciding on a dark-hours job | Drain mouth under the alder | 95/76 | 21.9 s |
| 145 | "Then it's dark-hours. But before we settle in — I'll stand quiet at the mouth a minute and listen. If he's waiting in the dark past the glo… | Erzähler | open_run_duration | Listen at the drain mouth for signs of Noll waiting inside | Drain mouth under the alder | 95/76 | 23.0 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 13 (notiert vor Zug 14): Combat worked only after I declared closing to ENGAGED; earlier bow shots at SHORT were refused both by engine and narration. 5 HP lost, loot and 60 XP gained.
- zu Zug 14 (notiert vor Zug 15): Contract turned in: +3 silver, Level 2, wallet now 6 silver. Clerk points to apothecary on Cooper's Row for the leg wound and hunter's exchange for pelts.
- zu Zug 16 (notiert vor Zug 17): HUD and engine now agree I'm at the apothecary; prices are named (cleaning+binding 1 cp, salve 10 cp) but the engine still lists them as open/conditional, so I accept them explicitly. My earlier 'wolf pelts' line was wrong — I actually hold serpent skins and fangs, per the clerk.
- zu Zug 18 (notiert vor Zug 19): First purchase only recorded the cleaning and binding; the salve was named as a binding offer but never actually bought.
- zu Zug 24 (notiert vor Zug 25): Engine confirmed the fang sale separately (6 Silver 5 Copper on hand) — so the earlier pelt sale seems to have been honoured too. Merchant now offering three knives.
- zu Zug 26 (notiert vor Zug 27): Prices use copper and silver notation inconsistently (140 cp quoted as both 1 Gold 4 Silver and 14 Silver); can't afford the fine knife — engine says not enough coin despite 6 S 5 C plus prior sale.
- zu Zug 27 (notiert vor Zug 28): Purchases failed twice for lack of coin (55 cp on hand); merchant keeps the knives in stock and pays for fangs and hides — hunt to earn, then return.
- zu Zug 29 (notiert vor Zug 30): Engine refused 'watching for sign' as arrival-pending; the trail move itself succeeded — I'm on a low oak ridge with two ways forward.
- zu Zug 31 (notiert vor Zug 32): The crow fled; the glimmer pulses on its own — no creature visible, something inanimate or hidden under the wood.
- zu Zug 34 (notiert vor Zug 35): Engine refused the combined 'watching for sign' clause again — arrival-pending; the move back to the ridge itself succeeded. Stale wolf sign only so far on this trail.
- zu Zug 40 (notiert vor Zug 41): The last engine refusal was contradicted by narration: it said not arrived, then narrated him well along the reach anyway. HUD still shows the earlier spot at 15:57.
- zu Zug 46 (notiert vor Zug 47): Engine result again said NOT ARRIVED at the gate even though I am logged in the lodge book — same narration-vs-System contradiction as before.
- zu Zug 51 (notiert vor Zug 52): Narrator still insisted coin must go in the hand even after the engine already recorded the purchase as complete; the System payment went through fine.
- zu Zug 65 (notiert vor Zug 66): Engine refused the combined wording once as 'arrival pending'; the narration itself placed me on the north bank, HUD agrees.
- zu Zug 66 (notiert vor Zug 67): Search failed on a PER roll; the thaw is erasing sign fast, which the narration used fairly.
- zu Zug 69 (notiert vor Zug 70): Two combat refusals in a row on range: the engine requires declared movement to ENGAGED before attacking; my dash closed the distance narratively but not in the System, and the serpent escaped into the river.
- zu Zug 71 (notiert vor Zug 72): Harl is out on his lines north side, per Berta; the counter is tended by a new merchant, Berta.
- zu Zug 73 (notiert vor Zug 74): My #bag shows no wolf pelts at all — the earlier intent to sell pelts was unfounded; coin stands at 8s1c.
- zu Zug 77 (notiert vor Zug 78): The engine asked which payment — the coin-drop was narrated as a fumble, so I'm retrying the handover; if it needs #pay with an id I still don't have one.
- zu Zug 78 (notiert vor Zug 79): My dropped copper is lost in the straw; the one on the floor is a trimmed foreign coin I apparently picked up. Engine still wants a #pay card but no id was shown — if this plain purchase fails again I'll check #help.
- zu Zug 82 (notiert vor Zug 83): Ledger confirms bed bought (-2 copper). Wardens named: Ossory, Brack, Hale; their business is the tanner's row, not me.
- zu Zug 84 (notiert vor Zug 85): Berta's three tips received: sun, downwind approach, don't trust the mud. Print is stale; nothing visible yet.
- zu Zug 89 (notiert vor Zug 90): Ambush crit killed the serpentling in one hit; 120 XP brings me to 195/200. Carried the requested lead from Ilva.
- zu Zug 91 (notiert vor Zug 92): Engine had refused the previous turn because the road ford wasn't reached first; now on the guild road at the ford.
- zu Zug 94 (notiert vor Zug 95): The mark was cut this evening while I was inside — someone stood at the gate within the hour. Berta confirmed it is not hers.
- zu Zug 99 (notiert vor Zug 100): The hooded man with the pony — the same one from the crossroads who asked after Harl — is on Harl's trap line at dusk, matching Dorn's suspicion about the gatepost mark.
- zu Zug 107 (notiert vor Zug 108): System failed to book the previous approach attempt; rephrasing more simply.
- zu Zug 108 (notiert vor Zug 109): Planner refused the previous hummock approach; this rephrased move was booked and we are now thirty paces from the hummock with a possible distress signal.
- zu Zug 109 (notiert vor Zug 110): Harl answered with a third knock; the camp man warns the creature may be inside or circling behind us.
- zu Zug 117 (notiert vor Zug 118): Narration put Harl present at the gate though the HUD says Berta is inside with him; HUD instead lists Harl among the present — noted.
- zu Zug 118 (notiert vor Zug 119): HUD location now says 'Berta's byre and shop room' — it read the same way last turn despite the yard visit; treating it as the same place.
- zu Zug 119 (notiert vor Zug 120): NOT ARRIVED again: the engine treats the gate as a separate location not reached, while narration has Alaric already standing at it. HUD location still says 'Berta's byre and shop room' even during the yard scene.
- zu Zug 121 (notiert vor Zug 122): Narration had Alaric keeping the night watch despite the player message only promising it; HUD still reports Berta's byre as location, so waiting for the engine to confirm the walk.
- zu Zug 122 (notiert vor Zug 123): HUD confirms arrival at the crossroads this time. Lead about the drain's mouth is from Harl, though I left him at Berta's — noted.
- zu Zug 127 (notiert vor Zug 128): Wade-in eventually confirmed by narration despite repeated 'arrival pending' refusals. Flood is on the clock; a south-side rustle suggests a hidden person matching the fresh pipe-smoke.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t13 | 13 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t81 | 89 | 1 | – | nein | 1 | gewonnen, 120 XP |

## Quests

- **Cull one serpent at public roadside verge outside Alderwatch** — active (Zug 8) → completed (Zug 14)
  - Aufgabe: Kill 1 serpent at public roadside verge outside Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 serpent killed at public roadside verge outside Alderwatch.

## Auffälligkeiten

- Zug 3, Nachricht 6 (extraction_repaired): the extractor's first answer needed a repair
- Zug 17, Nachricht 33 (planner_repaired): the planner's first answer needed a repair
- Zug 18, Nachricht 35 (planner_repaired): the planner's first answer needed a repair
- Zug 22, Nachricht 43 (planner_failed): the planner failed: sell seq 1: the price words "Sixteen" carry no single amount in his message (currency_missing); quote exactly his one price, or set price_evidence to null
- Zug 22, Nachricht 43 (planner_repaired): the planner's first answer needed a repair
- Zug 23, Nachricht 45 (planner_repaired): the planner's first answer needed a repair
- Zug 24, Nachricht 47 (planner_repaired): the planner's first answer needed a repair
- Zug 25, Nachricht 49 (planner_repaired): the planner's first answer needed a repair
- Zug 26, Nachricht 51 (planner_repaired): the planner's first answer needed a repair
- Zug 28, Nachricht 56 (extraction_repaired): the extractor's first answer needed a repair
- Zug 32, Nachricht 63 (planner_repaired): the planner's first answer needed a repair
- Zug 32, Nachricht 64 (extraction_repaired): the extractor's first answer needed a repair
- Zug 33, Nachricht 65 (planner_repaired): the planner's first answer needed a repair
- Zug 41, Nachricht 82 (extraction_repaired): the extractor's first answer needed a repair
- Zug 49, Nachricht 97 (planner_repaired): the planner's first answer needed a repair
- Zug 56, Nachricht 111 (planner_repaired): the planner's first answer needed a repair
- Zug 68, Nachricht 135 (planner_repaired): the planner's first answer needed a repair
- Zug 71, Nachricht 142 (extraction_repaired): the extractor's first answer needed a repair
- Zug 87, Nachricht 173 (planner_repaired): the planner's first answer needed a repair
- Zug 95, Nachricht 190 (extraction_repaired): the extractor's first answer needed a repair
- Zug 107, Nachricht 213 (planner_failed): the planner failed: report is not valid JSON
- Zug 107, Nachricht 213 (planner_repaired): the planner's first answer needed a repair
- Zug 108, Nachricht 216 (extraction_repaired): the extractor's first answer needed a repair
- Zug 122, Nachricht 244 (extraction_repaired): the extractor's first answer needed a repair
- Zug 124, Nachricht 248 (extraction_repaired): the extractor's first answer needed a repair
- Zug 126, Nachricht 252 (extraction_repaired): the extractor's first answer needed a repair
- Zug 127, Nachricht 254 (extraction_repaired): the extractor's first answer needed a repair
- Zug 137, Nachricht 274 (extraction_repaired): the extractor's first answer needed a repair
- Zug 139, Nachricht 278 (extraction_repaired): the extractor's first answer needed a repair
- Spieler: 38× keine gültige JSON-Entscheidung (Züge 9, 10, 12, 13, 19, 26, 28, 29, 31, 34, 39, 43, 44, 47, 48, 50, 65, 68, 76, 80, 81, 86, 87, 93, 97, 98, 99, 107, 114, 121, 125, 134, 136, 137, 138, 139, 140, 144)
- Server: Generation failed AbortError: The operation was aborted.
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 3, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: arrival_evidence 8, anchor_first_contact 5, guild_canon 2, standpoint_evidence 3, world_rule 14, offer 7, pc_inventory 2, engine_booked 2, regard_evidence 8, engine_owned_fact 2, thread_change 24, schema 8, no_go 3, scene_context 10, ambient 2, anchor_value 1, party_decision 2, plan_evidence 4, knowledge_source 7, passage 1, travel_time 1, thread_source 3, anchor_absent 2, regard_holder 1, time_authority 2, anchor_scope 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 38/146 Erstantworten ungültig (26.0 %); 38 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 154 | 14 | 1.0 s | 2.2 s | 14452 | 12736 | 116 | 45 | stop 154 | 0 |
| narrator | 135 | 0 | 3.2 s | 5.1 s | 12723 | 8960 | 501 | 64 | stop 135 | 0 |
| extract | 148 | 13 | 3.3 s | 7.5 s | 16231 | 13568 | 637 | 292 | stop 147 | 0 |
| board | 1 | 0 | 6.1 s | 6.1 s | 3512 | 3328 | 1936 | 479 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 43:02 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 12.5 s) | 0:26 min |
| 145 Züge, Spiel (Senden bis HUD nach der Extraktion) | 32:01 min — Median 12.9 s, p90 20.6 s, max 35.0 s |
| 145 Züge, Spieler-Entscheidung | 2:41 min — Median 1.0 s, 38 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 3:31 min / 0:06 min / 9:10 min / 9:51 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 14.4 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 9:34 min, 80 Züge ≈ 19:09 min (ohne Einrichtung) |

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
