# Avereth Live-Test 20261207-143851Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgebrochen: Fehler im Runner — player failure: remote completion unknown (HTTP 429: Provider returned error). No retry sent.
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Warrior: a practical traveller who likes dependable companions and wants to repay an early kindness.
- **Züge:** 59 · **Dauer:** 30:49 min · **LLM-Aufrufe der Engine/des Erzählers:** 175
- **Beobachtete Abdeckung:** 10 unterschiedliche gebuchte Reiseziele · 0 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 3
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | e195a1cf7307 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs |
| SillyTavern | 1.19.1 (/workspace/av287-host/SillyTavern), isolierte Instanz auf Port 8136, Start 12.1 s |
| Browser | chromium 156.0.8078.79 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/B0-19018/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/B0-19018/api/v1/models: 428 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-143851Z-roadside_livelihood“, Seed 19018 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Warrior as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select Warrior class in creation | public roadside verge outside Glassmere | 80/60 | 2.8 s |
| 2 | I choose Heavy Slash and Guard as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation with two legal starter skills | public roadside verge outside Glassmere | 85/60 | 2.7 s |
| 3 | I walk into Glassmere and head for the Adventurers' Guild to look for work. | Erzähler | open_run_duration | Reach town and find the Guild for a first job | Adventurers' Guild hall, Glassmere | 85/60 | 28.4 s |
| 4 | I pay two silver at the counter and register with the Guild. | Erzähler | open_run_duration | Register with the Guild so I can take contracts | Adventurers' Guild hall, Glassmere | 85/60 | 14.2 s |
| 5 | I hand her the two silver and write 'Alaric' on the line. | Erzähler | open_run_duration | Register with the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 29.1 s |
| 6 | I go to the board and read the five fresh notices at novice height. | Erzähler | open_run_duration | Pick a first contract from the board | Adventurers' Guild hall, Glassmere | 85/60 | 34.2 s |
| 7 | "The ledger-page at the ford, please — take it as taken." | Erzähler | open_run_duration | Take the easiest first contract | Adventurers' Guild hall, Glassmere | 85/60 | 16.6 s |
| 8 | I take the slip, read where to look and what the page is, then head out the south gate and follow the cart road toward the ford by the toll … | Erzähler | open_run_duration | Travel to the ford to recover the ledger-page | the stony ford on the stream | 85/60 | 23.4 s |
| 9 | I wade into the ford and search the cracks between the stones and the silt along the edges, moving downstream from the middle of the crossin… | Erzähler | open_run_duration | Search the ford for the ledger-page | the stony ford on the stream | 85/60 | 14.5 s |
| 10 | I move back upstream of the middle and search the reeds and silt along both banks where the current slows. | Erzähler | open_run_duration | Search the upstream banks and reeds for the page | the stony ford on the stream | 85/60 | 23.5 s |
| 11 | I walk over to the toll house keeper and ask whether anything light has washed up at his end of the ford, or whether a cart or fisherman pic… | Erzähler | open_run_duration | Ask the keeper about the ledger-page | the stony ford on the stream | 85/60 | 26.1 s |
| 12 | I follow the track downstream after the fisherman, and when I find him I ask: did you pick up a loose rolled paper by the reeds this morning… | Erzähler | open_run_duration | Chase the fisherman the keeper pointed to and ask about the ledger-page | Glassmere | 85/60 | 20.7 s |
| 13 | I climb over the fallen alder, working my way up through the tangle of branches and testing each hold before I put my weight on it. | Erzähler | open_run_duration | Cross the deadfall blocking the downstream track | Glassmere | 85/60 | 16.8 s |
| 14 | I take out my rope, throw it over the alder trunk, and use it as a handhold to climb over the tangle. | Erzähler | open_run_duration | Cross the deadfall using the rope for grip | Glassmere | 85/60 | 16.6 s |
| 15 | I edge around the tangle's stream-side end along the clay bank, moving carefully on the narrow ground, and once past the alder I check that … | Erzähler | open_run_duration | Bypass the deadfall via the clay bank and inspect the pale object on the track | the downstream track along the stream toward the south | 85/60 | 29.4 s |
| 16 | I tuck the wet page carefully into my pack and follow the southward track after the fisherman. | Erzähler | open_run_duration | Deliver the found ledger-piece and look for the fisherman | the downstream track along the stream toward the south | 85/60 | 21.5 s |
| 17 | "Maybe I'm looking for something. The toll keeper's ledger came apart at the ford and some pages went in the water — I've just recovered a p… | Erzähler | open_run_duration | Ask the fisherman about the ledger-page | the downstream track along the stream toward the south | 85/60 | 17.5 s |
| 18 | I thank him, scan the froth caught against the willow roots along this stretch, and if nothing shows, I follow the stream two miles down to … | Erzähler | open_run_duration | Search the shallows, then continue to the weir where lost pages would gather | the downstream track along the stream toward the south | 85/60 | 21.6 s |
| 19 | I draw my sword and stand a few paces back from the water's edge, watching the serpent for its next move. | Erzähler | open_run_duration | Assess the serpent at the mill race without provoking an attack | the downstream track along the stream toward the south | 85/60 | 21.1 s |
| 20 | "The water had a serpent at the race — long as a man, watching me. I'm heading back down to the weir anyway; the miller may want to hear his… | Erzähler | open_run_duration | Return to the weir and speak to the miller about the serpent and the ledger search | the mill race below Rybar's mill, on the stream south of Glassmere | 85/60 | 14.4 s |
| 21 | "There's no grain — I've come to warn you: a serpent, long as a man, showed itself at your race this morning and watched me. And I'm looking… | Erzähler | open_run_duration | Warn the miller about the serpent and ask about the ledger page | the mill race below Rybar's mill, on the stream south of Glassmere | 85/60 | 12.2 s |
| 22 | I accept the miller's terms: I take my blade and walk up the far bank to the reed side, watching the pond and the race for any sign of the s… | Erzähler | open_run_duration | Check the water from the reed side to earn permission for the board walk | the mill race below Rybar's mill, on the stream south of Glassmere | 85/60 | 12.1 s |
| 23 | "No sign of it — nothing on the water but a heron," I call across to the miller. "I'll walk your boards and look through the froth at the up… | Erzähler | open_run_duration | Report clear water and search the pond's upper end for the ledger-page | the mill race below Rybar's mill, on the stream south of Glassmere | 85/60 | 22.2 s |
| 24 | "The keeper at the toll house saw it go under at the ford — I'll ask him whether it washed off the stones or sank. Thanks for the boards." I… | Erzähler | open_run_duration | Travel to the toll house and question the keeper about the ledger-page | the stony ford on the stream | 85/60 | 21.6 s |
| 25 | I step onto the near stones and look down into the middle-channel trench, keeping my balance and my blade handy in case something moves belo… | Erzähler | open_run_duration | Search the trench from the near stones for the ledger-page | the stony ford on the stream | 85/60 | 17.5 s |
| 26 | "The trench shows nothing from above — if it's down there, it's past my eyes' reach in this cold. I'll leave the diving to warmer water. Tha… | Erzähler | open_run_duration | Give up the failed searches and return to the fisherman as the remaining lead on the serpe… | the stony ford on the stream | 85/60 | 13.4 s |
| 27 | "Thanks — I'll go see if he's still at the willow shallows." I take the downstream track and walk the mile of streamside grass to find the y… | Erzähler | open_run_duration | Travel to the willow shallows and find the fisherman who saw the serpent | the willow shallows | 85/60 | 13.6 s |
| 28 | "I'm not here to take your hole — I'm after the ledger-page it snapped up this morning. You told the keeper it rose right at the paper, not … | Erzähler | open_run_duration | Get the fisherman's full account of the serpent | the willow shallows | 85/60 | 29.0 s |
| 29 | "This grey coat — which way did he come from, and did he carry anything? And if I wanted that paper back, where would I stand to see into th… | Erzähler | open_run_duration | Press the fisherman for details on the stranger and the reed bed | the willow shallows | 85/60 | 14.0 s |
| 30 | I ask the lad to keep an eye on my back from his bucket, then wade out to the end of the gravel spur and scan along the face of the reed bed… | Erzähler | open_run_duration | Scout the reed bed from the gravel spur | the willow shallows | 85/60 | 14.9 s |
| 31 | I wade back to the bank and ask the lad what he knows about the thing in the reeds — whether it's ever bothered anyone or anything else in t… | Erzähler | open_run_duration | Gather local knowledge before deciding how to retrieve the page | the willow shallows | 85/60 | 28.8 s |
| 32 | "The page is still there — wedged in the reed face, twenty yards down, something under it keeps tugging it down and turning it over. Big, pa… | Erzähler | open_run_duration | Report the find plainly to the toll keeper and push for a plan before anyone blunders in | the willow shallows | 85/60 | 34.6 s |
| 33 | "Good — a hooked pole from the spur sounds right. Let's fetch it and try lifting the page clear without a hand in the water." | Erzähler | open_run_duration | Retrieve the page with the toll keeper's hooked pole | the toll house at the ford | 85/60 | 13.5 s |
| 34 | I carry the hooked pole back down to the gravel spur, then wade out and try to hook the page clear of the reed face, keeping my eyes on the … | Erzähler | open_run_duration | Lift the page out with the hooked pole from the spur | the stony ford on the stream | 85/60 | 19.8 s |
| 35 | I wade back to the bank. "Light's gone and the silt's up — poking blind only stirs it worse. I'll come back at first light when the water's … | Erzähler | open_run_duration | Withdraw at dusk, plan a dawn retry, and find lodging | the stony ford on the stream | 85/60 | 22.8 s |
| 36 | "I'll take the floor and the blankets, thank you — kinder than a wet walk to Glassmere. And while we drink: earlier you mentioned a man from… | Erzähler | open_run_duration | Accept lodging at the toll house and press the keeper about the Guild man and the grey-coa… | the stony ford on the stream | 85/60 | 29.4 s |
| 37 | I eat the bread and dripping quickly, thank the keeper for the floor, then head down to the cleared slack and wade out to the reed bed with … | Erzähler | open_run_duration | Retry the page retrieval at first light | the reed bed at the ford | 85/60 | 35.8 s |
| 38 | I lift the hooked pole clear and carry the page to the bank, keeping it whole. "That's the paper — Ombry's page. Now let's see it dry withou… | Erzähler | open_run_duration | Retrieve the page safely and hand it over | the reed bed at the ford | 85/60 | 22.4 s |
| 39 | I hand the keeper the cloth with the page on it. "Take it up and dry it proper on your stove then — and press it flat while you're about it.… | Erzähler | open_run_duration | Dry the page at the toll house and watch for the grey-coated stranger | the toll house at the ford | 85/60 | 27.9 s |
| 40 | "I'll stay about and wait for noon, keeper — a bread and that drink you owe me while the page presses. | Erzähler | open_run_duration | Wait at the toll house until noon for the pressed page | the toll house at the ford | 85/60 | 33.6 s |
| 41 | "Two copper it is, keeper." I hand him the coppers for the loaf. | Erzähler | open_run_duration | Buy the bread at the agreed price and settle the drink already taken | the toll house at the ford | 85/60 | 30.6 s |
| 42 | I wait for the keeper to come back up from the ford, then hold out the two coppers. "Two copper for the loaf, as agreed, keeper — and I'll c… | Erzähler | open_run_duration | Pay for the bread and settle up with the keeper | the toll house at the ford | 85/60 | 18.6 s |
| 43 | #pay dec.pay.t42.2 | System (Befehl) | open_run_duration | Settle the 2 cp bread payment with the pending payment card | the toll house at the ford | 85/60 | 3.1 s |
| 44 | I take the loaf and the pressed page. "Then I'll be off toward Glassmere before the light goes, keeper — page in my hand. Thanks for the wor… | Erzähler | open_run_duration | Settle up and set out for Glassmere with the page, heeding the warning about the grey-coat… | the toll house at the ford | 85/60 | 23.8 s |
| 45 | I set out on the east road toward Glassmere, page in my hand and an eye out for a grey coat coming the other way. | Erzähler | open_run_duration | Carry the ledger-page to Glassmere before dark, watching for the grey-coated stranger | the toll house at the ford | 85/60 | 21.0 s |
| 46 | "Maybe it is. Who's asking, and who does the tally sheet belong to?" | Erzähler | open_run_duration | Question the grey-coated man before showing the page | the toll house at the ford | 85/60 | 14.4 s |
| 47 | "Hemlick, is it? Then keep your fifty — I'll carry it in to Factor Ombry myself and hear it from the man whose hand it's in." | Erzähler | open_run_duration | Decline selling the page; deliver it to the factor personally | the toll house at the ford | 85/60 | 41.0 s |
| 48 | I walk on toward Glassmere with Hemlick, keeping the page flat and an eye on the hooded man by the ditch. If he follows or calls out, I say … | Erzähler | open_run_duration | Continue the walk to Glassmere with Hemlick, wary of the second grey-clad figure | Glassmere | 85/60 | 32.4 s |
| 49 | "Alaric, for the book. Under-clerk Hemlick and I are here to see Factor Ombry himself about the ledger-page — is he receiving?" | Erzähler | open_run_duration | Give the porter our names and seek an audience with Factor Ombry | Glassmere | 85/60 | 29.3 s |
| 50 | I set the page flat on the table where Ombry can see it and tell him the whole story from the keeper's hand, the fisher's watch, Hemlick's o… | Erzähler | open_run_duration | Deliver the ledger-page to Factor Ombry and give the full account | Glassmere | 85/60 | 52.5 s |
| 51 | I step through the wicket into the salt-house yard and cross it with Hemlick toward Factor Ombry's office, keeping the ledger-page in hand u… | Erzähler | open_run_duration | Actually reach Ombry's office after the engine's NOT ARRIVED refusals | Factor Ombry's office | 85/60 | 83.4 s |
| 52 | "He followed us from the ford, Factor. Thirty or forty feet back the whole road — never hailed, never closed. He stopped at the fork by the … | Erzähler | open_run_duration | Report the grey coat's behaviour to Ombry as asked | Factor Ombry's office | 85/60 | 27.1 s |
| 53 | "Thank you, Factor. I'll take the contract slip to the Guild desk and collect the fifty there. If there's a second job in this — watching th… | Erzähler | open_run_duration | Accept thanks, plan Guild turn-in, offer further work | Factor Ombry's office | 85/60 | 17.3 s |
| 54 | "Alaric, Factor. Alaric of the road, sword for hire — and glad the page found its box. Whenever you've a first question about who wants your… | Erzähler | open_run_duration | Give Ombry the name and firm up the informal investigation offer | Factor Ombry's office | 85/60 | 45.2 s |
| 55 | I go with Hemlick down the yard and along the street to the Guild hall, and at the desk I present the contract slip for A Dropped Ledger-Pag… | Erzähler | open_run_duration | Turn in the completed recovery at the Guild desk for the fifty coppers | Factor Ombry's office | 85/60 | 29.7 s |
| 56 | I leave Ombry's office and walk to the Guild hall, arriving at the clerk's desk. | Erzähler | open_run_duration | Actually arrive at the Guild hall before acting there | Adventurers' Guild hall, Glassmere | 85/60 | 23.7 s |
| 57 | I go back along the street to the salt-house and up to Factor Ombry's office. "Factor, the Guild won't pay on a word — the page itself has t… | Erzähler | open_run_duration | Get the page released to the Guild desk so the contract can be paid | Adventurers' Guild hall, Glassmere | 85/60 | 45.9 s |
| 58 | I stand at the counter and let the clerk settle it: "That's the page, Factor's own hand delivering it. The contract's fulfilled — I'll take … | Erzähler | open_run_duration | Close the contract and get paid at the desk | Adventurers' Guild hall, Glassmere | 85/60 | 38.1 s |
| 59 | I take the fifty coppers from the clerk's hand and thank him. "Factor, after the clerk's line is written — that morning man at your wicket, … | Erzähler | open_run_duration | Receive the payout and set up the follow-on talk with Ombry | Adventurers' Guild hall, Glassmere | 85/60 | 73.5 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 7 (notiert vor Zug 8): Quest panel shows 'A Dropped Ledger-Page at the Ford' as open; last engine result refused the 'take it as taken' wording for location reasons but the narrator handed me the slip — verify it is ACTIVE once I travel.
- zu Zug 10 (notiert vor Zug 11): Two failed searches downstream and upstream; dog present as active scene, keeper now watching me.
- zu Zug 11 (notiert vor Zug 12): Two failed searches plus keeper interview; keeper names the fisherman as the only person to ask.
- zu Zug 12 (notiert vor Zug 13): First obstacle on the downstream track; fisherman may have climbed it or turned back — boot prints may be on the tree itself.
- zu Zug 13 (notiert vor Zug 14): Engine notes I'm still 'on the way' to the downstream track; the climb failed for lack of handholds.
- zu Zug 14 (notiert vor Zug 15): Two climb attempts failed for lack of footing; a pale object on the track downstream is visible and unconfirmed.
- zu Zug 15 (notiert vor Zug 16): Bypassing the deadfall via the stream margin worked after two climb failures and a failed bank attempt; the pale patch is a torn ledger page, one of possibly several pieces.
- zu Zug 17 (notiert vor Zug 18): Fisherman: nothing passed him; pages in the water would hang up at the miller's weir; a splash heard before first light at the ford.
- zu Zug 18 (notiert vor Zug 19): Goal to reach the mill race is confirmed reached-adjacent — the weir is in view; a large serpent has emerged at the race edge, matching the Guild notice 'One Serpent at the Mill Race'.
- zu Zug 19 (notiert vor Zug 20): Engine unmade the travel to the mill — I'm back at the fisherman's stretch. Second approach to the weir now; serpent unconfirmed hostile.
- zu Zug 23 (notiert vor Zug 24): Two failed searches at the weir; miller redirects me to the toll house keeper as the remaining lead.
- zu Zug 29 (notiert vor Zug 30): Third party after the page: a well-dressed stranger in a grey coat and gloves, clean boots, no bag — unusual interest for a mere ledger sheet.
- zu Zug 31 (notiert vor Zug 32): Second armed/sword interest in the page today; toll keeper mentions a 'man from the Guild's own' — cut off mid-sentence.
- zu Zug 33 (notiert vor Zug 34): Dusk approaching; fisher hints the race connects to flooded mill cellars.
- zu Zug 34 (notiert vor Zug 35): Hook failed; page moved or sank deeper. Keeper hinted at a 'man from the Guild's own' earlier — worth asking about at the toll house.
- zu Zug 36 (notiert vor Zug 37): Engine said NOT ARRIVED at the toll house last turn, but the narrator played out the night there anyway; HUD now has me at the ford at 08:00, past the fisher's dawn warning.
- zu Zug 38 (notiert vor Zug 39): Fisher warns whoever wanted the page now knows it's gone — I'll keep to the bank and keep an eye on the track.
- zu Zug 41 (notiert vor Zug 42): Engine said 'nobody to pay' because the keeper was out wading the trench and had pocketed something small from the water without a word — possible mystery item.
- zu Zug 46 (notiert vor Zug 47): Hemlick offered fifty copper for the page on the spot; a PRICE OPEN card exists for it.
- zu Zug 47 (notiert vor Zug 48): Engine still lists location as the toll house at the ford while the narrator has moved the walk three miles out — treating the newest engine result as authoritative for arrival.
- zu Zug 48 (notiert vor Zug 49): The engine still shows the quest as RECOVER the page at the ford, though the page is already in hand — will confirm delivery when Ombry sees it.
- zu Zug 49 (notiert vor Zug 50): Engine still lists the quest as RECOVER the page at the ford though it is now on Ombry's table — will confirm delivery status in the next result.
- zu Zug 50 (notiert vor Zug 51): The engine has twice ruled NOT ARRIVED despite the narrator placing me at Ombry's table — the newest result is authoritative. A hooded traveller with a sealed letter has now entered the yard claiming business on the same tally.
- zu Zug 51 (notiert vor Zug 52): Engine finally confirms ACTIVE SCENE in Ombry's office; quest still says RECOVER though the page is on Ombry's table.
- zu Zug 54 (notiert vor Zug 55): HUD still lists the quest as RECOVER though the page is locked in Ombry's tin box — turn-in should settle it. Ombry also left an open by-word job: learn who wanted his book doubted, price to be agreed before I step out.
- zu Zug 55 (notiert vor Zug 56): Engine twice ruled NOT ARRIVED even for pure travel with the Guild hall named; the narrator has already placed me at the clerk's counter and refused payment without the page. Splitting travel from the turn-in may clear the conflict.
- zu Zug 56 (notiert vor Zug 57): Engine now confirms I'm at the Guild hall; clerk demands the page itself. Clerk earlier said the page must come to the desk — Ombry accompanying may settle ownership cleanly.
- zu Zug 58 (notiert vor Zug 59): Engine has not yet booked the payout, completion or Quest XP — HUD still shows the quest open; will verify with #quests or the next System result before spending.

## Kämpfe

Kein Kampf.

## Quests

- **One Serpent at the Mill Race** — expired (Zug 55)
  - Aufgabe: Kill 1 a water serpent lurking in the mill race at the mill race below Rybar's mill, on the stream south of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 a water serpent lurking in the mill race killed at the mill race below Rybar's mill, on the stream south of Glassmere.
- **Cull the Roadside Wolves** — expired (Zug 55)
  - Aufgabe: Kill 4 gray wolves that have taken to stalking the east road at dusk at the scrub thickets along the east road past Carter's Way Station. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 gray wolves that have taken to stalking the east road at dusk killed at the scrub thickets along the east road past Carter's Way Station.
- **Goblins in the Old Quarry Cut** — expired (Zug 55)
  - Aufgabe: Kill 6 goblins squatting in the abandoned upper quarry cut and raiding tool sheds at the abandoned upper cut of the Hesta family quarry, west of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 6 goblins squatting in the abandoned upper quarry cut and raiding tool sheds killed at the abandoned upper cut of the Hesta family quarry, west of Glassmere.
- **Clear the Outer Grottos of Glimmerdeep** — expired (Zug 55), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **A Dropped Ledger-Page at the Ford** — active (Zug 7)
  - Aufgabe: Guild clerk Ombry lost a page of the fee ledger on the cart road home from the toll house last evening.
  - Endzustand: The lost ledger-page is found at the ford and brought back to the Guild.

## Auffälligkeiten

- Zug 5, Nachricht 9 (planner_repaired): the planner's first answer needed a repair
- Zug 19, Nachricht 37 (planner_repaired): the planner's first answer needed a repair
- Zug 51, Nachricht 102 (extraction_repaired): the extractor's first answer needed a repair
- Spieler: 16× keine gültige JSON-Entscheidung (Züge 4, 11, 12, 14, 17, 19, 21, 23, 24, 33, 35, 42, 46, 47, 52)
- Einrichtung: reload restored test chat "Avereth Live 20261207-143851Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon_price 1, no_go 6, scene_context 16, pc_inventory 5, thread_change 14, standpoint_evidence 2, passage 2, arrival_evidence 3, travel_time 2, anchor_first_contact 1, knowledge_source 4, schema 6, npc_continuity 16, place 1, time_authority 1, engine_owned_fact 1, quest_dependency 2, thread_source 3, engine_booked 1, world_rule 5, offer 1, regard_evidence 3, time_cap 1, party_decision 1, quest_goal 2, plan_evidence 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 15/60 Erstantworten ungültig (25.0 %); 16 Zusatzanfragen; 1 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 58 | 2 | 2.4 s | 6.1 s | 14238 | 12800 | 132 | 80 | stop 58 | 0 |
| board | 4 | 2 | 7.8 s | 11.7 s | 4187 | 1632 | 1231 | 44 | stop 4 | 0 |
| narrator | 56 | 0 | 6.1 s | 10.3 s | 13101 | 9216 | 568 | 81 | stop 56 | 0 |
| extract | 57 | 1 | 8.9 s | 25.6 s | 16231 | 13696 | 669 | 288 | stop 57 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 30:49 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 12.1 s) | 0:32 min |
| 59 Züge, Spiel (Senden bis HUD nach der Extraktion) | 24:45 min — Median 22.4 s, p90 41.0 s, max 83.4 s |
| 59 Züge, Spieler-Entscheidung | 2:34 min — Median 1.9 s, 17 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 3:06 min / 0:33 min / 6:42 min / 11:23 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 27.8 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 18:31 min, 80 Züge ≈ 37:02 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 51 | – | 83.4 s | 22.4 s |
| Spiel | 59 | – | 73.5 s | 22.4 s |
| Provider extract | 59 | 175 | 41.9 s | 8.9 s |
| Provider extract | 54 | 158 | 33.7 s | 8.9 s |
| Provider extract | 51 | 148 | 31.4 s | 8.9 s |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (420 Dateien, Größe und Zeit): unverändert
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
