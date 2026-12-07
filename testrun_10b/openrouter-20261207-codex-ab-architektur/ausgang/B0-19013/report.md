# Avereth Live-Test 20261207-143053Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Warrior: a practical traveller who likes dependable companions and wants to repay an early kindness.
- **Züge:** 80 · **Dauer:** 32:54 min · **LLM-Aufrufe der Engine/des Erzählers:** 227
- **Beobachtete Abdeckung:** 14 unterschiedliche gebuchte Reiseziele · 3 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 3 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 12
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | e195a1cf7307 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs |
| SillyTavern | 1.19.1 (/workspace/av287-host/SillyTavern), isolierte Instanz auf Port 8133, Start 12.7 s |
| Browser | chromium 156.0.8078.79 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/B0-19013/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/B0-19013/api/v1/models: 428 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-143053Z-roadside_livelihood“, Seed 19013 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Warrior as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select Warrior class in the creation menu | public roadside verge outside Glassmere | 80/60 | 2.9 s |
| 2 | I pick Heavy Slash and Guard as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation with two legal starter skills | public roadside verge outside Glassmere | 85/60 | 2.6 s |
| 3 | I walk into Glassmere and head for the Adventurers' Guild to look for work. | Erzähler | open_run_duration | Find the Guild and a first job | Adventurers' Guild hall, Glassmere | 85/60 | 53.9 s |
| 4 | I approach the notice board and read the posted contracts. | Erzähler | open_run_duration | Find a first job at the Guild board | Adventurers' Guild hall, Glassmere | 85/60 | 18.5 s |
| 5 | I accept the mill arthropod culling contract and the Overseer's Seal recovery contract at the Guild counter. | Erzähler | open_run_duration | Take the two level-1 novice contracts to earn first coin and check whether both can be don… | Adventurers' Guild hall, Glassmere | 85/60 | 18.5 s |
| 6 | Yes, I'll register. Here's the two silver fee. | Erzähler | open_run_duration | Pay Guild registration, then accept the two contracts | Adventurers' Guild hall, Glassmere | 85/60 | 18.7 s |
| 7 | I place two silver in the clerk's open hand. | Erzähler | open_run_duration | Pay the registration fee so contracts can be accepted | Adventurers' Guild hall, Glassmere | 85/60 | 14.8 s |
| 8 | "Both of them, please — the mill cull and the seal recovery." I take the pressed plate. | Erzähler | open_run_duration | Get both contracts stamped active under my new Guild mark | Adventurers' Guild hall, Glassmere | 85/60 | 14.3 s |
| 9 | I thank the clerk and head south down the river road to the mill to find the miller. | Erzähler | open_run_duration | Start the mill cull contract | the river mill below Glassmere | 85/60 | 16.4 s |
| 10 | I ready my sword by the door and tell the miller: "Lift the plank — I'll take it as it comes out." | Erzähler | open_run_duration | Fight the arthropod at the door to complete the cull contract | the river mill below Glassmere | 85/60 | 10.9 s |
| 11 | I strike at the arthropod's pale shell seam with my sword. | Erzähler | open_run_duration | Fight the arthropod to complete the cull | the river mill below Glassmere | 85/60 | 8.7 s |
| 12 | I close the body-length and engage the arthropod, striking at its pale shell seam. | Erzähler | open_run_duration | Move into melee range and attack | the river mill below Glassmere | 83/60 | 12.8 s |
| 13 | I bring my sword down again in a Heavy Slash on the pale seam to finish it. | Erzähler | open_run_duration | Kill the arthropod and complete the mill cull | the river mill below Glassmere | 83/60 | 12.7 s |
| 14 | I wipe the blade on the gravel, pocket the chitin plate, and follow the miller inside. "Just what the Guild contract pays, and a drink of wa… | Erzähler | open_run_duration | Collect loot, accept miller's hospitality, then prepare to turn in the cull and pursue the… | mill kitchen | 83/60 | 28.1 s |
| 15 | I thank the miller, finish the water, and head back up the river road to Glassmere to turn in the cull contract at the Guild hall. | Erzähler | open_run_duration | Turn in the completed cull contract at the Guild | Adventurers' Guild hall, Glassmere | 83/60 | 19.7 s |
| 16 | #assign STR 2 WIL 2 VIT 1 | System (Befehl) | open_run_duration | Spend level-up points on a sturdy fighter profile | Adventurers' Guild hall, Glassmere | 83/60 | 2.7 s |
| 17 | I tell the clerk the milestone job is next, then set out along the old survey road past the paving toward the old verge milestone, keeping a… | Erzähler | open_run_duration | Head out to the verge milestone to pursue the seal quest | old verge milestone | 83/62 | 12.7 s |
| 18 | I search the pressed patch of grass around the milestone's base for the seal, then examine the scratched socket and the verdigris face for a… | Erzähler | open_run_duration | Recover the brass surveying seal | old verge milestone | 83/62 | 26.3 s |
| 19 | I pick up the brass surveying seal and pocket it, then trace the strange angular characters near the socket once more before trying to press… | Erzähler | open_run_duration | Recover the seal and investigate the milestone socket | old verge milestone | 83/62 | 68.8 s |
| 20 | I take out my knife and carefully cut the curled lip of brass away from the socket's rim, then press the seal in again. | Erzähler | open_run_duration | Trim the bent socket rim and seat the seal | old verge milestone | 83/62 | 20.5 s |
| 21 | The socket won't take the seal flush and the Guild only wants it recovered, so I pocket the seal and head back along the survey road to the … | Erzähler | open_run_duration | Turn in the recovered seal at the Guild hall | Adventurers' Guild hall, Glassmere | 83/65 | 19.2 s |
| 22 | "There's something worth mentioning — angular, tally-like characters cut into the brass beside the socket, and fresh pry marks where someone… | Erzähler | open_run_duration | Report the socket findings to the clerk | Adventurers' Guild hall, Glassmere | 83/65 | 10.8 s |
| 23 | "That's all for now — thank you." I go to the board and read the posted contracts. | Erzähler | open_run_duration | Look for the next job at the Guild board | Adventurers' Guild hall, Glassmere | 83/65 | 17.6 s |
| 24 | The wolf and serpent notices both warn of animals above my level, so I'll deal with the miller's trapped arthropod first. I head back to the… | Erzähler | open_run_duration | Handle the miller's grain-room pest before taking riskier contracts | the river mill below Glassmere | 83/68 | 21.6 s |
| 25 | I knock on the miller's door and say I've come about the creature in his grain room, asking how he'd like it handled. | Erzähler | open_run_duration | Speak with the miller about the trapped arthropod | the river mill below Glassmere | 83/68 | 20.1 s |
| 26 | I apologize — you're right, I already handled it this morning. But I just heard a scraping click behind the barred side door, so before I le… | Erzähler | open_run_duration | Investigate the click behind the grain-room door | the river mill below Glassmere | 83/68 | 40.8 s |
| 27 | I call back to the miller that it's no cat — something big is still in the grain room. I ask him and his wife to keep clear, then lift the b… | Erzähler | open_run_duration | Deal with the surviving arthropod behind the barred door | the river mill below Glassmere | 83/68 | 33.2 s |
| 28 | I grip my staff and strike at the arthropod's head as soon as it steps through the doorway. | Erzähler | open_run_duration | Engage the bigger arthropod | the river mill below Glassmere | 77/68 | 18.0 s |
| 29 | I finish it with a Heavy Slash aimed at the cracked joint behind its head. | Erzähler | open_run_duration | Kill the wounded arthropod | the river mill below Glassmere | 77/68 | 26.5 s |
| 30 | #assign STR 3 VIT 2 | System (Befehl) | open_run_duration | Spend level-up points as a warrior | the river mill below Glassmere | 77/68 | 3.0 s |
| 31 | I call back that it's dead — that's the second adult plus the big young one this morning. I ask the miller what he means about the river rac… | Erzähler | open_run_duration | Report the kill, follow the mystery lead, and recover from the bites | the river mill below Glassmere | 77/68 | 22.2 s |
| 32 | I go inside with the miller and his wife, let her bind my bites, and ask him over the fire: did anything change upstream before the humming … | Erzähler | open_run_duration | Recover at the mill and follow the mystery lead | mill kitchen | 77/68 | 22.5 s |
| 33 | I thank the miller's wife for the binding and eat the ham and bread, then ask the miller to walk the head of the race with me now while ther… | Erzähler | open_run_duration | Investigate the upstream race before returning to Glassmere | mill kitchen | 77/68 | 16.7 s |
| 34 | I grab my staff and set out with the miller upstream along the race toward the head of the cutting, letting him set the pace on his bad leg … | Erzähler | open_run_duration | Investigate the stopped wheel and race upstream | head of the cutting | 77/68 | 34.7 s |
| 35 | I peer down into the dark hole at the trash-rack's foot from a safe distance, looking for what's causing the suction — and keep well clear o… | Erzähler | open_run_duration | Investigate the draining hole | head of the cutting | 77/68 | 25.6 s |
| 36 | I tell the miller and Wethered the grating was torn open from the inside and the green light is something alive, and say we should block the… | Erzähler | open_run_duration | Report the torn culvert and propose blocking the mouth before dark | head of the cutting | 77/68 | 16.8 s |
| 37 | I tell them to stone it first while the water's low — if the light comes back it can come back behind a blocked mouth. I ask Wethered to bri… | Erzähler | open_run_duration | Begin blocking the culvert mouth with boulders | head of the cutting | 77/68 | 14.1 s |
| 38 | I keep my shoulder into the fourth boulder and tell them to finish the job — something's knocking stone in there, and I'd rather it stayed b… | Erzähler | open_run_duration | Continue blocking the culvert mouth despite the knocking | head of the cutting | 77/68 | 16.5 s |
| 39 | I keep rolling stones with them until the culvert mouth is fully sealed, then step well back and watch the wall for any movement. | Erzähler | open_run_duration | Finish blocking the culvert and confirm the creature is contained | head of the cutting | 77/68 | 14.9 s |
| 40 | I tell the miller the wheel won't turn while the water backs on our dam, so the block was the price — and ask Wethered what he wants done ab… | Erzähler | open_run_duration | Secure the millers' trust and plan the follow-up on the creature | head of the cutting | 77/68 | 16.2 s |
| 41 | I point out the tracks to Wethered and the miller — the thing walked across open pasture toward the field and back, so there must be another… | Erzähler | open_run_duration | Report the second exit tracks and ask about other openings | head of the cutting | 77/68 | 25.8 s |
| 42 | "I'll walk down to the second weir at first light and tell you what I see at the grate — light or no light. Where can I sleep tonight, and w… | Erzähler | open_run_duration | Accept Wethered's errand for the morning and arrange lodging and pay | head of the cutting | 77/68 | 24.4 s |
| 43 | I follow Wethered up the lane to the farm, take the spare cot over the dairy, and share the bacon-and-greens supper. | Erzähler | open_run_duration | Accept the offered lodging and settle in for the night | the miller's farm | 77/68 | 26.2 s |
| 44 | I take the lantern at the gate, let myself into the dairy, climb to the cot over it, and sleep until first light. | Erzähler | open_run_duration | Settle into the offered lodging and rest before the dawn errand | the cot over the dairy | 77/68 | 29.7 s |
| 45 | I eat the cold supper and small beer, then climb into the cot and sleep until first light. | Erzähler | open_run_duration | Sleep at the farm to recover and keep the dawn errand | the cot over the dairy | 110/68 | 14.1 s |
| 46 | I take the lantern, go down the stairs past the dog, out the gate, and walk down the lane to the second weir to examine the grate at first l… | Erzähler | open_run_duration | Perform the dawn errand at the second weir grate | the second weir culvert | 110/68 | 17.6 s |
| 47 | I walk back up the lane to the farm and tell Wethered plainly: the second grate is torn open just like the first — three bars peeled back — … | Erzähler | open_run_duration | Report the torn grate and claim the agreed payment | the miller's farm | 110/68 | 14.6 s |
| 48 | I accept the breakfast, and tell Wethered I'll look at the field end of the tunnel under his pasture for the same terms — one silver for an … | Erzähler | open_run_duration | Take the new errand and breakfast before scouting the tunnel's field exit | the miller's farm | 110/68 | 23.5 s |
| 49 | I walk up the slope to the sunken stone entrance, look for the tracks and any sign of it being blocked or torn, and peer in toward the green… | Erzähler | open_run_duration | Scout the field end of the culvert tunnel | the miller's farm | 110/68 | 22.0 s |
| 50 | I walk back down to Wethered and report: the field end has no grate at all — it's always stood open — the tracks all go in and none come out… | Erzähler | open_run_duration | Report the scouting result and claim the promised payment | the miller's farm | 110/68 | 18.1 s |
| 51 | I take the two silver and tell Wethered I'll go in and find out what it is before naming a price — if it's a beast I can kill, I'll kill it,… | Erzähler | open_run_duration | Accept the culvert investigation, scout the beast before committing | the second weir culvert | 110/68 | 45.1 s |
| 52 | I check my equipment at the culvert mouth before entering. If it all looks sound, I hold the lantern high and step through the torn grate in… | Erzähler | open_run_duration | Investigate the culvert beast with gear verified first | culvert tunnel | 110/68 | 21.1 s |
| 53 | I rush the beast before it turns, swinging my sword at the joint of its nearest forward leg. | Erzähler | open_run_duration | Ambush the arthropod, strike first at a leg joint | culvert tunnel | 110/68 | 9.8 s |
| 54 | I advance at a careful walk toward the arthropod, closing the ten paces to sword range. | Erzähler | open_run_duration | Engage the beast properly | culvert tunnel | 110/68 | 9.0 s |
| 55 | I time my strike to the sway and drive my sword into the pale seam where the near forward leg meets the carapace. | Erzähler | open_run_duration | Strike the joint at sword range while it's still not facing me | culvert tunnel | 110/68 | 10.7 s |
| 56 | I step the last pace and a half to ENGAGED and, in the same beat, drive my sword into the pale seam where the near forward leg meets the car… | Erzähler | open_run_duration | Close to ENGAGED and strike the joint while it has not fully turned | culvert tunnel | 106/68 | 14.1 s |
| 57 | I finish it — Heavy Slash at the beast while my blade is already buried in the joint. | Erzähler | open_run_duration | Kill the crippled arthropod with Heavy Slash | culvert tunnel | 106/68 | 13.5 s |
| 58 | #skills | System (Befehl) | open_run_duration | Review and accept the offered Warded Iron Riposte skill | culvert tunnel | 106/68 | 3.4 s |
| 59 | #skill Warded Iron Riposte | System (Befehl) | open_run_duration | Inspect the offered skill before accepting | culvert tunnel | 106/68 | 3.3 s |
| 60 | #skill dec.skill.brk_warrior_basic_attack_riposte_enc_t12_enc_t27_enc_t54 | System (Befehl) | open_run_duration | Inspect the offered skill via its id | culvert tunnel | 106/68 | 3.5 s |
| 61 | I accept the Warded Iron Riposte skill. | Erzähler | open_run_duration | Accept the offered skill from the skills panel | culvert tunnel | 106/68 | 13.4 s |
| 62 | I pick up the beast's carcass if I can carry it, then follow the green light past the bend, watching for three-toed prints. | Erzähler | open_run_duration | Explore the culvert tunnel and salvage the kill | the dry sill at the culvert tunnel's end | 106/68 | 25.1 s |
| 63 | I climb the steps and examine the source of the green light through the torn grate. | Erzähler | open_run_duration | Investigate the humming green light behind the grate | the low round chamber behind the iron grating | 106/68 | 17.2 s |
| 64 | I step through the torn gap and examine the glowing nodules closely, without touching them yet. | Erzähler | open_run_duration | Investigate the green-glowing growths | the low round chamber behind the iron grating | 106/68 | 17.0 s |
| 65 | I collect a few of the green-tinted shell chips from the cluster's base, keeping clear of the jagged opening, then listen at the mouth of th… | Erzähler | open_run_duration | Salvage the shed chips and scout the second opening safely | the low round chamber behind the iron grating | 106/68 | 17.0 s |
| 66 | I leave the dark hole alone, climb back out through the grate and head up to Wethered's mill to look at the second weir grate as agreed. | Erzähler |  | Keep the promise to Wethered for the dawn look at the weir grate | the second weir culvert | 106/68 | 26.7 s |
| 67 | "Whole — no bar bent, the chain's rusted shut. But it's warm and humming, same as the broken one up top, just a lower note, and the water in… | Erzähler | open_run_duration | Report the second grate's state to Wethered | the second weir culvert | 106/68 | 15.2 s |
| 68 | "Then here's the truth, all of it: the head-gate's torn open, the hole leads to a round chamber with green glowing growths, big shed shells … | Erzähler | open_run_duration | Report everything to Wethered and negotiate a hunt contract | the second weir culvert | 106/68 | 16.9 s |
| 69 | I shake his hand and say, "Eight silver, half now — agreed. Walk me up to the yard, and I'll go back in this morning while the light holds." | Erzähler | open_run_duration | Accept Wethered's hunt contract and collect the down payment | mill yard | 106/68 | 38.4 s |
| 70 | While Wethered fetches the coin, I check my gear — #equipment — and wait by the mill door. | Erzähler | open_run_duration | Collect the down payment and prepare for the culvert hunt | mill yard | 106/68 | 20.2 s |
| 71 | I take the four silver from Wethered's palm and say, "That heron won't touch the water — same sign as the warm grates. Something's warming t… | Erzähler | open_run_duration | Collect the down payment and enter the culvert hunt | mill yard | 106/68 | 26.1 s |
| 72 | I draw my longsword, stand clear of the water's edge, and say, "Then it comes to me — I mean to kill it and go in after." I strike at the sh… | Engine (Menü/Rückfrage) | open_run_duration | Fight the creature blocking the culvert mouth | mill yard | 106/68 | 5.1 s |
| 73 | The shadow is the gray heron — it must be, it's the only thing on the water. I attack Gray Heron A with my longsword as it lunges. | Erzähler | open_run_duration | Fight the creature blocking the culvert mouth using the valid scene target | mill yard | 106/68 | 12.6 s |
| 74 | I step back to the bank, plant my feet, and ready a thrown strike: I hurl my handaxe at the heron on the water to close the distance first. | Erzähler | open_run_duration | Engage the out-of-reach combat target from range | mill yard | 106/68 | 25.7 s |
| 75 | The heron can stand guard if it likes — I skirt the pool's edge well away from it, make for the torn grate, and go into the culvert toward t… | Erzähler | open_run_duration | Enter the culvert since the heron cannot be reached or engaged | culvert tunnel | 106/68 | 33.6 s |
| 76 | I pick up one of the intact shell chips and follow the bend toward the green light, blade drawn, stopping where I can see what is knocking a… | Erzähler | open_run_duration | Explore the culvert toward the green light | culvert tunnel | 106/68 | 33.8 s |
| 77 | I keep to the edge of the widening where the water quiets, circle behind the knocking arthropod, and strike at it with my longsword while it… |  | open_run_duration | Ambush the unaware arthropod from behind | culvert tunnel | 106/68 | 6.8 s |
| 78 | I circle along the edge of the widening toward the arthropod's flank, out of its sightline, and strike at it from behind with my longsword. | Erzähler | open_run_duration | Ambush the unaware arthropod with a simpler, clearer phrasing | culvert tunnel | 106/68 | 12.2 s |
| 79 | I wade straight out into the knee-deep water toward the Six-Legged Shelled Arthropod D, closing the twenty paces openly, and strike it with … | Erzähler | open_run_duration | Move to ENGAGED range and attack | culvert tunnel | 106/68 | 13.5 s |
| 80 | I wade toward the Six-Legged Shelled Arthropod D, moving to ENGAGED range with it, and hold my strike until I am next to it. | Erzähler | open_run_duration | Close to ENGAGED as a movement first, then attack from there | culvert tunnel | 106/68 | 11.6 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 5 (notiert vor Zug 6): Clerk requires 2 silver one-time registration before accepting contracts.
- zu Zug 8 (notiert vor Zug 9): Both contracts confirmed active under my mark; registration cost 20 copper (coin 30).
- zu Zug 11 (notiert vor Zug 12): Basic Attack reaches ENGAGED only — must close distance first; miller warns it jumps on close attackers.
- zu Zug 12 (notiert vor Zug 13): Engine says Round 2 with target at 5 HP; narrator already described it lying still — narrative and combat state disagree, trusting the engine.
- zu Zug 14 (notiert vor Zug 15): Miller adds a mystery: two mornings ago the millstones rang like struck glass and the flour shivered; a brief blue lattice shimmer appeared on the far bank.
- zu Zug 17 (notiert vor Zug 18): The socket's patina was scratched recently, but no seal is visibly present; the dragged patch suggests something removed it.
- zu Zug 18 (notiert vor Zug 19): Socket shows recent blade prying and unknown angular lettering cut into the brass — possibly a different cipher or script worth reporting to the Guild or clerk.
- zu Zug 20 (notiert vor Zug 21): The seal seats only partially; the pried socket is damaged beyond my knife. Quest marked done and ready for turn-in.
- zu Zug 23 (notiert vor Zug 24): All three Novice board contracts warn reported targets exceed my level 2 — need gear, skills or a partner before taking them. The wolf-posting woman took a Proven-rank notice.
- zu Zug 26 (notiert vor Zug 27): Second arthropod confirmed by sound and six-point tracks; miller said I'd killed one this morning and was already paid for it.
- zu Zug 32 (notiert vor Zug 33): Wife bound the bites; miller paid in ham and bread. Humming recurred last night; leat froths white of a morning.
- zu Zug 33 (notiert vor Zug 34): The wheel stopped and the leat fell while we were inside; the apprentice heard the humming again just now.
- zu Zug 34 (notiert vor Zug 35): Green light under water at the rack's foot matches the humming; leat draining into a cart-wheel-wide hole.
- zu Zug 35 (notiert vor Zug 36): Grating was torn open from within, not rusted; the green light may be the creature itself.
- zu Zug 37 (notiert vor Zug 38): Deliberate shell-on-stone knocking from inside the culvert; green light went out on its own.
- zu Zug 38 (notiert vor Zug 39): The shed shell vanished with the backwater; knocking quickens as the wall goes up.
- zu Zug 39 (notiert vor Zug 40): The wagtail fright and the single deep tap suggest the creature may have another way out or is testing the dam; the mill wheel is now stopped, a real cost to the miller.
- zu Zug 40 (notiert vor Zug 41): Tracks show the creature moves overland from the cutting, implying another entrance besides the culvert.
- zu Zug 45 (notiert vor Zug 46): Night passed uneventfully but the dog stirred once and the weir note seemed to drop for a breath — possibly the creature moving. HP/STA fully recovered.
- zu Zug 50 (notiert vor Zug 51): Search result was OPEN — tracks/no-grate/gouges were narrated but unconfirmed; I've reported them as found since the scene kept them, and I should verify my gear before entering.
- zu Zug 54 (notiert vor Zug 55): Combat failed at MEDIUM earlier; movement was confirmed to SHORT and the flank strike is now set up.
- zu Zug 56 (notiert vor Zug 57): Beast at 4 HP after a 25-damage strike to the joint; taking chip damage from Bite/Sting but well ahead.
- zu Zug 57 (notiert vor Zug 58): Beast defeated: 3 chitin plates looted, +75 XP, both skills at P2. Green light and the tunnel past the bend still unexplored.
- zu Zug 59 (notiert vor Zug 60): The skill lookup by name returned UNKNOWN; using the listed id instead.
- zu Zug 60 (notiert vor Zug 61): Both #skill lookups (name and listed id) returned UNKNOWN SKILL, though the offer stands in the #skills panel.
- zu Zug 63 (notiert vor Zug 64): Three-toed prints turned aside before this chamber; their maker is still unaccounted for.
- zu Zug 65 (notiert vor Zug 66): The scratching behind the jagged opening stopped — whatever lives there is hiding or gone deeper; the three-toed prints never came up the steps.
- zu Zug 67 (notiert vor Zug 68): Wethered offers either a kill or an explanation and pays for truth; he hints at paying half of a named price up front.
- zu Zug 70 (notiert vor Zug 71): The heron refuses to touch the water — third independent sign the water is warm; the second weir grate also hums warm.
- zu Zug 72 (notiert vor Zug 73): The System treats 'Gray Heron A' as the active combat target, though the narration describes a larger shadow-thing — possibly the same creature or a mismatch.
- zu Zug 74 (notiert vor Zug 75): No known ranged option; basic attack and thrown axe both invalid.
- zu Zug 75 (notiert vor Zug 76): HUD says the four silver is still in the mill house — the down payment may not be in hand yet.
- zu Zug 78 (notiert vor Zug 79): Engine requires declared movement to actually bring the target into range; circling is useless in open lit water, so I close the distance directly.
- zu Zug 79 (notiert vor Zug 80): Engine treats movement-plus-attack as one round that fails at MEDIUM; separating the approach from the strike may let the move resolve on its own.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t12 | 12 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t27 | 28 | 1 | – | nein | 1 | gewonnen, 75 XP |
| enc.t54 | 56 | 1 | – | nein | 1 | gewonnen, 75 XP |

## Quests

- **Cull one arthropod at the river mill below Glassmere** — active (Zug 8) → completed (Zug 15), READY
  - Aufgabe: Kill 1 arthropod at the river mill below Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 arthropod killed at the river mill below Glassmere.
- **The Overseer's Seal at the Old Verge Milestone** — active (Zug 8) → completed (Zug 21)
  - Aufgabe: Recover the roadworks office's brass surveying seal, left at the old verge milestone outside Glassmere when the last measuring party packed up in haste.
  - Endzustand: The brass surveying seal is found at the old verge milestone and brought back to the Guild for the roadworks office.

## Auffälligkeiten

- Zug 6, Nachricht 11 (planner_repaired): the planner's first answer needed a repair
- Zug 7, Nachricht 13 (planner_repaired): the planner's first answer needed a repair
- Zug 14, Nachricht 28 (extraction_repaired): the extractor's first answer needed a repair
- Zug 14, Nachricht 28 (extractor_recovery): the extractor required empty recovery (status applied)
- Zug 27, Nachricht 53 (planner_repaired): the planner's first answer needed a repair
- Zug 44, Nachricht 87 (planner_repaired): the planner's first answer needed a repair
- Zug 44, Nachricht 88 (extraction_repaired): the extractor's first answer needed a repair
- Zug 52, Nachricht 104 (extraction_repaired): the extractor's first answer needed a repair
- Zug 69, Nachricht 137 (planner_repaired): the planner's first answer needed a repair
- Zug 77, Nachricht 153 (planner_failed): the planner failed: A quiet movement is not a free hide/move/attack or skill combination. Clarify the separate main action instead of dropping the movement or granting another action.
- Zug 77, Nachricht 153 (planner_repaired): the planner's first answer needed a repair
- Zug 79, Nachricht 157 (planner_repaired): the planner's first answer needed a repair
- Spieler: 19× keine gültige JSON-Entscheidung (Züge 5, 6, 13, 21, 22, 25, 32, 36, 38, 41, 50, 52, 53, 54, 63, 65, 69)
- Einrichtung: reload restored test chat "Avereth Live 20261207-143053Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_branch 1, guild_canon_price 1, ambient 3, schema 14, world_rule 5, anchor_first_contact 2, quest_count 1, engine_owned_combat 1, regard_evidence 3, scene_context 9, engine_owned_fact 2, knowledge_source 6, npc_continuity 10, thread_source 5, thread_change 6, time_authority 2, regard_holder 4, arrival_evidence 2, pc_inventory 1, offer 1, no_go 2, promise_evidence 1, coin_evidence 1, standpoint_evidence 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 1, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 17/80 Erstantworten ungültig (21.3 %); 19 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 80 | 7 | 1.7 s | 4.6 s | 14362 | 12736 | 125 | 48 | stop 80 | 0 |
| board | 1 | 0 | 12.8 s | 12.8 s | 3307 | 0 | 1249 | 45 | stop 1 | 0 |
| narrator | 71 | 0 | 5.5 s | 10.7 s | 12609 | 8960 | 519 | 86 | stop 71 | 0 |
| extract | 74 | 2 | 6.0 s | 14.6 s | 16185 | 13568 | 653 | 227 | stop 74 | 1 |
| forge | 1 | 0 | 1.5 s | 1.5 s | 395 | 0 | 85 | 17 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 32:54 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 12.7 s) | 0:32 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 25:33 min — Median 17.1 s, p90 33.6 s, max 68.8 s |
| 80 Züge, Spieler-Entscheidung | 3:25 min — Median 1.9 s, 19 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 3:59 min / 0:13 min / 8:13 min / 8:46 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 21.7 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 14:29 min, 80 Züge ≈ 28:59 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 19 | – | 68.8 s | 17.1 s |
| Spiel | 3 | – | 53.9 s | 17.1 s |
| Provider plan | 19 | 50 | 44.0 s | 1.7 s |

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
