# Avereth Live-Test 20261205-001530Z-travel_abc2

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** rogue (rogue.razor_cut, rogue.evasive_step) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** travel_abc2 („A / C-offen / C-modified — natural long play: getting around, places, people, dungeons“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8791, Temperatur 0.8), Stil: curious adventurer: likes to see new streets, buildings, roads and wild places, talks to the people he meets, takes up small jobs and leads that promise something interesting, goes back to places and people that were useful or friendly, keeps actions short and concrete
- **Züge:** 160 · **Dauer:** 53:12 min · **LLM-Aufrufe der Engine/des Erzählers:** 463
- **Beobachtete Abdeckung:** 41 unterschiedliche gebuchte Reiseziele · 1 Kämpfe · 1 Verkäufe (5 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 20
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.285 |
| Git | 53b5b8c5cc38 (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8124, Start 16.0 s |
| Browser | chrome 158.0.8127.36 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8791/r/K-s288/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8791/r/K-s288/api/v1/models: 438 Modell(e) (qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview:free, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, mistralai/devstral-2512, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, mistralai/mistral-saba, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, mistralai/mistral-large-2407, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, anthracite-org/magnum-v4-72b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, mistralai/mixtral-8x22b-instruct, mistralai/mistral-large, openai/gpt-3.5-turbo-0613, openai/gpt-3.5-turbo-16k, mancer/weaver, undi95/remm-slerp-l2-13b, gryphe/mythomax-l2-13b, openai/gpt-4, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 16 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.14 aus diesem Build (Profil verknüpft „Avereth World Lore v0.14“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261205-001530Z-travel_abc2“, Seed 288 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| open_run_duration | ja | ✔ | 160 | 320 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select Rogue in the creation menu | public roadside verge outside Alderwatch | 80/60 | 2.8 s |
| 2 | I choose Razor Cut and Evasive Step. | Engine (Menü/Rückfrage) | creation_complete | Complete character creation | public roadside verge outside Alderwatch | 80/60 | 2.7 s |
| 3 | I shoulder my small pouch and walk the road into Alderwatch, looking for the town gate. | Erzähler | creation_complete | Finish creation and enter town | Alderwatch town gate | 80/60 | 11.7 s |
| 4 | I pass through the gate into Alderwatch and head into the main street, looking around for the market or an inn. | Erzähler | open_run_duration | Enter town and explore | Main Street of Alderwatch | 80/60 | 7.5 s |
| 5 | I walk into the market stalls and browse what's on offer. | Erzähler | open_run_duration | Explore the market | Market stalls of Alderwatch | 80/60 | 9.6 s |
| 6 | I walk over to the hunter's stall and ask what he wants for the badger pelt and the boar tusks. | Erzähler | open_run_duration | Browse goods and talk to a vendor | hunter's stall | 80/60 | 10.9 s |
| 7 | "Three silver for the badger pelt and the tusks together — that's my offer," I say to the hunter. | Erzähler | open_run_duration | Haggle for a bundle deal on pelt and tusks | hunter's stall | 80/60 | 9.6 s |
| 8 | I take the tied bundle from the counter and ask the hunter to confirm the three silver went through properly — the tally I see says the sale… | Erzähler | open_run_duration | Resolve the contradictory purchase result and collect the goods | hunter's stall | 80/60 | 9.5 s |
| 9 | #audit | System (Befehl) | open_run_duration | Check the contradictory coin and purchase record before paying again | hunter's stall | 80/60 | 2.7 s |
| 10 | Since the System shows the purchase already completed and the goods mine, I pick up the bundle, thank the hunter, and head on down the marke… | Erzähler | open_run_duration | Accept the recorded purchase and continue exploring | Market stalls of Alderwatch | 80/60 | 10.4 s |
| 11 | I walk into the inn with the painted boar's head and ask what the day's rate is for a room. | Erzähler | open_run_duration | Get lodging lined up and check the inn | Inn with the painted boar's head | 80/60 | 11.6 s |
| 12 | #status | System (Befehl) | open_run_duration | Check coin before paying for lodging | Inn with the painted boar's head | 80/60 | 2.7 s |
| 13 | "The corner room with the window, plus supper and bread — what's the total?" I ask the innkeeper. | Erzähler | open_run_duration | Get the binding total for the corner room with supper | Inn with the painted boar's head | 80/60 | 8.6 s |
| 14 | I count out eight copper and pay the innkeeper for the corner room with supper. | Erzähler | open_run_duration | Secure lodging and supper for the confirmed total of eight copper | Inn with the painted boar's head | 80/60 | 16.4 s |
| 15 | "I'll take it — eight copper for the corner room with supper," I say, and set the eight coppers on the bar. | Erzähler | open_run_duration | Accept the innkeeper's binding offer of eight copper and pay | Inn with the painted boar's head | 80/60 | 8.9 s |
| 16 | I pick up the key, thank him, and ask, "Anything worth seeing or doing around Alderwatch — ruins, caves, work going begging?" | Erzähler | open_run_duration | Lodging secured; gather a lead from the innkeeper | Inn with the painted boar's head | 80/60 | 12.9 s |
| 17 | "I've got two wolf pelts to sell," I say, laying them on the bar. "What will you give me for them?" | Engine (Menü/Rückfrage) | open_run_duration | Sell surplus loot to the innkeeper | Inn with the painted boar's head | 80/60 | 5.5 s |
| 18 | "My mistake — just the one badger pelt," I say, laying it on the bar. "What will you give me for it?" | Erzähler | open_run_duration | Sell the badger pelt to the innkeeper | Inn with the painted boar's head | 80/60 | 13.7 s |
| 19 | "Five copper suits me," I say. "The pelt is yours." | Erzähler | open_run_duration | Accept the innkeeper's offer of five copper for the badger pelt | Inn with the painted boar's head | 80/60 | 8.3 s |
| 20 | "Thanks," I say, and head out of the inn toward the market square to find the Guild hall. | Erzähler | open_run_duration | Visit the Guild hall for a contract | Adventurers' Guild hall, Alderwatch | 80/60 | 11.9 s |
| 21 | "Registering," I say, and put two silver on the counter. | Erzähler | open_run_duration | Register with the Guild | Adventurers' Guild hall, Alderwatch | 80/60 | 13.7 s |
| 22 | "I'll take a look at the board," I say, and walk over to read the contract slips on it. | Erzähler | open_run_duration | Browse the Guild contract board | Adventurers' Guild hall, Alderwatch | 80/60 | 19.1 s |
| 23 | "That serpent slip sounds right for me," I say to the traveler, then take the Hollows contract slip and tell the scribe I'm accepting it. | Erzähler | open_run_duration | Take the level-1 serpent contract at the Guild | Adventurers' Guild hall, Alderwatch | 80/60 | 11.5 s |
| 24 | "I'm off," I say, and leave the Guild hall, heading out through the east gate toward the Hollows. | Erzähler | open_run_duration | Travel to the Hollows for the serpent contract | the Hollows | 80/60 | 18.8 s |
| 25 | I walk along the livestock path at the reed margin, watching the water and reed-beds for any sign of the serpent. | Erzähler | open_run_duration | Search the reed margins for the serpent | the Hollows | 80/60 | 12.1 s |
| 26 | I move quietly along the tussock spine toward the channel, daggers out, trying to get a clear look at the thing before it spots me. | Erzähler | open_run_duration | Stealthily approach the serpent's position for a first strike | the peat hummock above the channel | 80/60 | 10.3 s |
| 27 | I wait for it to stay settled, then lunge down from the hummock and strike at its head with my daggers for a first-strike ambush. | Erzähler | open_run_duration | Ambush the serpent for the contract kill | the peat hummock above the channel | 80/60 | 11.4 s |
| 28 | I drive the lunge home — both daggers at its head from above. | Engine (Menü/Rückfrage) | open_run_duration | Complete the ambush strike on the serpent | the peat hummock above the channel | 80/60 | 4.3 s |
| 29 | I drive the lunge home — both daggers at its head from above. (Razor Cut) | Engine (Menü/Rückfrage) | open_run_duration | Resolve the ambush strike using the Razor Cut skill | the peat hummock above the channel | 80/60 | 3.8 s |
| 30 | I move along the margin toward the channel east, where the reeds are being pushed aside, and approach the reed-bed with my daggers out. | Erzähler | open_run_duration | Reach the serpent in the reed-bed and trigger the encounter | the broad tall reed-bed at the deep channel | 80/60 | 8.8 s |
| 31 | I attack the serpent hiding submerged in the channel shallows with Razor Cut. | Engine (Menü/Rückfrage) | open_run_duration | Trigger the combat with the submerged serpent as target | the broad tall reed-bed at the deep channel | 80/60 | 6.8 s |
| 32 | I wade a step into the shallows and strike the water where the wave subsided, trying to provoke the thing into showing itself. | Erzähler | open_run_duration | Provoke the hidden serpent into a targetable encounter | the broad tall reed-bed at the deep channel | 75/60 | 13.8 s |
| 33 | I use Razor Cut on the serpent now that it's engaged. | Erzähler | open_run_duration | Strike the serpent with Razor Cut | the broad tall reed-bed at the deep channel | 75/60 | 8.2 s |
| 34 | I wipe off my daggers and head back west along the cart track toward Valedorn's gate, taking the serpent skin and fangs with me to turn in t… | Erzähler | open_run_duration | Return to town and turn in the serpent contract | Alderwatch town gate | 75/60 | 15.1 s |
| 35 | "Walk beside me, then — half the Copper at the gate." I take her along through the open gate and head for the Guild hall to report the serpe… | Erzähler | open_run_duration | Accept the escort promise and return to the Guild to turn in the serpent contract | Adventurers' Guild hall, Alderwatch | 75/60 | 16.8 s |
| 36 | "Nothing else for the desk." I step over to the contract board and read what the Guild has posted. | Erzähler | open_run_duration | Look for a new contract | Adventurers' Guild hall, Alderwatch | 75/60 | 8.8 s |
| 37 | I accept the Survey Chain of the Verge contract from the board at the desk. | Erzähler | open_run_duration | Accept the chain-recovery contract | Adventurers' Guild hall, Alderwatch | 75/60 | 8.2 s |
| 38 | I head out through the west gate and search the roadside verge near the shrine road for the marked spot with the brass chain. | Erzähler | open_run_duration | Search the verge for the survey chain | public roadside verge outside Alderwatch | 75/60 | 10.8 s |
| 39 | I search the soft ground and grass near the offering bowl for the brass chain. | Erzähler | open_run_duration | Search the verge by the shrine for the lost chain | public roadside verge outside Alderwatch | 75/60 | 8.9 s |
| 40 | I walk on along the verge past the shrine, searching the grass along the red-marked posts toward the rise. | Erzähler | open_run_duration | Continue the search along the marked verge | the rise with oak and beech at the road fork | 75/60 | 8.9 s |
| 41 | I follow the dragged mark in the dirt from the last post down the branch toward the alders and the water. | Erzähler | open_run_duration | Track the drag mark toward the water | reed margin at the water below the alders | 75/60 | 14.3 s |
| 42 | I go east along the reed margin where the reeds were pushed down, and search there for the chain. | Erzähler | open_run_duration | Follow the lead east along the water | the broad tall reed-bed at the deep channel | 75/60 | 9.3 s |
| 43 | I search the crushed reed bed and the slide of mud for the brass chain. | Erzähler | open_run_duration | Search the deep-channel bed for the chain | the broad tall reed-bed at the deep channel | 75/60 | 8.3 s |
| 44 | I give the wallow up as a lost cause and start walking back west along the margin toward the road and Alderwatch before the light fails. | Erzähler | open_run_duration | Abandon the chain search and head back to town | Main Street of Alderwatch | 75/60 | 12.6 s |
| 45 | I go into the inn and ask for supper and a bed for the night. | Erzähler | open_run_duration | Evening recovery at the inn | Inn with the painted boar's head | 75/60 | 15.1 s |
| 46 | I take the bowl and bread and eat here at the bar. | Erzähler | open_run_duration | Evening recovery at the inn — supper already paid | Inn with the painted boar's head | 75/60 | 13.3 s |
| 47 | I ask the innkeeper, "You hear that crier? Wolves at Bramblefell — is the Guild hiring hunters for it?" | Erzähler | open_run_duration | Follow up on the wolf-work lead | Inn with the painted boar's head | 75/60 | 8.2 s |
| 48 | I take the key off the bar, thank the innkeeper, and go up to the corner room to sleep until morning. | Erzähler | open_run_duration | Overnight recovery before chasing the Guild wolf-work lead | the corner room | 85/60 | 11.8 s |
| 49 | I come downstairs, hand back the key at the bar, and walk down Main Street to the Guild hall to read the board. | Erzähler | open_run_duration | Check the Guild board for wolf work at Bramblefell | Inn with the painted boar's head | 85/60 | 24.6 s |
| 50 | I hand the room key to the innkeeper at the bar. | Erzähler | open_run_duration | Complete the key handover, then head to the Guild hall | Inn with the painted boar's head | 85/60 | 12.6 s |
| 51 | I walk down Main Street to the Guild hall and read the board. | Erzähler | open_run_duration | Reach the Guild hall and check for wolf work | Adventurers' Guild hall, Alderwatch | 85/60 | 26.3 s |
| 52 | I take the Salt Cross keepsake slip and tell the scribe, "This one — I'll take it." | Erzähler | open_run_duration | Accept a level-appropriate contract | Adventurers' Guild hall, Alderwatch | 85/60 | 8.9 s |
| 53 | I pocket the stamped slip and head out the bottom of the street, left at the fountain, to the Salt Cross in the east quarter. | Erzähler | open_run_duration | Travel to the Salt Cross to start the contract | the Salt Cross | 85/60 | 13.9 s |
| 54 | I search the churned mud at the foot of the Salt Cross for the lead tally-seal. | Erzähler | open_run_duration | Search the Salt Cross for the seal (contract objective) | the Salt Cross | 85/60 | 9.6 s |
| 55 | I pick up the lead tally-seal and pocket it, then ask the girl at the fountain if she's seen anyone else poking around the Cross this mornin… | Erzähler | open_run_duration | Secure the seal and chat with the girl | the Salt Cross | 85/60 | 21.0 s |
| 56 | I head back to the Guild hall and hand the scribe the tally-seal slip with the seal for turn-in. | Erzähler | open_run_duration | Turn in the Salt Cross Keepsake contract | Adventurers' Guild hall, Alderwatch | 85/60 | 16.7 s |
| 57 | #assign PER 2 WIL 2 INT 1 | System (Befehl) | open_run_duration | Spend the 5 level-up stat points on a rogue's key stats | Adventurers' Guild hall, Alderwatch | 85/60 | 3.2 s |
| 58 | #status | System (Befehl) | open_run_duration | Check why the stat points did not spend | Adventurers' Guild hall, Alderwatch | 85/60 | 3.5 s |
| 59 | #assign VIT 2 STR 2 AGI 1 | System (Befehl) | open_run_duration | Spend the 5 level-up stat points on rogue stats | Adventurers' Guild hall, Alderwatch | 85/60 | 3.4 s |
| 60 | I ask the scribe about the Survey Chain contract: has the brass measuring chain been found or turned in on the board? | Erzähler | open_run_duration | Check the Survey Chain contract status with the scribe | Adventurers' Guild hall, Alderwatch | 85/60 | 10.8 s |
| 61 | I still have the paper — I keep it and head out of the Guild hall toward the roadside shrine on the verge to search for the chain myself. | Erzähler | open_run_duration | Continue the Survey Chain quest by searching the shrine | public roadside verge outside Alderwatch | 85/63 | 14.7 s |
| 62 | I follow the unshod horse prints up the verge toward the road, keeping an eye out for the horses or the man who dismounted. | Erzähler | open_run_duration | Track the recent horse prints away from the shrine | mown meadow beyond the open field gate | 85/65 | 26.4 s |
| 63 | I keep low in the ditch and move downwind toward the gate, trying to get a closer look at the coil on the packhorse without being seen by th… | Erzähler | open_run_duration | Stealthily approach the packhorse to identify the brass coil | mown meadow beyond the open field gate | 85/65 | 21.5 s |
| 64 | I try to take the coil of brass chain from under the tarp without being seen, ready to slip back into the ditch if anything stirs. | Erzähler | open_run_duration | Steal back the Survey Chain quietly | mown meadow beyond the open field gate | 85/65 | 22.0 s |
| 65 | I back away through the hedge shadow and slip down into the ditch, hugging the chain quiet, and make off along it toward the road before any… | Erzähler | open_run_duration | Escape unseen with the recovered chain | public roadside verge outside Alderwatch | 85/66 | 14.1 s |
| 66 | I head back along the road toward Alderwatch with the chain under my cloak, and turn in the Survey Chain contract at the Guild hall. | Erzähler |  | Deliver the recovered chain to the Guild hall and complete the quest | Adventurers' Guild hall, Alderwatch | 85/67 | 16.4 s |
| 67 | #quests | System (Befehl) | open_run_duration | Check why the turn-in was refused | Adventurers' Guild hall, Alderwatch | 85/67 | 3.5 s |
| 68 | #audit | System (Befehl) | open_run_duration | Find out why the engine refuses the Survey Chain turn-in while the scribe pays | Adventurers' Guild hall, Alderwatch | 85/67 | 3.5 s |
| 69 | #bag | System (Befehl) | open_run_duration | Check whether the chain is actually recorded in my inventory | Adventurers' Guild hall, Alderwatch | 85/67 | 3.5 s |
| 70 | I take the coil of links from my bag and show it to the scribe, asking: is this not the brass measuring chain from the verge? | Erzähler | open_run_duration | Get the quest goal recognised so the turn-in can complete | Adventurers' Guild hall, Alderwatch | 85/67 | 13.8 s |
| 71 | Since this is only an older chain, I keep it and take the scribe up on nothing else — I head out of the Guild hall toward the gate, where th… | Erzähler | open_run_duration | Follow up on the woman's escort offer at the gate | Alderwatch town gate | 85/68 | 16.0 s |
| 72 | I tell the warden I'm bound out along the south verge again, and ask if he's seen the woman who was asking for an escort this morning — did … | Erzähler | open_run_duration | Check whether the escorted woman passed the gate | Alderwatch town gate | 85/68 | 9.4 s |
| 73 | I tell the warden that's odd — she'd hired me to walk her to the gate, not out of it. If she went south an hour back, I shoulder my gear and… | Erzähler | open_run_duration | Note the lead contradiction and follow the woman south | mown meadow beyond the open field gate | 85/72 | 23.1 s |
| 74 | I follow the road at a quickened pace until I'm close enough, then call out to the grey-cloaked woman ahead: 'Hey there — waiting for you at… | Erzähler | open_run_duration | Catch up to the woman and question her route | mown meadow beyond the open field gate | 85/72 | 14.1 s |
| 75 | "Nobody worth troubling — my mistake." I point back at the thornbush with the fresh white rag. "Since you've come down from Oak hamlet this … | Erzähler | open_run_duration | Question the travellers about the white rag marker | mown meadow beyond the open field gate | 85/72 | 10.1 s |
| 76 | I walk back to the thornbush with the white rag and pace out south along the wall, looking for the next count mark — another rag or a stake. | Erzähler | open_run_duration | Search the verge at the count marker for the surveyors' chain | white-ragged ash stake by the mended drystone wall | 85/72 | 21.4 s |
| 77 | I take the broken brass link and follow the drag line down the slope toward the fallen oak. | Erzähler | open_run_duration | Recover the survey chain along the drag line | fallen oak down the slope | 85/73 | 18.0 s |
| 78 | I peer into the dark between the root tangle, looking for whatever the chain was dragged into. | Erzähler | open_run_duration | Search the root-plate cave for the chain | fallen oak down the slope | 85/73 | 22.1 s |
| 79 | I step back out of the root tangle and study the smooth end of the drag line just inside the shade, looking for any clue to what took the ch… | Erzähler | open_run_duration | Investigate the vanishing drag line | fallen oak down the slope | 85/73 | 17.0 s |
| 80 | I follow the double boot prints down the slope toward the stream in the hollow. | Erzähler | open_run_duration | Track the chain carriers to the stream | the stream in the hollow below the fallen oak | 85/74 | 16.6 s |
| 81 | I wade across the stream and follow the trail through the gap in the thorn hedge toward the farm buildings. | Erzähler | open_run_duration | Follow the drag trail to the farm | farmyard of the farm buildings | 85/76 | 26.5 s |
| 82 | I walk into the farmyard and follow the chain trail's end in the dust toward the barn where the hammer is ringing. | Erzähler | open_run_duration | Follow the trail into the yard and approach the worker at the barn | farmyard of the farm buildings | 85/76 | 15.4 s |
| 83 | I step out of the shade and greet them. "Good afternoon — that coil of brass on your bale looks like the survey chain I've been hired to rec… | Erzähler | open_run_duration | Confront the two carriers about the chain | farmyard of the farm buildings | 85/76 | 22.4 s |
| 84 | "Alaric, working a Guild slip for the chain's recovery. So tell me straight — what happened between the hollow and your barn?" | Erzähler | open_run_duration | Get the farmer's account of the chain's journey | farmyard of the farm buildings | 85/76 | 21.9 s |
| 85 | "Then Merrowfield it is. Vesna — is your crew there, or just the bitten man? And does the Guild house know the fifty chain is yours to take … | Erzähler | open_run_duration | Get details on the Merrowfield end before travelling | farmyard of the farm buildings | 85/76 | 26.8 s |
| 86 | I set off north along the town road toward Merrowfield. | Erzähler | open_run_duration | Travel to Merrowfield Guild house | Merrowfield | 85/76 | 13.3 s |
| 87 | I walk into the Guild house yard and speak to the young man with the kit-bag. "Berrin? I'm looking for Corvan and a hundred-link brass chain… | Erzähler | open_run_duration | Find Corvan and the chain at the Merrowfield Guild house | Guild house yard | 85/76 | 13.2 s |
| 88 | I follow Berrin's thumb to the housekeeper's desk and ask her where Corvan's boots and belt were left, and whether I might see him for a wor… | Erzähler | open_run_duration | Locate the chain via the housekeeper, then Corvan | Guild house yard | 85/76 | 18.6 s |
| 89 | I give her my name for the ledger — "Alaric" — and take a seat on the hall bench to wait until the healer is done with Corvan. | Erzähler | open_run_duration | Sign in and wait for a word with Corvan | Guild house yard | 85/76 | 20.9 s |
| 90 | I sit down by Corvan and say, "So where did you last have it? Start from the hollow." | Erzähler | open_run_duration | Get Corvan's account of the chain | Guild house yard | 85/76 | 18.2 s |
| 91 | I get up from the bench and go in through the kitchen to the end room, and speak to Corvan: "Vesna sent me for the chain. Berrin says it rea… | Erzähler | open_run_duration | Reach Corvan in the end room and question him about the chain | the end room off the kitchen | 85/76 | 21.4 s |
| 92 | I tell the healer, "A morning's folding suits me — I'll be here at first light to help you search the rack and wash-house floor." Then I ask… | Erzähler |  | Accept the healer's morning search offer and find lodging | Guild house yard | 85/76 | 17.8 s |
| 93 | I walk to the inn with the painted fish on the common and knock loudly for Marda. "I'd like a proper bed for the night — I'll pay the three … | Erzähler | open_run_duration | Get lodging at the Merrow inn and sleep until morning | the Merrow inn | 85/76 | 14.3 s |
| 94 | At the desk I put three coppers in the tin box and say, "One proper bed for tonight — three coppers, as you said, and I'll take the bread an… | Erzähler | open_run_duration | Book the corner room and supper with Marda | the Merrow inn | 85/76 | 19.1 s |
| 95 | "Four coppers for the bed and the supper," I say, and put all four coppers in the tin box together. | Erzähler | open_run_duration | Accept Marda's binding offer and pay for bed and supper | the Merrow inn | 85/76 | 14.7 s |
| 96 | "Four coppers the lot for the bed and the supper," I say, and drop all four coppers into the tin box. | Erzähler | open_run_duration | Complete Marda's binding offer and get the key | the Merrow inn | 85/76 | 13.3 s |
| 97 | I sit by the fire and wait for Marda to return and open the box, then pay the four coppers for the bed and supper. | Erzähler | open_run_duration | Complete the lodging payment when the box opens | the Merrow inn | 85/76 | 17.0 s |
| 98 | "Paid in full, Marda — the house has its four coppers," I say, and if she agrees the tally is settled, I take the key and my bread and dripp… | Erzähler | open_run_duration | Settle lodging as booked, eat supper, sleep until morning | the end room off the kitchen | 100/76 | 22.7 s |
| 99 | I go down with the key and find the healer — she said she'd search her drying rack by the stove and the wash-house floor in daylight, and I'… | Erzähler | open_run_duration | Take up the healer's morning offer to search for the chain | the end room off the kitchen | 100/76 | 24.6 s |
| 100 | I coil up the brass chain, thank the healer, and set out for Merrowfield's Guild house to return it and settle the quest. | Erzähler | open_run_duration | Deliver the recovered chain to the Guild house | Guild house yard | 100/76 | 18.7 s |
| 101 | "It says RECOVER — chain found whole," I say. "Here it is: a hundred links, one kinked end, found in the healer's drying rack. Log it howeve… | Erzähler | open_run_duration | Turn in the survey chain quest at the Guild house | Guild house yard | 100/76 | 20.2 s |
| 102 | I take the slip back and ask the housekeeper how the chain gets to Crownheart if she's keeping it in the drawer — do I carry it myself, or d… | Erzähler | open_run_duration | Arrange the turn-in route to the Crownheart hall before travelling | Guild house yard | 100/76 | 15.8 s |
| 103 | I set out from Merrowfield on the road to Crownheart with the slip in hand. | Erzähler | open_run_duration | Travel to the Crownheart Guild hall to turn in the quest | Adventurers' Guild hall, Crownheart | 100/76 | 18.3 s |
| 104 | I approach the desk steward with the slip in hand and say: "The Survey Chain of the Verge — RECOVER, chain found whole. A hundred links, one… | Erzähler | open_run_duration | Turn in the chain quest at the Crownheart hall | Adventurers' Guild hall, Crownheart | 100/76 | 13.4 s |
| 105 | "Then consider this my word to the house," I say. "Send word to Merrowfield that Crownheart wants the brass up under seal — and meanwhile, i… | Erzähler | open_run_duration | Set the chain delivery in motion and ask about lodging | Adventurers' Guild hall, Crownheart | 100/76 | 17.0 s |
| 106 | "Alaric. Give my name to the log — and when the brass comes, it closes under my name," I say. | Erzähler | open_run_duration | Confirm the hall instruction under my name | Adventurers' Guild hall, Crownheart | 100/76 | 19.5 s |
| 107 | I leave the hall and walk two streets down to the Cooper's Rest, tell the woman at the door I came from the hall, and ask for a pallet and s… | Erzähler | open_run_duration | Lodge at the Cooper's Rest while the chain is carried up | Cooper's Rest | 100/76 | 17.5 s |
| 108 | "Two copper for the pallet and the pot, then," I say, and set the coins down. | Erzähler | open_run_duration | Pay for lodging and supper at the Cooper's Rest | Cooper's Rest | 100/76 | 20.5 s |
| 109 | I take my supper at the bench by the wall, then go through the back door and sleep on the pallet until morning. | Erzähler | open_run_duration | Eat supper and sleep at the Cooper's Rest | Cooper's Rest | 100/76 | 17.6 s |
| 110 | I thank the innkeeper for the bed, step out into the morning street, and walk to the town gate, where I ask the gatewarden which road runs t… | Erzähler | open_run_duration | Set out from Crownheart toward the Alderwatch road to explore the countryside | Crownheart town gate | 100/76 | 14.2 s |
| 111 | I walk out through the gate onto the west road, heading toward the shrine three miles on. | Erzähler | open_run_duration | Leave Crownheart on the west road toward Alderwatch | roadside shrine on the west road | 100/76 | 14.4 s |
| 112 | I pause at the gate and greet the old woman. "Good morning — whose shrine is this, and do travelers stop here?" | Erzähler | open_run_duration | Talk to the shrine keeper | roadside shrine on the west road | 100/76 | 13.5 s |
| 113 | I drink a cup at the trough, thank her, and ask if she's heard anything of the road or the Stone Lode ferry worth knowing before I push on w… | Erzähler | open_run_duration | Get local road advice from the shrine keeper | roadside shrine on the west road | 100/76 | 16.7 s |
| 114 | I thank the keeper, set a small coin by the trough for the road-folk's bread, and walk on west along the verge toward Stone Lode. | Erzähler | open_run_duration | Leave the shrine and continue along the west road | Stone Lode river crossing | 100/76 | 16.3 s |
| 115 | I wait my turn on the grass in the shade, and when the woman and her handcart are across, I offer Osser the copper for my crossing. | Erzähler | open_run_duration | Cross the Stone Lode ferry after the queue clears | Stone Lode river crossing | 100/76 | 17.2 s |
| 116 | I put two coppers in his palm. "Ferry me like a gentleman then, Osser." | Erzähler | open_run_duration | Accept the 2 cp gentleman crossing | Stone Lode river crossing | 100/76 | 24.6 s |
| 117 | #pay dec.pay.t104.1 | System (Befehl) | open_run_duration | Pay Osser the 2 cp for the gentleman ferry crossing | Stone Lode river crossing | 100/76 | 4.5 s |
| 118 | I step aboard when Osser is ready and let him pole me across to the west bank. | Erzähler | open_run_duration | Take the paid ferry crossing to the west side | west bank of the Stone Lode crossing | 100/76 | 16.0 s |
| 119 | I climb the cow-track to the road and walk west along it toward Merrowfield. | Erzähler | open_run_duration | Continue west from the west bank toward Merrowfield | the Merrow inn | 100/76 | 14.0 s |
| 120 | I follow Marda in and ask for stew and bread, and what she charges for the bed tonight. | Erzähler | open_run_duration | Enter the inn, eat, and price a bed | the common room of the Merrow | 100/76 | 18.5 s |
| 121 | "Stew, bread, and the bed then — three coppers' worth, Marda." | Erzähler | open_run_duration | Order food and pay for the bed | the common room of the Merrow | 100/76 | 35.1 s |
| 122 | "The proper one at three coppers, Marda — make it up while I eat." | Erzähler | open_run_duration | Buy the proper bed and settle in for the night | the common room of the Merrow | 100/76 | 16.6 s |
| 123 | I'll take the proper bed for three coppers, Marda — total of three coppers — and pay it now, then sleep till morning. | Erzähler | open_run_duration | Buy the proper bed at the named total price and rest overnight | the common room of the Merrow | 100/76 | 24.4 s |
| 124 | I finish my stew, then move over to the drovers' table and ask the talkative one, "This Hollis place on the Verge road — whereabouts south, … | Erzähler | open_run_duration | Follow up on the drovers' rumor about the Verge road | the common room of the Merrow | 100/76 | 16.6 s |
| 125 | I sit down with the talkative drover. "Watched by whom, though? What did these watchers look like?" | Erzähler | open_run_duration | Question the drover about the watchers at the Hollis place | the common room of the Merrow | 100/76 | 17.1 s |
| 126 | "Then here's my business: could you walk me down to the Hollis place in the morning and back, for a coin or two? I'd rather have a man who k… | Erzähler | open_run_duration | Hire the drover as a morning companion to the Hollis croft | the common room of the Merrow | 100/76 | 12.5 s |
| 127 | "Two silver it is — first light at the Merrow door, then, Drover B." | Erzähler | open_run_duration | Hire the drover for two silver to guide me to the Hollis croft at first light | the common room of the Merrow | 100/76 | 26.8 s |
| 128 | I finish my ale and head up to the proper bed I paid for, then sleep until morning. | Erzähler | open_run_duration | Rest overnight before the first-light meeting with Drover B | the end room off the kitchen | 100/76 | 19.4 s |
| 129 | I thank Marda and take a roll and the kettle tea, then go find the healer's drying rack — she promised to search it with me this morning. | Erzähler | open_run_duration | Follow the healer-search lead before catching Drover B at midday | the wash-house behind the Guild house | 100/76 | 26.3 s |
| 130 | "Only me, that I know of — I slept in that end room last night. Who else has been in it since the boot came off?" | Erzähler | open_run_duration | Answer the healer and ask who else used the end room | the wash-house behind the Guild house | 100/76 | 17.7 s |
| 131 | "Which road did that cart take north — and did either of the sleepers give a name or a destination?" | Erzähler | open_run_duration | Ask the laundress and healer for details about the cart and the two sleepers | the wash-house behind the Guild house | 100/76 | 16.7 s |
| 132 | I thank them both and hurry back to the Merrow door to ask Marda for the sleepers' names from her book. | Erzähler | open_run_duration | Get the sleepers' names from Marda before chasing the cart north | the Merrow inn | 100/76 | 20.3 s |
| 133 | I ask Marda to keep the names Harn and Marek in mind in case anyone asks, then head for the north gate to follow Berrin's cart up the north … | Erzähler | open_run_duration | Chase the cart north to catch Berrin and the sleepers | the Merrow inn | 100/76 | 18.0 s |
| 134 | I walk up to Berrin on the road and ask: "Berrin — your cart went north with two passengers, a lean beard and a man called Marek. Where's th… | Erzähler | open_run_duration | Confront Berrin about the cart and the two sleepers | the Merrow inn | 100/76 | 18.9 s |
| 135 | Turning back to Berrin by the trough, I ask: "You came back south without the cart — what happened on the north road, and where are the two … | Erzähler | open_run_duration | Confront Berrin at the actual location per HUD | the Merrow inn | 100/76 | 14.9 s |
| 136 | Berrin's not in the yard, so I set out west along the Verge road to look for the missing surveyor Ondrey and his brass chain. | Erzähler | open_run_duration | Follow the Verge road lead about Ondrey and the chain | fallen oak down the slope | 100/76 | 16.2 s |
| 137 | I search around and under the fallen oak, looking for any sign of Ondrey or the brass chain. | Erzähler | open_run_duration | Look for the missing surveyor at the spot the peat cutter pointed out | fallen oak down the slope | 100/76 | 20.0 s |
| 138 | I climb up to the two carters and offer a shoulder for the wheel: "I'll help shift your load if you tell me about the cairn stone, and wheth… | Erzähler | open_run_duration | Lend a hand and question the carters about Ondrey and the cairn stone | fallen oak down the slope | 100/76 | 25.2 s |
| 139 | "Not my business to collect him — I'm looking. He went over the oak with his chain, you say? Which way does the track run past it, and is an… | Erzähler | open_run_duration | Press the carters for the direction and any witnesses beyond the oak | fallen oak down the slope | 100/76 | 19.4 s |
| 140 | I follow the track past the oak to the fork and take the left-hand fork toward the peat cuttings, planning to ask the cutting families about… | Erzähler | open_run_duration | Follow the carters' lead to the peat cuttings | the peat cuttings | 100/76 | 24.7 s |
| 141 | I greet the woman by the dyke and ask: "I'm looking for a surveyor who came through Tuesday — tall, with a wheel of brass line and a small b… | Erzähler | open_run_duration | Ask the peat cutter about Ondrey | the peat cuttings | 100/76 | 14.4 s |
| 142 | "Aye, brass, and short as a leash — you'd have heard it ring on the stones." I thank the woman and Brin, then head back up to the fork and t… | Erzähler | open_run_duration | Press on past the fork toward the Verge where Ondrey went | the Verge proper | 100/76 | 29.1 s |
| 143 | I walk up to the old man at the steading gate, hands open, and ask: "Good day to you — I'm looking for a surveyor who came along this road T… | Erzähler | open_run_duration | Question the steading's old man about Ondrey and the chain | steading under the first tor | 100/76 | 27.3 s |
| 144 | "A man's tools should be safe on his own land. Show me the lean-to and I'll have a look at whatever's been bedding in it." | Erzähler | open_run_duration | Investigate the used lean-to | steading under the first tor | 100/76 | 16.4 s |
| 145 | "One worn at the heel, one sharp — someone's been waiting on whoever beds here. Mind if I look in the straw? I'll not touch your tools witho… | Erzähler | open_run_duration | Examine the lean-to bedding for clues | steading under the first tor | 100/76 | 17.5 s |
| 146 | "One man slept here, and someone came back to meet him — twice. This cut cord ties a bundle, maybe his pack. Leave me the cord and I'll go o… | Erzähler | open_run_duration | Report the lean-to findings, keep the cord as a lead, and press on toward the ford | steading under the first tor | 100/76 | 12.4 s |
| 147 | I take the cut cord and set off down the Verge road toward the ford. | Erzähler | open_run_duration | Collect the cord and head for the ford | the south ford | 100/76 | 15.3 s |
| 148 | I reach under the slab's lip and take the small dark thing tied there, then examine it. | Erzähler | open_run_duration | Retrieve the hidden object under the slab | the south ford | 100/76 | 19.4 s |
| 149 | "Here, it's yours." I set the oilskin back on the slab, keep the cord in my pouch, and ask: "Four cuts and one across on that willow tally —… | Erzähler |  |  | the south ford | 100/76 | 24.0 s |
| 150 | I put a small coin in the small man's open hand as a toll and say: "Then I'll walk south — but tell your tally-cutter a stranger found the c… | Engine (Menü/Rückfrage) | open_run_duration | Pay the toll, leave the ford southward, plant a lead | the south ford | 100/76 | 7.0 s |
| 151 | "Coin for the toll," I say, holding it out to the small one. "And tell your tally-cutter a stranger found the candle stub and asked after th… | Erzähler | open_run_duration | Hand the coin to the small man as the payment the scene asks for, then deliver the message… | the south ford | 100/76 | 16.9 s |
| 152 | I hand over two coppers. "Paid. The message stands — a stranger found the candle stub and asked after the count." | Erzähler | open_run_duration | Pay the two-copper toll and confirm the message | the south ford | 100/76 | 19.4 s |
| 153 | I wait on the bank for the tally-cutter from the reed path, and when he comes I ask him: "A stranger found the candle stub under the slab — … | Erzähler | open_run_duration | Confront the tally-cutter with the message as he arrives | the south ford | 100/76 | 20.0 s |
| 154 | "You found what I found, then — someone's counting lights that shouldn't be there. I'll help if there's coin or a lead in it. What are you p… | Erzähler | open_run_duration | Ask the tally-cutter about paid work tied to the light-count mystery | the south ford | 100/76 | 17.3 s |
| 155 | "Watch tonight I'll take — four coppers for a true telling of what I see, and the silver if the light comes close. I'll sit your bank at dus… | Erzähler | open_run_duration | Accept the tally-cutter's paid watching offer for dusk | the south ford | 100/76 | 19.4 s |
| 156 | I take Hollis's hand on the deal, then ask: "Before I sit your bank — who else comes this way that would wade in and out three times of a ni… | Erzähler | open_run_duration | Accept the watching deal formally and probe the mystery of the waded prints | the south ford | 100/76 | 17.9 s |
| 157 | I eat a ration while walking, then head down past the blackthorn stand to the osier bed Hollis named and settle in to wait for dusk. | Erzähler | open_run_duration | Reach the watching spot and begin the paid vigil | old osier bed | 100/76 | 21.8 s |
| 158 | I keep still behind the willows and answer low: "Maybe counting, maybe just watching. Who's asking? Step into the open where I can see you." | Erzähler | open_run_duration | Engage the unseen voice at the osier bed without giving away my position | old osier bed | 100/76 | 16.8 s |
| 159 | "The true one — same as I sold Hollis. Lights rose from the reeds low, swayed, went down. Tell me about your brother: what did he carry, and… | Erzähler | open_run_duration | Answer the stranger honestly and press for his brother's story | old osier bed | 100/76 | 20.8 s |
| 160 | "Hollis himself showed me the lean-to — told me where to look, candle-stub and token and all. Maybe your brother told him what he saw before… | Erzähler | open_run_duration | Answer the brother's question and connect Hollis to the dead watchman | old osier bed | 100/76 | 16.1 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 4 (notiert vor Zug 5): Earlier 'arrival pending' refusal was resolved by the system itself; HUD confirms I'm on Main Street.
- zu Zug 7 (notiert vor Zug 8): Engine gave both 'PURCHASE COMPLETE · -30 copper, coin 50→20' and 'PRICE OPEN — nothing was sold' for the same goods; contradiction noted. Coin possibly only 20 copper now.
- zu Zug 9 (notiert vor Zug 10): Engine showed both PURCHASE COMPLETE (-30c, coin 20) and PRICE OPEN/nothing sold; #audit reports no integrity problems, so I treat the purchase as done and coin as 20 copper.
- zu Zug 10 (notiert vor Zug 11): Contradiction persists: engine booked ITEM+bundle with no payment line and audit is clean; treated as done. Coin therefore uncertain — will check before spending.
- zu Zug 14 (notiert vor Zug 15): Repeated pricing: engine keeps reopening the total; this time I state the acceptance explicitly before paying.
- zu Zug 15 (notiert vor Zug 16): Engine booked the room at 4 cp (coin 1S6C) after I offered eight; narration ran behind the engine twice. Coin now certain.
- zu Zug 17 (notiert vor Zug 18): I misremembered holding two wolf pelts; my things show one badger pelt, as the System notes.
- zu Zug 23 (notiert vor Zug 24): Contract is ACTIVE on the quest panel; two silver turned out to be 20 copper, leaving me only 1 copper.
- zu Zug 27 (notiert vor Zug 28): Narrator ended mid-ambush ('Then he went') without resolving the attack; no ENGINE RESULT for the strike yet.
- zu Zug 29 (notiert vor Zug 30): System says no targetable actor is in the active scene — the serpent is not yet spawned as a target despite the narration describing it.
- zu Zug 33 (notiert vor Zug 34): Contract count confirmed 1/1 defeated in the HUD; serpent dropped skin and two fangs as loot.
- zu Zug 34 (notiert vor Zug 35): Trader still shows as present at the gate; promise recorded as a lead, payment not yet confirmed.
- zu Zug 43 (notiert vor Zug 44): Chain search failed at all leads; HUD still shows the quest open with no new lead.
- zu Zug 44 (notiert vor Zug 45): Narration placed me on Main Street and the ENGINE RESULT confirmed it — that arrival mismatch from last turn resolved correctly.
- zu Zug 45 (notiert vor Zug 46): Room already paid this morning (8 copper, key on counter); crier mentions wolf work at Bramblefell east — possible new lead.
- zu Zug 47 (notiert vor Zug 48): Guild board is confirmed as the next step for wolf work — plan to check it in the morning.
- zu Zug 49 (notiert vor Zug 50): Engine refused my combined move because the key handover was only conditional; also says no Guild board at the inn — must walk to the hall first.
- zu Zug 50 (notiert vor Zug 51): Key was already on the innkeeper's hook board — no handover needed; engine refused the give action accordingly.
- zu Zug 52 (notiert vor Zug 53): Contract now ACTIVE alongside the Survey Chain; scribe gave directions: east quarter, left at the fountain.
- zu Zug 57 (notiert vor Zug 58): Assign reported PER +2 -> 8 but still lists 5 free points; stats may not have been applied.
- zu Zug 58 (notiert vor Zug 59): Assign at turn 57 reported stat changes but left 5 free points; testing whether a second assign spends them.
- zu Zug 59 (notiert vor Zug 60): Second #assign worked and left 0 free points; first assign's 5 points were apparently consumed without showing, stats now applied.
- zu Zug 62 (notiert vor Zug 63): Three unshod horses and three armed men found with a brass-colored coil on the packhorse — likely the missing survey chain.
- zu Zug 65 (notiert vor Zug 66): Stealth escape succeeded; nobody pursued. Location confirmed as the verge outside Alderwatch, matching the HUD.
- zu Zug 66 (notiert vor Zug 67): Contradiction: narrator has the scribe matching the tally-marks and counting out 5s5c, but the ENGINE RESULT refused the turn-in and the HUD still shows the quest open with the chain 'not found'. Also the HUD says 'Present: nobody besides Alaric' while the scribe talks to me.
- zu Zug 67 (notiert vor Zug 68): Contradiction: the scribe matched the tally-marks and paid out 5s5c, but the engine still refuses the turn-in and keeps the quest open. Checking whether the chain was ever recorded as a held item.
- zu Zug 68 (notiert vor Zug 69): Narrator scribe paid 5s5c and drew a line through the contract, but the engine keeps the quest open and says the chain has not been found — a narration/engine contradiction.
- zu Zug 70 (notiert vor Zug 71): The shown coil is an old surveyor's chain but not the Verge chain — the actual goal is still out there, and the quest stays open.
- zu Zug 71 (notiert vor Zug 72): The lead has me escorting the woman TO the gate, but she is not among the present characters — only the warden.
- zu Zug 72 (notiert vor Zug 73): Contradiction: the lead promised me half the Copper to escort her TO the gate, but the warden says she already passed through and went south an hour ago with a carter's man.
- zu Zug 78 (notiert vor Zug 79): Search failed: the chain is not under the roots — the drag line simply ends there, untroubled.
- zu Zug 79 (notiert vor Zug 80): Search confirmed: two carriers (light and heavy) lifted the chain through the root-plate shadow and continued down toward the stream; tallow-dressed brass.
- zu Zug 88 (notiert vor Zug 89): The engine refused my follow-to-desk move as not arrived, but narration then placed me at the desk anyway; the engine flag had me still in the yard. HUD still says yard.
- zu Zug 90 (notiert vor Zug 91): Engine twice flagged me as still in the yard while narration placed me inside; I now explicitly move to the end room before talking.
- zu Zug 93 (notiert vor Zug 94): Engine refused my first booking as a mere request; Marda's binding offer is now on the table, so I pay it explicitly.
- zu Zug 96 (notiert vor Zug 97): Price stands confirmed at 4 cp; payment blocked only by the latched box lid until Marda returns in a quarter hour.
- zu Zug 97 (notiert vor Zug 98): Engine already booked the payment (COIN -4, BOUGHT) even though the narrator's scene still has the lid open and waiting — the newest System result wins, so I treat the payment as made.
- zu Zug 99 (notiert vor Zug 100): Chain recovered through the healer's search offer; heading to the Guild house to turn in the quest.
- zu Zug 104 (notiert vor Zug 105): Chain quest still open: steward requires the brass itself at the Crownheart hall; house custody note kept as proof.
- zu Zug 105 (notiert vor Zug 106): Chain quest turn-in blocked pending physical delivery via carrier; hall instruction sent, 3–4 day wait.
- zu Zug 107 (notiert vor Zug 108): Previous message was refused as 'buy: arrival pending'; I have now arrived at the Cooper's Rest and the woman quotes a confirmed price, so I pay explicitly.
- zu Zug 109 (notiert vor Zug 110): Cooper's Rest hospitality worked smoothly: paid 2 cp, slept, morning Day 4 08:00; chain delivery still pending with the carrier (3–4 days).
- zu Zug 110 (notiert vor Zug 111): Gatewarden gave clear directions: west road, avoid north spur at second milestone, river crossing at Stone Lode half a day out with a paid ferry.
- zu Zug 113 (notiert vor Zug 114): Keeper confirmed the ferryman Osser (1 copper) and mud on the low stretch; verge firmer. Survey chain delivery still in transit; Verge road rumor matches active quest.
- zu Zug 115 (notiert vor Zug 116): Osser quoted a real price on the ferry: 1 cp basic, 2 cp for a 'gentleman' crossing.
- zu Zug 118 (notiert vor Zug 119): Engine charged me 1 cp for a wade despite the paid gentleman crossing narration; wallet consistent at 82 cp. Arrived on west bank as narrated.
- zu Zug 119 (notiert vor Zug 120): Engine result after walking west was 'Warenangebot (1)' — an odd unsolicited offer panel with no visible content; arrived at the Merrow inn, Merrowfield, as narrated.
- zu Zug 120 (notiert vor Zug 121): Marda claims I was 'in here before' — I've never been in Merrowfield before this run. Another Warenangebot panel with no visible content after my order.
- zu Zug 123 (notiert vor Zug 124): Bed booked successfully for 3 cp (77 left). Quest hook: missing surveyor Ondrey on the Verge road; healer chain-search promised for morning.
- zu Zug 128 (notiert vor Zug 129): I slept past the first-light meeting; Drover B went about his hay and will return by midday or be found at the cart yard — the meeting did not happen as booked.
- zu Zug 133 (notiert vor Zug 134): HUD still says Merrow inn while narration has me on the north road meeting Berrin — location lag noted; Berrin is back south on foot with no cart, which he must explain.
- zu Zug 134 (notiert vor Zug 135): Location lag again: narration had me meeting Berrin up the north road while HUD says Merrow inn; game silently reset me to the inn. Berrin is present there now, suspicious.
- zu Zug 135 (notiert vor Zug 136): Berrin was nowhere in the yard despite the earlier lead — the game seems to place him back up the north road. Marda pointed me to the Verge road mystery instead.
- zu Zug 136 (notiert vor Zug 137): HUD puts me at a fallen oak in Alderwatch on the Verge road — the drag mark on the verge earlier may be a second lead to check.
- zu Zug 137 (notiert vor Zug 138): Search failed cleanly; quest still open. Carters' argument hints the cairn stone was shifted — possibly related to the chain's disappearance.
- zu Zug 138 (notiert vor Zug 139): Carters confirm Ondrey passed Tuesday with chain and dog, never came back up — the mystery deepens; day's cartage line hints someone expects a body.
- zu Zug 139 (notiert vor Zug 140): Carters confirm Ondrey passed Tuesday downhill with chain and dog and never came back; no missing-dog reports. Day's cartage hints someone expects a collection.
- zu Zug 141 (notiert vor Zug 142): Ondrey confirmed alive and mobile Tuesday midday, heading right-hand toward the Verge — but that stretch is said to hold men who have no call to be there. No dog reported missing since.
- zu Zug 142 (notiert vor Zug 143): HUD confirms I reached the Verge proper; the shrine on the left had a recent boot-print (hours old) despite the rain erasing track — possible new lead.
- zu Zug 157 (notiert vor Zug 158): The narrator ran the wait through to dusk and lights appeared, but the HUD still reads Day 5, 15:26 with the scene marked SHORT and arrival pending — time and scene state may be out of step.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t26r | 32 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Wolves of Bramblefell** — expired (Zug 51)
  - Aufgabe: Kill 4 wolves at Bramblefell pastures. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 wolves killed at Bramblefell pastures.
- **The Old Tusk at Abbot's Oak** — expired (Zug 51)
  - Aufgabe: Kill 1 old boar at the Abbot's Oak wood. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 old boar killed at the Abbot's Oak wood.
- **Clear the Old Crown Catacombs, Level 1** — expired (Zug 51), Dungeon loc.old_crown_catacombs Ebene 1
  - Aufgabe: Clear level 1 of Old Crown Catacombs. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Old Crown Catacombs is clear.
- **Cull one serpent at the reed margins of the Hollows** — active (Zug 23) → completed (Zug 35)
  - Aufgabe: Kill 1 serpent at the reed margins of the Hollows. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 serpent killed at the reed margins of the Hollows.
- **The Survey Chain of the Verge** — active (Zug 37)
  - Aufgabe: Recover the surveyor's brass measuring chain from the roadside verge outside Alderwatch and bring it back to the Guild hall.
  - Endzustand: The surveyor's brass measuring chain is recovered from the roadside verge and returned to the Guild hall.
- **The Salt Cross Keepsake** — active (Zug 52) → completed (Zug 56)
  - Aufgabe: Recover the chandler's lead tally-seal, dropped among the packed mud of the Salt Cross on market day, and bring it back to the Guild.
  - Endzustand: The lead tally-seal is found at the Salt Cross and returned to the Guild.

## Auffälligkeiten

- Zug 3, Nachricht 6 (extraction_repaired): the extractor's first answer needed a repair
- Zug 10, Nachricht 20 (extraction_repaired): the extractor's first answer needed a repair
- Zug 16, Nachricht 32 (extraction_repaired): the extractor's first answer needed a repair
- Zug 19, Nachricht 37 (planner_repaired): the planner's first answer needed a repair
- Zug 21, Nachricht 41 (planner_repaired): the planner's first answer needed a repair
- Zug 44, Nachricht 88 (extraction_repaired): the extractor's first answer needed a repair
- Zug 50, Nachricht 99 (planner_repaired): the planner's first answer needed a repair
- Zug 63, Nachricht 126 (extraction_repaired): the extractor's first answer needed a repair
- Zug 81, Nachricht 162 (extraction_repaired): the extractor's first answer needed a repair
- Zug 82, Nachricht 164 (extraction_repaired): the extractor's first answer needed a repair
- Zug 83, Nachricht 166 (extraction_repaired): the extractor's first answer needed a repair
- Zug 94, Nachricht 187 (planner_repaired): the planner's first answer needed a repair
- Zug 108, Nachricht 216 (extraction_repaired): the extractor's first answer needed a repair
- Zug 109, Nachricht 218 (extraction_repaired): the extractor's first answer needed a repair
- Zug 121, Nachricht 241 (planner_repaired): the planner's first answer needed a repair
- Zug 123, Nachricht 245 (planner_repaired): the planner's first answer needed a repair
- Zug 127, Nachricht 253 (planner_repaired): the planner's first answer needed a repair
- Zug 132, Nachricht 264 (extraction_repaired): the extractor's first answer needed a repair
- Zug 138, Nachricht 276 (extraction_repaired): the extractor's first answer needed a repair
- Zug 157, Nachricht 313 (planner_repaired): the planner's first answer needed a repair
- Runner-Hinweis (dem Spieler nicht gezeigt): Rename ChatRenaming chat…
- Spieler: 48× keine gültige JSON-Entscheidung (Züge 7, 17, 25, 30, 32, 34, 37, 39, 42, 47, 56, 57, 59, 63, 70, 75, 76, 77, 78, 79, 81, 82, 85, 88, 90, 96, 100, 101, 103, 104, 105, 109, 113, 117, 122, 125, 126, 128, 130, 131, 136, 137, 144, 145, 149, 150, 157)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 3, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: offer 11, schema 8, guild_canon 2, guild_branch 2, scene_context 13, world_rule 6, guild_quest_detail 1, area 1, population 2, creature_continuity 3, attack_commitment 1, standpoint_evidence 3, time_authority 5, ambient 6, regard_holder 1, plan_people 1, thread_source 3, pc_inventory 6, npc_continuity 4, place 1, engine_owned_fact 2, engine_owned_detail 1, thread_change 15, quest_goal 4, arrival_evidence 2, no_go 2, knowledge_source 4, plan_evidence 2, promise_evidence 3, engine_recovery 2, engine_booked 1, regard_evidence 2, time_cap 1, anchor_scope 2, travel_time 1, anchor_absent 2, anchor_first_contact 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 47/160 Erstantworten ungültig (29.4 %); 48 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 157 | 8 | 1.6 s | 4.4 s | 14601 | 12736 | 118 | 55 | stop 157 | 0 |
| narrator | 144 | 0 | 3.3 s | 4.8 s | 12764 | 8960 | 499 | 85 | stop 144 | 0 |
| extract | 156 | 12 | 3.6 s | 8.7 s | 16459 | 13696 | 622 | 249 | stop 156 | 0 |
| board | 6 | 3 | 5.6 s | 8.0 s | 4486 | 3584 | 1611 | 145 | stop 6 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 53:12 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 16.0 s) | 0:32 min |
| 160 Züge, Spiel (Senden bis HUD nach der Extraktion) | 40:39 min — Median 15.9 s, p90 24.0 s, max 35.1 s |
| 160 Züge, Spieler-Entscheidung | 2:58 min — Median 1.0 s, 48 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 6:15 min / 0:35 min / 9:53 min / 12:42 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 16.4 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 10:54 min, 80 Züge ≈ 21:48 min (ohne Einrichtung) |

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
