# Avereth Live-Test 20261207-233753Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Warrior: a practical traveller who likes dependable companions and wants to repay an early kindness.
- **Züge:** 80 · **Dauer:** 33:42 min · **LLM-Aufrufe der Engine/des Erzählers:** 246
- **Beobachtete Abdeckung:** 15 unterschiedliche gebuchte Reiseziele · 0 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 11
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 561deb9ab65e (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8911, Start 30.1 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/K2-24041/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/K2-24041/api/v1/models: 434 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, z-ai/glm-5.2:tee, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-233753Z-roadside_livelihood“, Seed 24041 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Warrior as my base class. | Engine (Menü/Rückfrage) | creation_complete | Pick the class named in my persona | public roadside verge outside Glassmere | 80/60 | 2.9 s |
| 2 | I pick Heavy Slash and Guard as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation | public roadside verge outside Glassmere | 85/60 | 2.7 s |
| 3 | I walk toward the town of Glassmere, sword at my side. | Erzähler | open_run_duration | Enter town and find work or information | Glassmere | 85/60 | 15.4 s |
| 4 | I follow the sign to the Adventurers' Guild and look for the contract board. | Erzähler | open_run_duration | Reach the Guild and find a suitable job | Adventurers' Guild hall, Glassmere | 85/60 | 29.5 s |
| 5 | I approach the clerk and ask what work a new F-rank warrior can take — even odd jobs or errands. | Erzähler | open_run_duration | Ask the clerk for available work | Adventurers' Guild hall, Glassmere | 85/60 | 35.8 s |
| 6 | "Yes, register me — two silver, and mark me in the book." | Erzähler | open_run_duration | Pay for Guild registration to take contracts | Adventurers' Guild hall, Glassmere | 85/60 | 15.4 s |
| 7 | I'll take the copper bell job — seal that slip to me. | Erzähler | open_run_duration | Accept the novice contract at the Guild desk | Adventurers' Guild hall, Glassmere | 85/60 | 10.9 s |
| 8 | I place the two silver coins in your palm and put my hand on the stone — register me now, then seal the copper bell slip. | Erzähler | open_run_duration | Pay registration, then accept the bell contract | Adventurers' Guild hall, Glassmere | 85/60 | 18.2 s |
| 9 | I take the slip, thank the clerk, and head out the east gate to search the grassy verge along the cart ruts for the small copper bell. | Erzähler | open_run_duration | Travel to the quest site and search for the bell | public roadside verge outside Glassmere | 85/60 | 12.4 s |
| 10 | I keep searching farther along the verge past the hedge gap, where the hoof and dog prints mark beaten ground. | Erzähler | open_run_duration | Continue searching for the copper bell | public roadside verge outside Glassmere | 85/60 | 8.3 s |
| 11 | I walk up the road to meet the shepherd and ask whether he or his dog has seen a small copper bell along the verge. | Erzähler | open_run_duration | Ask a witness about the bell | public roadside verge outside Glassmere | 85/60 | 30.4 s |
| 12 | I thank the shepherd and follow the road east at a quick pace toward the fork at Fennley's Cross, watching for the cart's tracks. | Erzähler | open_run_duration | Chase the cart east toward Fennley's Cross | Fennley's Cross | 85/60 | 18.0 s |
| 13 | I search the churned mud at the fork's elbow where the cart stood and the man got down. | Erzähler | open_run_duration | Search the fork's elbow for the bell the cart pair may have dropped there | Fennley's Cross | 85/60 | 34.3 s |
| 14 | I follow the cart and pony tracks east along the river-towns road, at a quick pace, watching for where they lead. | Erzähler | open_run_duration | Track the cart east with the bell | the ford on the river-towns road | 85/60 | 36.3 s |
| 15 | I walk openly down to the ford and hail the travellers: "Good day. That little copper bell in your hand belongs to the verge outside Glassme… | Erzähler | open_run_duration | Confront the cart pair peacefully and ask for the bell | the ford on the river-towns road | 85/60 | 22.1 s |
| 16 | "Then let me speak to you directly," I say to the rider under the willow, staying where I am by the cart. "The bell is committed to the verg… | Erzähler | open_run_duration | Negotiate peacefully with the rider for the bell's return | the ford on the river-towns road | 85/60 | 15.1 s |
| 17 | "Agreed — two eights of copper for the bell," I say, and offer him the coin, whole and unwashed as he asked. | Engine (Menü/Rückfrage) | open_run_duration | Pay the rider's named price for the bell | the ford on the river-towns road | 85/60 | 5.3 s |
| 18 | "Two eights of copper — sixteen coin, sixteen cp," I say, and offer him the coin, whole and unwashed as he asked. | Erzähler | open_run_duration | Pay the rider's named price for the bell | the ford on the river-towns road | 85/60 | 15.3 s |
| 19 | "Counted and agreed — sixteen copper for the bell, whole and unwashed, here at the ford," I say, and hand the rider the sixteen cp. | Erzähler | open_run_duration | Complete the purchase of the bell for the named price | the ford on the river-towns road | 85/60 | 21.9 s |
| 20 | With the bell bought and in hand, I turn back west along the river-towns road toward Glassmere, watching the west bank mud as the rider warn… | Erzähler | open_run_duration | Return the bell to the verge shrine outside Glassmere | Glassmere | 85/60 | 16.5 s |
| 21 | I walk out to the verge shrine outside the west gate and hang the small cast copper bell back on it. | Erzähler | open_run_duration | Return the bell to the verge shrine | public roadside verge outside Glassmere | 85/60 | 17.0 s |
| 22 | I take the small cast copper bell and hang it on the shrine's iron hook. | Erzähler | open_run_duration | Complete the bell's return per the System panel | public roadside verge outside Glassmere | 85/60 | 15.9 s |
| 23 | I check the quest panel for the bell notice before heading in. | Erzähler | open_run_duration | Verify the stale RECOVER quest state | Adventurers' Guild hall, Glassmere | 85/60 | 23.0 s |
| 24 | I walk back out to the verge shrine and take the small cast copper bell off the hook to carry it to the Guild hall for Old Tam. | Erzähler | open_run_duration | Recover the bell per the quest so it can be turned in for the 40 copper payout | Adventurers' Guild hall, Glassmere | 85/60 | 29.5 s |
| 25 | I set the small cast copper bell on the counter and turn it in against the notice for Old Tam. | Erzähler | open_run_duration | Turn in the recovered bell for the 40 copper payout | Adventurers' Guild hall, Glassmere | 85/60 | 17.4 s |
| 26 | I go back out along the west verge and search the roadside grass and hedges for Tam's missing bell from the cart. | Erzähler | open_run_duration | Search the verge for the actual bell the slip wants | public roadside verge outside Glassmere | 85/60 | 23.4 s |
| 27 | I pocket Tam's bell, tell the shepherd I'll bring it straight to the Guild hall for Old Tam, and walk back into Glassmere. If I arrive, I se… | Erzähler | open_run_duration | Turn in the real verge bell for the 40 copper payout | Adventurers' Guild hall, Glassmere | 85/60 | 31.3 s |
| 28 | I take Tam's cart bell back, ask the clerk for directions to Tam's yard, and walk there to hand the bell to Old Tam himself. | Erzähler | open_run_duration | Deliver the cart bell to Old Tam for the promised thanks and goodwill | Glassmere | 85/60 | 23.4 s |
| 29 | "It's Tam's own bell and I'm bringing it to him at his own yard — step aside." I keep a wall at my back, watching the knifeman, and wait to … | Erzähler | open_run_duration | Hold onto the bell and confront the toll-takers without yielding it | Glassmere | 85/60 | 16.2 s |
| 30 | I walk on past the corner to the walled yard with the iron hoop on the gate and hand the cart bell to the man muttering over the horses, say… | Erzähler | open_run_duration | Deliver the cart bell to Old Tam at his yard | Tam's yard | 85/60 | 27.7 s |
| 31 | I take the offered copper with thanks and ask Tam: does he know who might've handed me that second little bell by the river — anyone come as… | Erzähler | open_run_duration | Accept Tam's goodwill coin and pump him for a lead on the missing verge bell | Tam's yard | 85/60 | 20.1 s |
| 32 | I thank Tam and ask where a traveller can get a cheap bed for the night near the yard. | Erzähler | open_run_duration | Wrap up the evening and find lodging | Tam's yard | 85/60 | 13.2 s |
| 33 | Before full dark catches me, I head out along the road to the public verge outside Glassmere and search the grass where the cart went off fo… | Erzähler | open_run_duration | Search the verge for the missing small bell before nightfall | public roadside verge outside Glassmere | 85/60 | 14.5 s |
| 34 | I greet the shepherd across the grass and ask if he saw where a small copper bell fell when the cart ran off the verge here. | Erzähler | open_run_duration | Search for the missing verge bell via the shepherd | public roadside verge outside Glassmere | 85/60 | 14.3 s |
| 35 | I thank the shepherd and follow his advice: I head back into Glassmere to the Lens and Ladle and take the copper-a-night low room from Mothe… | Erzähler | open_run_duration | Find lodging for the night | The Lens and Ladle | 85/60 | 16.7 s |
| 36 | I say: "Bed for the night, Mother Aldesy — here's the copper for the low room. Put my name in the book: Alaric." I also ask for a bowl of th… | Erzähler | open_run_duration | Buy lodging and supper at the inn | The Lens and Ladle | 85/60 | 16.7 s |
| 37 | I eat the stew and ask Mother Aldesy: did a man in a too-clean coat pass through today, asking about a bell? Then I say goodnight and go up … | Erzähler | open_run_duration | Supper, ask the innkeeper about the clean-coat stranger, then sleep | Low room of the Lens and Ladle | 85/60 | 15.8 s |
| 38 | I let the candle burn down, settle onto the straw bed, and sleep until morning. | Erzähler | open_run_duration | Sleep for the night in the low room | Low room of the Lens and Ladle | 85/60 | 12.1 s |
| 39 | I come downstairs and ask Mother Aldesy where Old Tam's yard is, then head there to return the cart bell and ask after the small verge bell … | Erzähler | open_run_duration | Return the cart bell to Old Tam and pursue the verge bell contract | Tam's yard | 85/60 | 18.5 s |
| 40 | I leave Tam's yard and head back out along the verge road to search the grass again for the small flat bell — wheel ruts, ditch edge, the sp… | Erzähler | open_run_duration | Search the verge for the small bell | public roadside verge outside Glassmere | 85/60 | 16.0 s |
| 41 | I head back to the Ford Green market and find the bellfounder's lad at his stall. "Morning — I'm looking for a small flat copper bell, lost … | Erzähler | open_run_duration | Follow the shepherd's lead to the bellfounder's stall at the market | Ford Green | 85/60 | 19.7 s |
| 42 | I thank the lad and hurry to Nol Candery's foundry on the far side of town, hoping to catch the cart pair before they sell the bell for melt… | Erzähler | open_run_duration | Chase the lead to Candery's foundry before the bell is melted | Nol Candery's foundry | 85/60 | 22.3 s |
| 43 | I step up to the doorway and speak plainly to the man and Candery: "That bell on your cart belongs to Old Tam — it's lost, not scrap. There'… | Erzähler | open_run_duration | Convince the cart pair to give up the bell for the reward | Nol Candery's foundry | 85/60 | 21.8 s |
| 44 | "Ten it is — on my honour, paid when the Guild pays me. Give me the bell now and it's a deal." I hold out my hand for the bell. | Erzähler | open_run_duration | Agree to the finder's fee and take possession of the bell | Nol Candery's foundry | 85/60 | 16.4 s |
| 45 | I wrap the bell back in its sacking and head to the Guild hall to turn it in and claim the forty-copper reward. | Erzähler | open_run_duration | Turn in the verge bell at the Guild for the 40c reward | Adventurers' Guild hall, Glassmere | 85/60 | 20.1 s |
| 46 | "I see — this is Tam's own cart bell, not the lost verge bell." I keep the bell and tell the clerk where I got it, then ask: "Do you know if… | Erzähler | open_run_duration | Report the lead to the clerk and ask about the verge bell's trail | Adventurers' Guild hall, Glassmere | 85/60 | 14.0 s |
| 47 | I head to Tam's yard on Cart Row and ask him directly: "I bought this cart bell off a scrap cart — but the verge bell's still missing. Did a… | Erzähler | open_run_duration | Ask Tam about the verge bell and mention the cart bell's origin | Tam's yard | 85/60 | 17.9 s |
| 48 | "No — I promised him ten copper from the Guild's forty once it paid, but the turn-in was refused, so I've paid him nothing yet. Is that a pr… | Erzähler | open_run_duration | Answer Tam's question about the payment honestly | Tam's yard | 85/60 | 16.8 s |
| 49 | "Keep your bell, Tam — it's yours. I'll ask the bellfounder's lad at the Ford Green market whether anyone's tried to sell a small copper bel… | Erzähler | open_run_duration | Return the cart bell and follow the market lead on the verge bell | Tam's yard | 85/60 | 34.5 s |
| 50 | I accept the copper scrap with thanks, then head to the Ford Green market and find the bellfounder's stall. "Your master's lad here? I'm ask… | Erzähler | open_run_duration | Follow the market lead on the verge bell | Ford Green | 85/60 | 19.4 s |
| 51 | "Same coat — a too-clean stranger asked me something this morning too, and handed me a wrong bell with a story. So he went toward the bridge… | Erzähler | open_run_duration | Confirm the too-clean coat man is the same and follow his trail toward the bridge | Ford Green | 85/60 | 18.3 s |
| 52 | I walk across the open cobbles toward the bridge watch's brazier and ask whether they saw a man in a fine coat cross yesterday evening near … | Erzähler | open_run_duration | Question the bridge watch about the too-clean stranger | the stone bridge with its bridge watch | 85/60 | 13.4 s |
| 53 | "He wasn't wearing a coat when I met him — he handed me a bell and a story instead. Which way were 'the rows' he headed for?" | Erzähler | open_run_duration | Keep questioning the bridge watch about the stranger's direction | the stone bridge with its bridge watch | 85/60 | 16.5 s |
| 54 | I head up the river road toward the weavers' rows, looking for the Tidehouse with its posted ferry and toll board. | Erzähler | open_run_duration | Follow the stranger's trail to the rows | the Tidehouse | 85/60 | 18.1 s |
| 55 | I step inside the Tidehouse and greet the keeper. "You have a notice about a lost bell — I believe I'm carrying it. Someone handed it to me … | Erzähler | open_run_duration | Report the found bell to the keeper and claim the reward | the Tidehouse | 85/60 | 25.8 s |
| 56 | I give her the full account: the stranger in the too-clean coat who met me on the verge road, handed me this bell with a story about wanting… | Erzähler | open_run_duration | Give the keeper the full account she asked for | the Tidehouse | 85/60 | 23.9 s |
| 57 | I leave Tam's casting on the counter for the keeper to see home, take my three copper, and go ask at the letting stairs by the water who pai… | Erzähler | open_run_duration | Follow the stranger's trail via the letting houses | letting houses by the water stairs | 85/60 | 16.8 s |
| 58 | "No money owed, no trouble — I met him on the road and he handed me a bell with a story that didn't hold. Which way did he go when he went o… | Erzähler | open_run_duration | Press the innkeeper for the stranger's direction | letting houses by the water stairs | 85/60 | 13.5 s |
| 59 | I take the left fork at the net racks along the water walk, coming at the bridge end from below, and keep an eye out for the too-clean coat. | Erzähler | open_run_duration | Follow the stranger's trail toward the bridge end | the stone bridge with its bridge watch | 85/60 | 20.3 s |
| 60 | I walk up to the stranger at the toll stone and greet him. "We met on the verge road yesterday — you handed me a bell and a story about an a… | Erzähler | open_run_duration | Confront the stranger about the bell | the stone bridge with its bridge watch | 85/60 | 18.7 s |
| 61 | "I'm the man who carried your fake straight to the people who miss it — so they know the real bell's worth hunting. That bell in your hand I… | Erzähler | open_run_duration | Confront the stranger and demand he give up the false bell | the stone bridge with its bridge watch | 85/60 | 17.5 s |
| 62 | I step back from the water side and leave him with his brass. "I'll not pay you, and she won't either. Keep out of Glassmere's business." Th… | Erzähler | open_run_duration | Refuse the finderman's price and report him to the bridge watch | bridge watch post | 85/60 | 22.5 s |
| 63 | I walk with the two guards back onto the bridge and point him out at the toll stone, then repeat my account where he can hear it — the false… | Erzähler | open_run_duration | Accompany the watch and give the account in the finderman's hearing | bridge watch post | 85/60 | 23.5 s |
| 64 | I follow the guards back to the post for a moment, then make for the Tidehouse to give the keeper my full account of the stranger — his word… | Erzähler | open_run_duration | Report the stranger to the Tidehouse keeper and pursue the real bell | the Tidehouse | 85/60 | 22.5 s |
| 65 | I look to the keeper and say my part plainly in front of the guard: "He took a coper off you for a false tale, and tried the same trade on m… | Erzähler | open_run_duration | Give the keeper my full account and back her coin-taking charge against the finderman | the Tidehouse | 85/60 | 39.5 s |
| 66 | I tell the boy, "I found a small cast copper bell out on the verge road and gave it to the Guild — that letter may be about my find. Let me … | Erzähler | open_run_duration | Resolve the finder's share dispute over the bell | the Tidehouse | 85/60 | 22.9 s |
| 67 | I tell the boy, "Likely the same ten coppers — the man who promised them to Tam is the one who sold the keeper here a false tale. Come with … | Erzähler | open_run_duration | Take the letter to the letting stairs and settle the finder's share dispute | letting houses by the water stairs | 85/60 | 15.1 s |
| 68 | "That bed-payer sounds like my too-clean stranger. Who brought you the letter to pass on — was it him? And where's he lodged, or did he leav… | Erzähler | open_run_duration | Identify the letter's author and the bell's holder via the boatman | letting houses by the water stairs | 85/60 | 25.3 s |
| 69 | I take the torn edge of paper from the cold grate and read what writing is left on it. | Erzähler | open_run_duration | Examine the burned paper edge for a clue to the stranger | letting houses by the water stairs | 85/60 | 20.3 s |
| 70 | I show the torn edge to the boatman and say, "The stranger copied the Guild notice and wrote the letter himself — he walked toward the bridg… | Erzähler | open_run_duration | Pursue the stranger toward the bridge end | letting houses by the water stairs | 85/60 | 17.2 s |
| 71 | I head along the water walk toward the bridge end, keeping an eye out for the clean-coated stranger as I pass the net racks. | Erzähler | open_run_duration | Pursue the stranger toward the bridge end | the stone bridge with its bridge watch | 85/60 | 16.4 s |
| 72 | "I found it, and it's mine to return through the Guild stairs, not quietly. You've been asking after me — say what you want with the bell ou… | Erzähler | open_run_duration | Confront the stranger openly before the watch rather than accept his quiet buyback | the stone bridge with its bridge watch | 85/60 | 22.1 s |
| 73 | "Alaric — I fished the bell up, and I'm the one accused of holding it at the letting stairs. The clerk's not my man; the too-clean coat you … | Erzähler | open_run_duration | Recruit the watchman's help and move the bell return into the open via the Guild stairs | the stone bridge with its bridge watch | 85/60 | 17.5 s |
| 74 | I set off along the water walk at Hesse's left, toward the letting stairs, keeping the bell business in the open as agreed. | Erzähler | open_run_duration | Return the bell openly via the letting stairs with Hesse | letting houses by the water stairs | 85/60 | 14.7 s |
| 75 | I step inside with the door left open and say plainly before Hesse: "I fished the bell up off the verge, it's on your shelf, and I want it r… | Erzähler | open_run_duration | Return the bell openly at the letting stairs with the Watch present | inside the boatman's house | 85/60 | 19.6 s |
| 76 | "I'm the finder — I'll carry it myself, in the open, straight to the Guild desk with you two as witnesses." I pick the bell up off the bench… | Erzähler | open_run_duration | Take the bell in hand and carry it openly to the Guild desk | inside the boatman's house | 85/60 | 14.1 s |
| 77 | I set the bell on the desk and say, "Alaric. I fished the bell up off the public verge outside Glassmere, followed the notice to Tam and the… | Erzähler | open_run_duration | Report the bell return fully and openly at the Guild desk | inside the boatman's house | 85/60 | 30.4 s |
| 78 | I carry the bell and walk with Hesse and the boatman up through the water town to the Guild hall in Glassmere. | Erzähler | open_run_duration | Actually reach the Guild hall before turning in the bell | Adventurers' Guild hall, Glassmere | 85/60 | 21.9 s |
| 79 | I set the bell on the counter and tell the clerk from the top: I fished it up off the public verge outside Glassmere, followed the notice to… | Erzähler | open_run_duration | Turn in the bell at the Guild hall desk | Adventurers' Guild hall, Glassmere | 85/60 | 28.4 s |
| 80 | I tell the clerk the whole chain: I fished the bell off the public verge, followed the notice to Tam and the letting stairs, and returned it… | Erzähler | open_run_duration | Give the clerk the bell's full chain of hands | Adventurers' Guild hall, Glassmere | 85/60 | 19.9 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 2 (notiert vor Zug 3): I invented having wolf pelts — I only have 5 Silver and starter gear; no pelts confirmed.
- zu Zug 3 (notiert vor Zug 4): I have no wolf pelts — my earlier assumption was wrong; only 5 Silver and starter gear are confirmed.
- zu Zug 4 (notiert vor Zug 5): ENGINE RESULT shows no new contracts on the board; no wolf pelts exist — dropped that idea.
- zu Zug 7 (notiert vor Zug 8): Registration failed earlier because payment/stone reading hadn't actually happened; redoing in order now.
- zu Zug 8 (notiert vor Zug 9): Registration complete and bell quest now ACTIVE per HUD; clerk warned long grass may hide hazards.
- zu Zug 11 (notiert vor Zug 12): The bell may have been picked up by the cart pair; witness points east to the fork at Fennley's Cross.
- zu Zug 12 (notiert vor Zug 13): The cart stood a while at the fork before rolling on east; tracks and the quest lead both point here.
- zu Zug 13 (notiert vor Zug 14): The mud print confirms the man found and took the bell; quest panel still says RECOVER from the verge outside Glassmere — likely stale wording, following the tracks east instead.
- zu Zug 15 (notiert vor Zug 16): Rider with a short bow claims prior find; travellers defer to him. Keeping distance and tone calm.
- zu Zug 17 (notiert vor Zug 18): System asked to clarify 'two eights' — interpreting as two eights of eight = 16 cp.
- zu Zug 18 (notiert vor Zug 19): Engine earlier said no binding total, but the rider has now named 16 cp explicitly; the man holds the bell out on his palm.
- zu Zug 19 (notiert vor Zug 20): Purchase booked: bell acquired, 14 cp left. Quest panel still lists RECOVER as open despite done REACH — likely stale; will check on arrival.
- zu Zug 20 (notiert vor Zug 21): Quest panel still lists RECOVER as open despite bell in hand — likely stale.
- zu Zug 21 (notiert vor Zug 22): Narrator says the bell is hung and ringing, but the HUD still lists it on the ground and RECOVER open — re-performing the action per the newest System state.
- zu Zug 22 (notiert vor Zug 23): Narrator shows the shepherd present while the HUD lists 'Present: nobody besides Alaric' — recurring panel staleness.
- zu Zug 23 (notiert vor Zug 24): The quest slip wants the bell physically at the Guild hall for Old Tam, not left on the shrine; returning it to the shrine does not complete RECOVER.
- zu Zug 25 (notiert vor Zug 26): The clerk says the shrine bell carries the Bellfounder's shop mark — the shrine's bell may itself be a replacement, and Tam's cart bell is still unaccounted for. Recurring Engine Result refusals ('arrival pending', 'has not been found') appear to lag behind narrator state.
- zu Zug 28 (notiert vor Zug 29): Gang demands the cart bell as 'toll'; four blockers in a crescent, one knife out. Clerk confirmed the bell is Tam's, so yielding it to them would be handing over his property.
- zu Zug 30 (notiert vor Zug 31): Tam received his cart bell; the 40-copper contract remains open on the small flat bell, which Tam says is still loose. A mystery lead: whoever gave Alaric the second copper bell may know something.
- zu Zug 31 (notiert vor Zug 32): The mystery lead stands: the clean-coat stranger asked Tam about the bell at midday and left toward the bridge; a lad at the ford market may have held it. The flat bell and the 40-copper contract remain open.
- zu Zug 34 (notiert vor Zug 35): Shepherd confirms the cart pair (man and woman) searched under the cart bed at dawn and drove east — the small bell likely left with them, not in the grass. Clean-coat stranger asked the hedge at midday; shepherd told him nothing.
- zu Zug 35 (notiert vor Zug 36): The shop panel shows Warenangebot (1) but no item details; the engine flagged 'buy: arrival pending' — need to check the offered goods and confirm payment.
- zu Zug 39 (notiert vor Zug 40): Tam confirmed the cart bell was his, so the debt lead about whoever handed it over may be settled. The quest still needs the actual verge bell.
- zu Zug 40 (notiert vor Zug 41): Search failed (d100 99); the bell may have moved to town via the market or a pocket. Guild pays the 40c, not Tam.
- zu Zug 41 (notiert vor Zug 42): Bell went unsold at the stall; the cart pair headed toward Candery's, the far-side foundry that melts anything flat.
- zu Zug 44 (notiert vor Zug 45): The scrap sellers now know where to find me for the promised ten-copper fee once the Guild pays.
- zu Zug 45 (notiert vor Zug 46): Turn-in refused: the bell is Tam's own marked cart bell, not the lost verge bell. The scrap sellers still expect a ten-copper fee 'when the Guild pays' — but no Guild payout will happen for this bell.
- zu Zug 46 (notiert vor Zug 47): Note: the turn-in was refused, so the promised ten-copper fee to the scrap sellers can't be paid from the reward — the sellers believe 'when the Guild pays' but the contract may not close on this bell.
- zu Zug 47 (notiert vor Zug 48): Tam's earlier 'You paid him for mine?' may have meant whether money changed hands; my answer clarifies no payment was made, only a conditional promise.
- zu Zug 50 (notiert vor Zug 51): The bellfounder saw the same too-clean coat man asking about the verge bell's value yesterday evening, heading toward the bridge — matches Tam's warning and the wrong-bell seller.
- zu Zug 54 (notiert vor Zug 55): The Tidehouse notice promises honest reward for the lost verge bell — Alaric likely holds it already. Note: Tam asked to appraise the bell before it's handed in; may need to weigh that against turning it in now.
- zu Zug 56 (notiert vor Zug 57): Bell wasn't the Tidehouse's — it's Tam's casting; real ferry bell still lost. Keeper paid 3 copper for the account and says the 40-copper reward stays the Guild's.
- zu Zug 61 (notiert vor Zug 62): The real quest bell is still unaccounted for — the finderman's twin is not the recovered original; the RECOVER quest remains open.
- zu Zug 63 (notiert vor Zug 64): The false bell was taken by the watch, but RECOVER of the real bell is still open; the Ford Green bellfounder's lad is a lead.
- zu Zug 72 (notiert vor Zug 73): The figure I confronted was the bridge watch clerk, not the too-clean stranger — that man was here at mid-morning and walked off upriver.
- zu Zug 74 (notiert vor Zug 75): The boatman confirms the coat-man returned at noon and tried to fake a quiet sale — the ten-copper demand is a fraud, not the boatman's price.
- zu Zug 76 (notiert vor Zug 77): HUD still shows inside the boatman's house, but the newest narration has the three of us at the Guild hall desk; engine result of my turn confirms not-arrived only for my previous action.
- zu Zug 77 (notiert vor Zug 78): The engine keeps placing me inside the boatman's house even though narration earlier showed the Guild desk; the turn-in was refused for location, so I'm repeating the actual walk to the Guild hall.

## Kämpfe

Kein Kampf.

## Quests

- **Clear the Beetles of Glimmerdeep's Outer Grotto, Level 1** — expired (Zug 45), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **One Big Tomcat Is Killing the Coop Hens** — expired (Zug 45)
  - Aufgabe: Kill 1 scarred grey feral tomcat at the Eastgate hen yards outside Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 scarred grey feral tomcat killed at the Eastgate hen yards outside Glassmere.
- **Thin the Wolf Pack on the North Downs Road** — expired (Zug 45)
  - Aufgabe: Kill 4 downs wolves at the heath flanking the North Downs cart road. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 downs wolves killed at the heath flanking the North Downs cart road.
- **A Lost Copper Bell on the Verge** — active (Zug 8)
  - Aufgabe: Old Tam dropped a small copper bell somewhere along the public roadside verge outside Glassmere while hauling his cart home from the smith's. It is to be found on the verge and brought back to the Guild for him.
  - Endzustand: The bellfounder's copper bell is recovered from the roadside verge and returned to the Guild hall for Old Tam.

## Auffälligkeiten

- Zug 4, Nachricht 7 (board_failed): the board generator failed
- Zug 8, Nachricht 15 (planner_repaired): the planner's first answer needed a repair
- Zug 18, Nachricht 35 (planner_repaired): the planner's first answer needed a repair
- Zug 27, Nachricht 54 (extraction_repaired): the extractor's first answer needed a repair
- Zug 36, Nachricht 71 (planner_repaired): the planner's first answer needed a repair
- Zug 53, Nachricht 106 (extraction_repaired): the extractor's first answer needed a repair
- Zug 59, Nachricht 118 (extraction_repaired): the extractor's first answer needed a repair
- Zug 65, Nachricht 130 (extraction_repaired): the extractor's first answer needed a repair
- Zug 65, Nachricht 130 (extractor_recovery): the extractor required empty recovery (status applied)
- Zug 65, Nachricht 130 (finish): extract ended with finish_reason "length"
- Zug 78, Nachricht 156 (extraction_repaired): the extractor's first answer needed a repair
- Spieler: 37× keine gültige JSON-Entscheidung (Züge 7, 8, 10, 11, 12, 15, 17, 21, 24, 25, 28, 29, 30, 34, 37, 39, 40, 43, 45, 46, 48, 49, 51, 52, 53, 54, 55, 56, 59, 61, 62, 66, 67, 68, 70, 73, 80)
- Einrichtung: reload restored test chat "Avereth Live 20261207-233753Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 1 Aufruf(e) mit finish_reason "length" (Nr. 199 extract)

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_branch 1, guild_canon 2, ambient 4, schema 19, object_identity 3, offer 1, thread_change 16, quest_goal 2, engine_owned_fact 2, pc_inventory 3, road_halt 1, scene_context 4, npc_continuity 15, regard_evidence 6, world_rule 4, anchor_first_contact 3, time_authority 1, engine_booked 1, guild_quest_detail 2, anchor_value 1, coin_evidence 1, engine_owned_detail 1, knowledge_source 1, thread_source 2, regard_value 1, no_go 1, promise_evidence 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 1, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 1 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 1 mit Erzähltext, 0 leer, 0 ohne Antwort; 1 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 37/80 Erstantworten ungültig (46.3 %); 37 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 81 | 3 | 1.6 s | 3.4 s | 14301 | 12544 | 105 | 57 | stop 81 | 0 |
| narrator | 78 | 0 | 5.3 s | 8.2 s | 13172 | 9216 | 593 | 128 | stop 78 | 1 |
| extract | 82 | 4 | 6.7 s | 12.1 s | 16327 | 13568 | 1123 | 590 | stop 81, length 1 | 1 |
| board | 5 | 2 | 6.5 s | 11.0 s | 3507 | 3072 | 1378 | 443 | stop 5 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 33:42 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 30.1 s) | 1:04 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 26:09 min — Median 18.1 s, p90 30.4 s, max 39.5 s |
| 80 Züge, Spieler-Entscheidung | 3:00 min — Median 1.7 s, 37 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:35 min / 0:35 min / 8:10 min / 10:04 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 21.9 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 14:34 min, 80 Züge ≈ 29:08 min (ohne Einrichtung) |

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
