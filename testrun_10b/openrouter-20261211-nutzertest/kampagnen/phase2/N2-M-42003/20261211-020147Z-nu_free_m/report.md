# Avereth Live-Test 20261211-020147Z-nu_free_m

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** mage (mage.arcane_bolt, mage.arcane_ward) · Regelstand 2 (Warrior, Mage, Rogue)
- **Ziel-Dungeon:** Old Crown Catacombs, Ebene 1 (Vertrag quest.clear_the_upper_galleries_old_crown_catacombs_level_1)
- **Leitfaden:** nu_free_m („Nutzertest freie Kampagne Mage (Nutzerprofil)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Mage: friendly with a dry humour, curious about magic and about the people he works with.
- **Züge:** 82 · **Dauer:** 18:40 min · **LLM-Aufrufe der Engine/des Erzählers:** 230
- **Beobachtete Abdeckung:** 10 unterschiedliche gebuchte Reiseziele · 6 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 3
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 65d264600eac (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8173, Start 14.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/N2-M-42003/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/N2-M-42003/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 155 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261211-020147Z-nu_free_m“, Seed 42003 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 82 | 164 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | mage please | Engine (Menü/Rückfrage) | creation_complete | pick mage class | public roadside verge outside Alderwatch | 80/60 | 3.3 s |
| 2 | arcane bolt and arcane ward please | Engine (Menü/Rückfrage) | creation_complete | pick two starter skills | public roadside verge outside Alderwatch | 80/72 | 3.2 s |
| 3 | *i stretch, shoulder my staff and head for the adventurers guild in Alderwatch* | Erzähler | open_run_duration | go to the guild | Adventurers' Guild hall, Alderwatch | 80/72 | 10.5 s |
| 4 | *i walk up to the counter and say* hello my name is alaric and im here to register | Erzähler | open_run_duration | register at the guild | Adventurers' Guild hall, Alderwatch | 80/72 | 7.1 s |
| 5 | *i pay the 20 gold and finish the registration* | Erzähler | open_run_duration | pay registration fee | Adventurers' Guild hall, Alderwatch | 80/72 | 8.2 s |
| 6 | thank you *i take the plate and pocket it, then go look at the board* | Erzähler | open_run_duration | take plate and look at the quest board | Adventurers' Guild hall, Alderwatch | 80/72 | 7.5 s |
| 7 | *i take the slime contract from the board* | Erzähler | open_run_duration | take the slime job | Adventurers' Guild hall, Alderwatch | 80/72 | 8.2 s |
| 8 | nothing else *i say and head out towards cooper's lane* | Erzähler | open_run_duration | head to the wellshaft | Cooper's Lane | 80/72 | 9.5 s |
| 9 | yes im here for the slimes *i say and nod at the lid* any trick to opening it | Erzähler | open_run_duration | talk to the keeper | Cooper's Lane | 80/72 | 8.4 s |
| 10 | just got my staff *i say* so ill fetch some torches first if you can spare any | Erzähler | open_run_duration | ask the keeper for torches | Cooper's Lane | 80/72 | 8.3 s |
| 11 | *i follow the keeper up the lane and grab three torches and the striker* thanks ill bring it back | Erzähler | open_run_duration | get torches | Cooper's Lane | 80/72 | 8.9 s |
| 12 |  | Erzähler | open_run_duration | pick up the torches and striker | Cooper's Lane | 80/72 | 8.8 s |
| 13 | *i light a torch with the striker and look down the shaft* right, here we go | Erzähler |  | descend the wellshaft | the town wellshaft cistern beneath Alderwatch | 80/72 | 7.1 s |
| 14 | its quiet down here *i call back up* real quiet at the north end. im going to have a look | Erzähler | open_run_duration | answer the keeper and scout the north end | the town wellshaft cistern beneath Alderwatch | 80/72 | 9.5 s |
| 15 | *i level the staff at the nearest slime and cast a bolt of fire at it* | Erzähler | open_run_duration | attack the nearest slime | the town wellshaft cistern beneath Alderwatch | 80/62 | 6.7 s |
| 16 | *i finish off the wounded one with arcane bolt* this one first | Erzähler | open_run_duration | finish slime A | the town wellshaft cistern beneath Alderwatch | 63/52 | 8.3 s |
| 17 | *i sidestep back out of their reach and fire an arcane bolt at the bigger one* | Erzähler |  | kill slime B while avoiding their touch | the town wellshaft cistern beneath Alderwatch | 47/42 | 8.7 s |
| 18 | *i finish the hurt one with another bolt* | Erzähler | open_run_duration | kill slime B | the town wellshaft cistern beneath Alderwatch | 39/32 | 14.5 s |
| 19 | *i blast the last one with arcane bolt* just you left | Erzähler | open_run_duration | kill the last slime | the town wellshaft cistern beneath Alderwatch | 32/22 | 7.6 s |
| 20 | *i hit it with another bolt* stay down | Erzähler | open_run_duration | finish the last slime | the town wellshaft cistern beneath Alderwatch | 32/12 | 8.4 s |
| 21 | #assign INT 4 WIL 3 VIT 3 | System (Befehl) | open_run_duration | spend the 10 free stat points | the town wellshaft cistern beneath Alderwatch | 32/12 | 3.2 s |
| 22 | *i catch my breath and look around the cistern for anything else worth taking, then head for the ladder | Erzähler | open_run_duration | collect myself and climb up | the town wellshaft cistern beneath Alderwatch | 32/12 | 7.3 s |
| 23 | *i climb out and head back to the guild hall to turn in the slimes* | Erzähler | open_run_duration | turn in the quest | Adventurers' Guild hall, Alderwatch | 32/17 | 8.5 s |
| 24 | *i hand over the copper for the salve* thanks *i say and limp over to the healers bench* | Erzähler | open_run_duration | take the salve and get treated | Adventurers' Guild hall, Alderwatch | 32/17 | 9.4 s |
| 25 | *i put the copper on the counter by the tallow* here, one copper for the salve | Engine (Menü/Rückfrage) | open_run_duration | pay for the salve | Adventurers' Guild hall, Alderwatch | 32/17 | 4.0 s |
| 26 | one gold then, for the salve *i say and hold the coin out* | Erzähler | open_run_duration | pay for the salve in gold | Adventurers' Guild hall, Alderwatch | 32/17 | 9.2 s |
| 27 | *i put a coin down beside the pot* there you go | Erzähler | open_run_duration | pay for the salve and take it | Adventurers' Guild hall, Alderwatch | 32/17 | 11.2 s |
| 28 | one gold for the pot *i say and push the coin over to her* | Erzähler |  | book the salve at one gold | Adventurers' Guild hall, Alderwatch | 32/17 | 7.7 s |
| 29 | #rest 240 | System (Befehl) | open_run_duration | rest on the bench to heal | Adventurers' Guild hall, Alderwatch | 74/86 | 3.3 s |
| 30 | still on the clock *i mutter and get up, then check the board* | Erzähler | open_run_duration | make sure the wellshaft job is accepted | Adventurers' Guild hall, Alderwatch | 74/86 | 7.2 s |
| 31 | *i take the catacombs slip off the board* level one sounds about right for today | Erzähler | open_run_duration | accept the catacombs job | Adventurers' Guild hall, Alderwatch | 74/86 | 7.7 s |
| 32 | *i nod to the clerk* thanks love *i say and head for the tab to set out west* | Erzähler | open_run_duration | head to the catacombs | Alderwatch countryside | 74/92 | 10.3 s |
| 33 | *i stop at the gate and say* alaric, guild novice. im here for the upper galleries, level one, its on my slip | Erzähler | open_run_duration | give the warden my name and business | Alderwatch countryside | 74/92 | 10.0 s |
| 34 | torches are the one thing i didnt buy of course *i say with a grin* ill manage *i make for the entrance-house and start down the stair* | Erzähler | open_run_duration | go down into the galleries | down the stair into the entrance-house | 74/94 | 11.3 s |
| 35 | alright, bones. lets see how you like magic *i ready my staff and light flares to life along it* | Erzähler | open_run_duration | start the fight against the two skeletons | down the stair into the entrance-house | 74/94 | 8.1 s |
| 36 | *i step down the spine toward the nearer one and let the bolt fly* | Erzähler |  | step closer and hit skeleton A with arcane bolt | down the stair into the entrance-house | 68/84 | 10.9 s |
| 37 | one at a time then *i say through gritted teeth and slam a bolt into it* | Erzähler | open_run_duration | cast arcane bolt on Restless Dead B | down the stair into the entrance-house | 68/74 | 9.7 s |
| 38 | *i catch my breath and push on down the spine toward the barred stair* | Erzähler | open_run_duration | continue deeper into level one | down the stair into the entrance-house | 68/74 | 9.2 s |
| 39 | just a few minutes *i say and lean against the wall until im breathing easy again* | Engine (Menü/Rückfrage) | open_run_duration | brief rest against the wall | down the stair into the entrance-house | 68/74 | 4.6 s |
| 40 | for ten minutes *i say and rest my back against the rock* | Erzähler | open_run_duration | rest briefly | down the stair into the entrance-house | 69/76 | 8.1 s |
| 41 | *i look the bar and its ward-marks over, careful not to touch the scored lines yet* | Erzähler | open_run_duration | inspect the warded bar before going on | down the stair into the entrance-house | 69/76 | 8.9 s |
| 42 | dormant or not, it has to come up *i say to nobody and brace my back for the lift* | Erzähler | open_run_duration | lift the bar and go down the stair | down the stair into the entrance-house | 69/76 | 8.7 s |
| 43 | *i keep the torch stub up and start down the stairs, slow, listening* | Erzähler | open_run_duration | descend into the entrance-house | down the stair into the entrance-house | 69/76 | 11.6 s |
| 44 | alaric *i call back, hands loose at my sides* mage, took the same job this morning. seems were neighbours | Erzähler | open_run_duration | answer the challenger peaceably | down the stair into the entrance-house | 69/76 | 10.3 s |
| 45 | the bones are mine, nothing standing when i left them *i say* id say the west end needs one man and the middle wants the other. pick a side | Erzähler |  | split the job with him | down the stair into the entrance-house | 69/76 | 11.6 s |
| 46 | *i grip my staff and head down the left-hand run toward the west end* | Erzähler |  | head west toward the grinding sound | down the stair into the entrance-house | 69/76 | 11.6 s |
| 47 | gardic said they pick themselves back up, so we do this properly *i start combat and aim arcane bolt at the upright one* | Erzähler | open_run_duration | open the fight on the standing skeleton | down the stair into the entrance-house | 69/76 | 10.1 s |
| 48 | *i circle along the wall with the pole and swing it at the upright one* | Erzähler | open_run_duration | melee the upright skeleton with the pole | down the stair into the entrance-house | 64/76 | 11.6 s |
| 49 | *i finish it with a bolt* stay down | Erzähler | open_run_duration | kill the first skeleton | down the stair into the entrance-house | 64/66 | 9.8 s |
| 50 | a yeah still breathing, got one of them *i say and pick up the old scaffolding poles on the ground* the other one wedged itself in a niche u… | Erzähler | open_run_duration | answer Gardic and take the poles | down the stair into the entrance-house | 64/66 | 9.8 s |
| 51 | lets poke it out together, two on one beats patient *i set my aim on the wedged one and heft the pole* | Erzähler |  | fight the wedged skeleton with Gardic | down the stair into the entrance-house | 52/66 | 12.5 s |
| 52 | now *i say and swing at it* | Engine (Menü/Rückfrage) | open_run_duration | finish the wedged skeleton with a bolt | down the stair into the entrance-house | 52/66 | 5.0 s |
| 53 | *i swing the pole at it* | Erzähler | open_run_duration | finish the skeleton with the pole | down the stair into the entrance-house | 52/66 | 9.1 s |
| 54 | lets head out before you leak dry *i say and start up toward the stair* | Erzähler | open_run_duration | leave the catacombs with Gardic | down the stair into the entrance-house | 52/66 | 11.8 s |
| 55 | #assign vit 3 int 2 | System (Befehl) | open_run_duration | spend level up points | down the stair into the entrance-house | 52/66 | 3.4 s |
| 56 | *i sit on the stair and pull the cloth aside* go ahead, its shallow but it stings like a lied about secret | Erzähler | open_run_duration | let Gardic treat the wound | down the stair into the entrance-house | 52/66 | 10.1 s |
| 57 | so something in here climbs up to the bar and knocks *i look at the marks* fifth one still walking around down there? | Erzähler |  | ask Gardic about the fifth creature | down the stair into the entrance-house | 52/66 | 10.2 s |
| 58 | tomorrow works for me. im for supper and a proper bed too *i say and get up carefully* lets head back to town | Erzähler | open_run_duration | head back to town with Gardic | Alderwatch | 52/72 | 12.3 s |
| 59 | *i shake Gardics hand* good working with you. im for a bed and supper too, see you tomorrow | Erzähler | open_run_duration | say goodbye to Gardic and find an inn | Alderwatch | 52/72 | 9.2 s |
| 60 | *i look for an inn nearby* | Erzähler | open_run_duration | find a bed for the night | Alderwatch | 52/72 | 10.8 s |
| 61 | *i step over the cat and push into the Greyleaf* good evening. supper and a bed for the night please | Erzähler | open_run_duration | take a room at the Greyleaf | the Greyleaf | 52/74 | 10.8 s |
| 62 | how much for the both together? *i ask and dig out my coin* | Erzähler | open_run_duration | ask the total price for supper and room | the Greyleaf | 52/74 | 8.5 s |
| 63 | the proper one then *i say and pay the nine gold for supper and the room* | Erzähler | open_run_duration | take supper and room for 9 gold | the Greyleaf | 52/74 | 10.2 s |
| 64 | *i tear off a hunk of the bread and drop a bit of mutton by the cats chair before i tuck into the bowl* | Erzähler | open_run_duration | supper, share with the cat | the Greyleaf | 52/74 | 9.9 s |
| 65 | *i nod to the old woman by the fire* evening marla. room reads quiet because everyones reading or eating. want some company or is the book e… | Erzähler |  | chat with Marla | the Greyleaf | 52/74 | 9.3 s |
| 66 | *i smile at her over the fire* a book that ends is worth more than one that doesnt. well met marla, im alaric. and ill take the advice about… | Erzähler | open_run_duration | chat with Marla | the Greyleaf | 52/74 | 11.4 s |
| 67 | *i head up the stairs, minding the fourth step, and turn in for the night* | Erzähler | open_run_duration | sleep until morning | the Greyleaf | 125/132 | 12.2 s |
| 68 | *i grab the sideboard loaf and eat on the way out* thanks. before the bell, as the lady says *i head down the hill to the guild hall* | Erzähler | open_run_duration | quick breakfast then off to the guild hall | Adventurers' Guild hall, Alderwatch | 125/132 | 16.1 s |
| 69 | *i push through to the board and read the slips over, then press the accept control on the tannery wolf job* one cull should suit a morning | Erzähler | open_run_duration | take the tannery wolf job | Adventurers' Guild hall, Alderwatch | 125/132 | 10.3 s |
| 70 | no thank you *i say and take the slip, then head out and make my way east to the tannery fields* | Erzähler | open_run_duration | head east to the tannery fields | the old tannery fields on the eastern outskirts of Alderwatch | 125/132 | 10.6 s |
| 71 | *i follow the tracks toward the sheds, staff ready* | Erzähler | open_run_duration | track the wolves to the sheds | the old tannery fields on the eastern outskirts of Alderwatch | 125/132 | 11.7 s |
| 72 | two of them, notice said something bigger might be near *i say quietly and level my staff at the nearer wolf, opening the fight with a bolt* | Erzähler | open_run_duration | start the fight on wolf a | the old tannery fields on the eastern outskirts of Alderwatch | 120/123 | 11.5 s |
| 73 | *i step back out of its line and put a bolt through it* | Erzähler | open_run_duration | finish wolf b with a bolt | the old tannery fields on the eastern outskirts of Alderwatch | 120/114 | 9.3 s |
| 74 | *i follow the scattered tracks toward the streamside trees, staff up* something bigger slept by that shed | Erzähler |  | track the rest of the pack | the old tannery fields on the eastern outskirts of Alderwatch | 120/114 | 11.7 s |
| 75 | *i take the half-eaten deer from under the alder and lug it back toward the sheds* if the big one comes back to feed, id rather it find an e… | Erzähler | open_run_duration | take the carcass as bait | the old tannery fields on the eastern outskirts of Alderwatch | 120/114 | 9.7 s |
| 76 | *i settle into cover in the alders where i can watch the deer and the shed wall, staff across my knees* if it comes back to feed, it counts … | Erzähler | open_run_duration | ambush the bigger creature at the bait | the old tannery fields on the eastern outskirts of Alderwatch | 120/114 | 12.4 s |
| 77 | *i put an arcane bolt into the big wolf as it closes on the carcass* | Erzähler | open_run_duration | fight the grown wolf | the old tannery fields on the eastern outskirts of Alderwatch | 120/105 | 12.2 s |
| 78 | *i drag the deer back onto the stones and settle into the alders again* one more big one and the tannery pays out | Erzähler | open_run_duration | bait and wait for the second grown wolf | the old tannery fields on the eastern outskirts of Alderwatch | 120/105 | 9.5 s |
| 79 | *i keep waiting in the alders, eyes on the treeline, another hour if it takes one* | Erzähler | open_run_duration | keep waiting for a second grown wolf | the old tannery fields on the eastern outskirts of Alderwatch | 120/105 | 9.8 s |
| 80 | *i give up on the wait, leave the deer for the flies, and follow the treeline east where the heavy brush-steps went, tracking for another gr… | Erzähler | open_run_duration | track the last grown wolf east | east along the treeline, where the heavy brush-steps went | 120/106 | 11.1 s |
| 81 | nothing east but squirrels *i say and turn back west along the stream toward the tannery sheds to give the field one last look before i call… | Erzähler | open_run_duration | give the tannery field one last look, then call the hunt done | the tannery sheds, west along the stream | 120/108 | 16.5 s |
| 82 | *i pocket the two teeth and crouch over the new bed, reading the pressed grass* slept here facing the wall, and recently | Erzähler |  | examine the second bed and take the teeth | the tannery sheds, west along the stream | 120/108 | 10.3 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 12 (notiert vor Zug 13): action draft showed take failed with way conditional, but the engine let the keeper hand the torches over anyway
- zu Zug 22 (notiert vor Zug 23): the narrator flagged overreach for taking me to coopers lane without my step
- zu Zug 23 (notiert vor Zug 24): the wellshaft slimes quest still shows an accept control on the board, seems stale
- zu Zug 24 (notiert vor Zug 25): the engine wanted the pay as a control last time; stale accept control for the wellshaft slimes still on the board
- zu Zug 25 (notiert vor Zug 26): the system wants prices in gold only, a copper as a unit does not exist in avereth
- zu Zug 26 (notiert vor Zug 27): the clerk insists on a copper but the system says gold is the only coin; trying the take control with the coin offered in words
- zu Zug 27 (notiert vor Zug 28): the clerk finally named a plain canonical price, one gold for the pot
- zu Zug 28 (notiert vor Zug 29): the salve finally bought at one gold, though she swore it was one copper at first
- zu Zug 29 (notiert vor Zug 30): the wellshaft accept control still shows as open even though i thought i took it earlier
- zu Zug 46 (notiert vor Zug 47): combat scene folded closed; scaffolding poles lying on the ground nearby, probably useful against things that reassemble
- zu Zug 47 (notiert vor Zug 48): the game refused my turn until a target was picked; combat HUD needs aim set first
- zu Zug 49 (notiert vor Zug 50): 5 free stat points from level up not yet spent
- zu Zug 53 (notiert vor Zug 54): 5 free stat points still unspent
- zu Zug 61 (notiert vor Zug 62): engine says no price was actually named even though the narrator implied one
- zu Zug 67 (notiert vor Zug 68): still have the catacombs quest active and a lead from Gardic proposing a return with better light and a second person
- zu Zug 71 (notiert vor Zug 72): the contract wants grown wolves, the hud calls these yearlings and says they dont count toward the tannery job
- zu Zug 74 (notiert vor Zug 75): the contract still counts 0/2, yearlings dont count toward it
- zu Zug 78 (notiert vor Zug 79): contract shows 1/2 grown wolves despite the big one i just killed, but the counts line says level 1+ counts so it may need a turn or a report to register
- zu Zug 80 (notiert vor Zug 81): contract says 1/2 with no grown wolf left to find; a report to the guild may still settle it

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t15 | 15 | 3 | – | nein | 3 | gewonnen, 360 XP |
| enc.t34 | 36 | 2 | – | nein | 2 | gewonnen, 120 XP |
| enc.t45 | 48 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t48 | 51 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t67 | 72 | 2 | – | nein | 2 | gewonnen, 120 XP |
| enc.t72 | 77 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Cull the Quarryside Wolves** — expired (Zug 68)
  - Aufgabe: Kill 4 wolves at the disused quarry pits south of Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 wolves killed at the disused quarry pits south of Alderwatch.
- **Clear the Wellshaft Slimes** — active (Zug 7) → completed (Zug 23), READY
  - Aufgabe: Kill 3 slimes at the town wellshaft cistern beneath Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 slimes killed at the town wellshaft cistern beneath Alderwatch.
- **Clear the Upper Galleries, Old Crown Catacombs (level 1)** — active (Zug 31), Dungeon loc.old_crown_catacombs Ebene 1
  - Aufgabe: Clear level 1 of Old Crown Catacombs. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Old Crown Catacombs is clear.
- **Cull one wolf at the old tannery fields on the eastern outskirts of Alderwatch** — expired (Zug 68)
  - Aufgabe: Kill 1 wolf at the old tannery fields on the eastern outskirts of Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 wolf killed at the old tannery fields on the eastern outskirts of Alderwatch.
- **Has Anyone Been to the Boundary Cairn?** — expired (Zug 68)
  - Aufgabe: One of the carters' bounds, an old roadside cairn marking the eastern edge of their charter routes, has not been looked at since the spring floods. Someone from the Guild is to reach the boundary cairn and report back; whatever is found the
  - Endzustand: A Guild member has reached the boundary cairn and returned with word of what stands there.
- **Drive the Yearling Wolves from the Tannery Fields** — active (Zug 69)
  - Aufgabe: Kill 2 wolf at the old tannery fields on the eastern outskirts of Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 wolf killed at the old tannery fields on the eastern outskirts of Alderwatch.

## Auffälligkeiten

- Zug 26, Nachricht 51 (planner_repaired): the planner's first answer needed a repair
- Zug 63, Nachricht 125 (planner_repaired): the planner's first answer needed a repair
- Zug 71, Nachricht 141 (planner_repaired): the planner's first answer needed a repair
- Spieler: 30× keine gültige JSON-Entscheidung (Züge 4, 8, 9, 10, 15, 22, 25, 29, 30, 32, 34, 38, 41, 42, 43, 44, 56, 59, 65, 67, 69, 70, 71, 72, 74, 75, 76, 80, 82)
- Einrichtung: reload restored test chat "Avereth Live 20261211-020147Z-nu_free_m" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 2, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: collective_person 1, ambient 13, engine_booked 1, engine_owned_fact 1, schema 4, regard_evidence 3, attack_commitment 4, world_rule 11, quest_count 2, offer 3, pc_inventory 1, anchor_scope 1, met_without_arrival 2, thread_change 4, party_decision 3, dungeon_clear 1, time_authority 2, regard_holder 1, promise_evidence 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 29/87 Erstantworten ungültig (33.3 %); 30 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 80 | 3 | 0.9 s | 1.6 s | 15104 | 12800 | 104 | 27 | stop 80 | 0 |
| board | 2 | 0 | 3.1 s | 3.6 s | 3449 | 1408 | 915 | 132 | stop 2 | 0 |
| narrator | 74 | 0 | 2.4 s | 3.3 s | 12846 | 9216 | 425 | 56 | stop 74 | 0 |
| extract | 74 | 0 | 1.8 s | 3.0 s | 11599 | 8960 | 331 | 189 | stop 74 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 18:40 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 14.5 s) | 0:35 min |
| 82 Züge, Spiel (Senden bis HUD nach der Extraktion) | 12:47 min — Median 9.5 s, p90 11.8 s, max 16.5 s |
| 82 Züge, Spieler-Entscheidung | 1:32 min — Median 1.0 s, 30 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:24 min / 0:06 min / 3:37 min / 2:34 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 10.5 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 6:59 min, 80 Züge ≈ 13:58 min (ohne Einrichtung) |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (387 Dateien, Größe und Zeit): unverändert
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
