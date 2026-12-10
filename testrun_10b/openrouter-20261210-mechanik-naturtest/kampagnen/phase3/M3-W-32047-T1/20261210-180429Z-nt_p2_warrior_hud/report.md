# Avereth Live-Test 20261210-180429Z-nt_p2_warrior_hud

## Kurzfassung

- **Ergebnis:** abgebrochen: Fehler im Runner — player failure: remote completion unknown (HTTP 502: Upstream error from Wafer: The model service is temporarily unavailable. Please retry.). No retry sent.
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_warrior_hud („Naturtest Phase 2: free campaign (Warrior) (Mechanik-Naturtest, HUD)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Warrior: a straightforward fighter who likes clear jobs, fair pay and good gear.
- **Züge:** 35 · **Dauer:** 27:03 min · **LLM-Aufrufe der Engine/des Erzählers:** 96
- **Beobachtete Abdeckung:** 7 unterschiedliche gebuchte Reiseziele · 4 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 3 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 1
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 3974dbcffe46 (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8162, Start 12.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/M3-W-32047-T1/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/M3-W-32047-T1/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 92 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-180429Z-nt_p2_warrior_hud“, Seed 32047 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Warrior as my base class. | Engine (Menü/Rückfrage) | creation_complete | Pick Warrior class in creation menu | public roadside verge outside Glassmere | 80/60 | 2.8 s |
| 2 | I pick Heavy Slash and Guard as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation | public roadside verge outside Glassmere | 85/60 | 2.7 s |
| 3 | I walk into Glassmere and head for the Adventurers' Guild to register. | Erzähler | open_run_duration | Enter town, find the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 19.8 s |
| 4 | "Registration, please." I pay the twenty gold fee. | Erzähler | open_run_duration | Register at the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 11.4 s |
| 5 | I look over the notice board and read the five posted contracts, including Berrin's culvert job at Milford Bend. | Erzähler | open_run_duration | Read the board and pick a novice-suitable contract | Adventurers' Guild hall, Glassmere | 85/60 | 8.3 s |
| 6 | I take the level-1 wolf cull contract from the board and tell the clerk it's accepted. | Erzähler | open_run_duration | Accept novice contract | Adventurers' Guild hall, Glassmere | 85/60 | 55.3 s |
| 7 | I shoulder my gear, pick up Berrin's folded paper from the counter, and head out through the gate onto the north road toward the wolf's verg… | Erzähler | open_run_duration | Travel to the north road hunting grounds for the wolf contract | the roadside verge and ditches along the north road outside Glassmere | 85/60 | 23.6 s |
| 8 | I follow the wolf tracks north along the ditch toward the stone bridge, keeping my eyes on the muddy banks for sign. | Erzähler | open_run_duration | Track the wolf toward the bridge | the low stone bridge along the north road | 85/60 | 13.2 s |
| 9 | I draw my sword, find a good spot of cover near the daybed among the willow roots, and settle in to wait for the wolf's return. | Erzähler | open_run_duration | Ambush the wolf at its daybed | the low stone bridge along the north road | 85/60 | 10.9 s |
| 10 | I meet its charge, step in and swing my sword at the wolf. | Erzähler | open_run_duration | Close to ENGAGED and attack the wolf | the low stone bridge along the north road | 81/60 | 12.7 s |
| 11 | I cut the wolf down with a Heavy Slash. | Erzähler | open_run_duration | Finish the wolf with Heavy Slash | the low stone bridge along the north road | 81/60 | 16.3 s |
| 12 | I sheathe my sword and head back to the Guild hall in Glassmere to turn in the wolf contract. | Erzähler | open_run_duration | Travel to the Guild and turn in the wolf cull | Adventurers' Guild hall, Glassmere | 81/60 | 11.0 s |
| 13 | "The spiders at the old slate quarry — what's the pay and the job exactly?" I ask the clerk, and take another look at the board. | Erzähler | open_run_duration | Ask about the next contract | Adventurers' Guild hall, Glassmere | 81/60 | 50.2 s |
| 14 | I take the spiders in the Old Slate Quarry contract and head east toward the old quarry workings to hunt the web-spitting spiders. | Erzähler | open_run_duration | Accept spider contract and travel to the quarry | the abandoned slate quarry workings in the hills east of Glassmere | 81/60 | 21.7 s |
| 15 | I draw my sword and follow the rails toward the largest shed, stepping carefully over the webs and watching for anything that moves. | Erzähler | open_run_duration | Search the shed for the web-spitting spiders | the abandoned slate quarry workings in the hills east of Glassmere | 81/60 | 52.5 s |
| 16 | I step into the shed and start the fight against the spider near the door. | Erzähler | open_run_duration | Begin the combat and target Quarry Spider A | the abandoned slate quarry workings in the hills east of Glassmere | 81/60 | 11.9 s |
| 17 | I push the doors wide and step in, closing on the spider behind the slate stacks. | Erzähler | open_run_duration | Close to full cover to get line of sight on Quarry Spider A | the largest shed of the slate quarry workings | 81/60 | 23.6 s |
| 18 | I strike at Quarry Spider A with a basic attack. | Erzähler | open_run_duration | Attack Quarry Spider A now that line of sight is open | the largest shed of the slate quarry workings | 81/60 | 22.4 s |
| 19 | I step closer and strike at Quarry Spider A. | Erzähler | open_run_duration | Close the distance and attack | the largest shed of the slate quarry workings | 78/60 | 31.7 s |
| 20 | I finish it with a Heavy Slash on Quarry Spider A. | Erzähler |  |  | the largest shed of the slate quarry workings | 78/60 | 99.2 s |
| 21 | I aim at Quarry Spider B and step closer, then strike with a Basic Attack. | Erzähler | open_run_duration | Engage Quarry Spider B to continue the hunt | the largest shed of the slate quarry workings | 75/60 | 14.3 s |
| 22 | I finish Quarry Spider B with a Heavy Slash. | Erzähler | open_run_duration | Finish the second spider | the largest shed of the slate quarry workings | 75/60 | 125.2 s |
| 23 | #skills | System (Befehl) | open_run_duration | Open the skills panel to accept the Guarded Iron Riposte offer | the largest shed of the slate quarry workings | 75/60 | 2.9 s |
| 24 | #assign STR 4 VIT 4 WIL 2 | System (Befehl) | open_run_duration | Spend level-up points as a warrior | the largest shed of the slate quarry workings | 75/60 | 2.8 s |
| 25 | I accept the Guarded Iron Riposte skill, then hunt the remaining spiders in the shed. | Erzähler | open_run_duration | Accept the offered skill and continue the 4-spider contract | the largest shed of the slate quarry workings | 75/60 | 12.8 s |
| 26 | I approach the heavy thing shifting near the door, blade up, ready for whatever waits there. | Erzähler | open_run_duration | Investigate the sign of a heavy creature near the shed door | the largest shed of the slate quarry workings | 75/60 | 26.8 s |
| 27 | I leave the shed and head out onto the open quarry workings to look for the remaining spiders of the cluster. | Erzähler | open_run_duration | Continue the 4-spider contract | the open quarry workings | 75/60 | 81.5 s |
| 28 | I check the travel tab for likely destinations — maybe spiders denser elsewhere, or that wolf sign by the bridge. | Erzähler | open_run_duration | Find the remaining spiders or another lead | the open quarry workings | 75/60 | 22.1 s |
| 29 | I pick up the old quarryman's lamp as a curiosity, then follow the cart track toward the low stone bridge and the wolf daybed by the streamb… | Erzähler | open_run_duration | Travel to the wolf sign by the bridge to keep hunting contract kills | the low stone bridge along the north road | 75/64 | 83.0 s |
| 30 | I cross the low stone bridge and check the wolf's daybed and the culvert for fresh tracks or a sign the beast is near. | Erzähler | open_run_duration | Investigate the wolf daybed lead for contract kills | the low stone bridge along the north road | 75/64 | 108.0 s |
| 31 | I draw my sword and step toward the arch to face the wolf, blade ready. | Erzähler | open_run_duration | Fight the wolf for the third contract kill | the low stone bridge along the north road | 75/64 | 12.9 s |
| 32 | I open combat and attack the wolf with my basic attack. | Erzähler | open_run_duration | Start combat with Wolf B and use basic attack | the low stone bridge along the north road | 75/64 | 10.1 s |
| 33 | I step closer and attack the wolf. | Erzähler | open_run_duration | Engage Wolf B and attack | the low stone bridge along the north road | 74/64 | 12.8 s |
| 34 | I treat the bite wounds on my arm and hip with my supplies, then check the wolf carcass for anything else worth taking. | Erzähler | open_run_duration | Treat wounds and loot the kill | the low stone bridge along the north road | 74/64 | 9.2 s |
| 35 | I head back to Glassmere and go to the Adventurers' Guild hall to report my three wolf kills and check my contracts. | Erzähler | open_run_duration | Turn in wolf kills and check contract status | Adventurers' Guild hall, Glassmere | 74/68 | 19.1 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 9 (notiert vor Zug 10): Ambush spoiled — the wolf winded me and is charging in itself.
- zu Zug 10 (notiert vor Zug 11): WORLD TAKEOVER INCOMPLETE warning on an earlier engine result — noted.
- zu Zug 11 (notiert vor Zug 12): WORLD TAKEOVER INCOMPLETE warning appeared again — the engine still gave valid results; watch for oddities.
- zu Zug 12 (notiert vor Zug 13): HUD XP 75/200 and level 2 differ from engine result's 60/100; HUD says 90 max HP vs engine 85. 5 free stat points are showing.
- zu Zug 17 (notiert vor Zug 18): Combat refused earlier only for full cover; engine now shows A ENGAGED. HUD lacks an attack key; using my own words.
- zu Zug 20 (notiert vor Zug 21): A dead A plus B at MEDIUM; contract now 1/4. Bite burned 3 HP; STA 76.
- zu Zug 21 (notiert vor Zug 22): HUD targeting needs select-target before sending; using it explicitly now.
- zu Zug 23 (notiert vor Zug 24): Skills panel: Guarded Iron Riposte still an open offer; STA 64; 2/4 spiders done.
- zu Zug 24 (notiert vor Zug 25): Noted: HUD does not list a skill-accept control, so accepting via words.
- zu Zug 26 (notiert vor Zug 27): The heavy shifting near the door was only a dead spider's nerve twitch and wind-blown silk — no third foe. Contract shows 2/4; foreman warned the rest may be outdoors.
- zu Zug 27 (notiert vor Zug 28): Contract counts kills anywhere in Glassmere countryside, not only the quarry — wolf daybed by the low stone bridge is a live lead.
- zu Zug 28 (notiert vor Zug 29): Travel tab gave no destination list; the lead is in the HUD sign. HP 75/115, bites not treated yet.
- zu Zug 31 (notiert vor Zug 32): Last turn's HUD attempt failed — action:skill wasn't a listed control. Combat must start via open:combat-start; aim Wolf B first, attack next turn.
- zu Zug 33 (notiert vor Zug 34): Combat resolved by engine — Wolf B defeated, pelt and fang looted. Contract spiders at 2/4 unaffected; wolf kills may not count toward it.
- zu Zug 34 (notiert vor Zug 35): Earlier engine reply showed only Wolf B combat resolved; pelt and fang looted. Wolf kills may not count toward the spider contract at 2/4.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t10 | 10 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t19 | 19 | 1 | – | nein | 1 | gewonnen, 120 XP |
| enc.t21 | 21 | 1 | – | nein | 1 | gewonnen, 120 XP |
| enc.t31 | 33 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Spiders in the Old Slate Quarry** — active (Zug 14)
  - Aufgabe: Kill 4 pale web-spitting quarry spiders at the abandoned slate quarry workings in the hills east of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 pale web-spitting quarry spiders killed at the abandoned slate quarry workings in the hills east of Glassmere.
- **Cull one wolf at the roadside verge and ditches along the north road outside Gla** — active (Zug 6) → completed (Zug 12), READY
  - Aufgabe: Kill 1 wolf at the roadside verge and ditches along the north road outside Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 wolf killed at the roadside verge and ditches along the north road outside Glassmere.

## Auffälligkeiten

- Zug 34, Nachricht 67 (planner_repaired): the planner's first answer needed a repair
- Spieler: 5× keine gültige JSON-Entscheidung (Züge 11, 26, 29, 30, 35)
- Einrichtung: reload restored test chat "Avereth Live 20261210-180429Z-nt_p2_warrior_hud" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 0, NOT TAKEN 1, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon 1, anchor_first_contact 1, thread_change 3, schema 2, world_rule 3, guild_payout 2, pc_inventory 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 5/42 Erstantworten ungültig (11.9 %); 5 Zusatzanfragen; 1 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 32 | 1 | 1.5 s | 5.4 s | 15093 | 12800 | 115 | 31 | stop 32 | 0 |
| board | 1 | 0 | 9.8 s | 9.8 s | 3319 | 0 | 1769 | 389 | stop 1 | 0 |
| narrator | 31 | 0 | 5.4 s | 13.5 s | 12933 | 0 | 434 | 62 | stop 31 | 0 |
| extract | 31 | 0 | 3.6 s | 21.2 s | 11596 | 8960 | 264 | 134 | stop 31 | 0 |
| forge | 1 | 0 | 2.0 s | 2.0 s | 395 | 0 | 82 | 15 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 27:03 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 12.5 s) | 0:34 min |
| 35 Züge, Spiel (Senden bis HUD nach der Extraktion) | 17:25 min — Median 16.3 s, p90 83.0 s, max 125.2 s |
| 35 Züge, Spieler-Entscheidung | 7:11 min — Median 1.2 s, 6 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:45 min / 0:10 min / 6:29 min / 6:05 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 42.2 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 28:07 min, 80 Züge ≈ 56:14 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spieler | 18 | – | 135.0 s | 1.2 s |
| Spieler | 29 | – | 129.0 s | 1.2 s |
| Spieler | 27 | – | 67.3 s | 1.2 s |
| Spiel | 22 | – | 125.2 s | 16.3 s |
| Spiel | 30 | – | 108.0 s | 16.3 s |
| Spiel | 20 | – | 99.2 s | 16.3 s |
| Provider plan | 27 | 69 | 65.0 s | 1.5 s |
| Provider plan | 15 | 38 | 32.9 s | 1.5 s |
| Provider narrator | 20 | 54 | 85.9 s | 5.4 s |
| Provider narrator | 30 | 79 | 84.6 s | 5.4 s |
| Provider extract | 22 | 62 | 107.5 s | 3.6 s |
| Provider extract | 29 | 77 | 70.9 s | 3.6 s |
| Provider extract | 6 | 13 | 38.0 s | 3.6 s |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (374 Dateien, Größe und Zeit): unverändert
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
