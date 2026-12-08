# Avereth Live-Test 20261207-230038Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Warrior: a practical traveller who likes dependable companions and wants to repay an early kindness.
- **Züge:** 80 · **Dauer:** 23:03 min · **LLM-Aufrufe der Engine/des Erzählers:** 210
- **Beobachtete Abdeckung:** 12 unterschiedliche gebuchte Reiseziele · 5 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 18
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 851f62782682 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8904, Start 14.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/A0-24049/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/A0-24049/api/v1/models: 434 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, z-ai/glm-5.2:tee, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-230038Z-roadside_livelihood“, Seed 24049 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose the Warrior base class. | Engine (Menü/Rückfrage) | creation_complete | Select Warrior and then pick two starter skills | public roadside verge outside Glassmere | 80/60 | 2.9 s |
| 2 | I pick Heavy Slash and Guard. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation with two starter skills | public roadside verge outside Glassmere | 85/60 | 2.7 s |
| 3 | I shoulder my pack and head along the road into Glassmere, looking for the Adventurers' Guild. | Erzähler | open_run_duration | Reach town and find the Guild | Glassmere | 85/60 | 11.7 s |
| 4 | I keep a hand on my pouch and look the boy in the eye. "Move along. If you're hungry, the Guild pays for odd jobs — I can walk you to the do… | Erzähler | open_run_duration | Give the boy a chance to leave or earn honest coin; reach the Guild | Glassmere | 85/60 | 11.5 s |
| 5 | "The Guild pays coin for carrying, not soup. Come see for yourself." I walk with the boy the last stretch to the Guild door and step inside,… | Erzähler | open_run_duration | Reach the Guild with the boy and find beginner work | Adventurers' Guild hall, Glassmere | 85/60 | 31.5 s |
| 6 | "Marsh Adder by the Mill Stream," I tell the clerk. "Take that one." I ask him to confirm the contract is active, and whether the mill pays … | Erzähler | open_run_duration | Take the level-1 adder contract and see it ACTIVE | Adventurers' Guild hall, Glassmere | 85/60 | 10.9 s |
| 7 | "Two silver for the roll, and it lasts a lifetime of contracts. Worth more than soup." I count out the fee and pay the clerk for Guild regis… |  | open_run_duration | Register with the Guild so the adder contract can be accepted | Adventurers' Guild hall, Glassmere | 85/60 | 5.5 s |
| 8 | I pay the clerk two silver for Guild registration. | Erzähler | open_run_duration | Register with the Guild so the adder contract can be accepted | Adventurers' Guild hall, Glassmere | 85/60 | 15.2 s |
| 9 | "I take it," I tell the clerk. If the Marsh Adder contract is now active, I turn to the boy and offer him a runner's wage of soup and a copp… | Erzähler | open_run_duration | Accept the adder contract and hire the boy as my runner | Adventurers' Guild hall, Glassmere | 85/60 | 18.6 s |
| 10 | I shake the boy's hand. "Copper at the mill, soup after. Deal." I take up my gear and we head for the Northgate toward Durn's mill by the Mi… | Erzähler | open_run_duration | Hire the boy and travel to the adder contract | Durn's mill | 85/60 | 17.1 s |
| 11 | I stand on Durn's right and speak up plainly. "I'm Alaric, Guild. Here for the adders. Which stretch of reeds are they nesting in, and where… | Erzähler | open_run_duration | Hunt the marsh adders | Durn's mill | 85/60 | 14.8 s |
| 12 | I take position on the gravel shore by the plank walk and study the spit and hummock for any sign of the adders before moving closer. | Erzähler | open_run_duration | Scout the adders' basking spot before attacking | Durn's mill | 85/60 | 13.6 s |
| 13 | I draw my sword and step onto the plank walk, keeping to the dry boards, and strike at the adder's head where it lies on the open mud. | Engine (Menü/Rückfrage) | open_run_duration | Attack the adder from the safe plank walk | Durn's mill | 85/60 | 5.1 s |
| 14 | I attack the marsh adder basking on the spit, striking from the dry plank walk at its head. | Engine (Menü/Rückfrage) | open_run_duration | Initiate combat with the adder | Durn's mill | 85/60 | 3.5 s |
| 15 | I step onto the plank walk, close the six feet to the outflow channel, and enter combat with the adder, striking at its head from the dry bo… | Engine (Menü/Rückfrage) | open_run_duration | Initiate combat with the marsh adder | Durn's mill | 85/60 | 4.6 s |
| 16 | "Petch, we're still at the mill. Lead me down to the reed banks of the Mill Stream where you've seen the big adder — I'll walk in front once… | Erzähler | open_run_duration | Reach the adder's location with Petch's guidance | the reed banks of the Mill Stream below Glassmere | 85/60 | 12.8 s |
| 17 | I scout the flattened sliding ramp downstream, approaching cautiously with my sword drawn, looking for the adder's resting spot or tracks. | Erzähler | open_run_duration | Scout the heavy-use slide before forcing an encounter | the flattened sliding ramp by the Mill Stream | 85/60 | 19.9 s |
| 18 | I attack the adder on the gravel bar, striking at its head while it is still unaware. | Erzähler | open_run_duration | Initiate combat with the marsh adder | the flattened sliding ramp by the Mill Stream | 85/60 | 9.0 s |
| 19 | I step onto the gravel bar to close the distance, then strike at the adder's head while it is still unaware. | Erzähler | open_run_duration | Close to range and attack the unaware adder | the flattened sliding ramp by the Mill Stream | 85/60 | 15.3 s |
| 20 | "It's dead — one stroke. Come on back to the mill with me, Petch; you've earned your copper and that soup." | Erzähler | open_run_duration | Return to the mill with Petch, pay him the promised copper, and turn in the Marsh Adder qu… | the flattened sliding ramp by the Mill Stream | 85/60 | 15.3 s |
| 21 | I walk back with Petch to Durn's mill, then pay Petch the promised copper and head inside to turn in the Marsh Adder contract. |  | open_run_duration | Reach the mill, pay Petch, turn in the quest | the flattened sliding ramp by the Mill Stream | 85/60 | 6.7 s |
| 22 | I pay Petch the promised one copper, then go inside the mill to turn in the Marsh Adder contract. | Erzähler | open_run_duration | Pay Petch and turn in the quest | Durn's mill | 85/60 | 17.9 s |
| 23 | "Done — one stroke, and the skin, fang and sac are gathered. The snake's on the gravel bar if you want to see it. The contract pays at the G… | Erzähler | open_run_duration | Answer the miller and set off toward town for soup and the Guild turn-in | soup stall by the mere-shore | 85/60 | 20.8 s |
| 24 | "Two fish stews — that's six coppers up front, yes?" I hand her the coins and give Petch his bowl. | Erzähler | open_run_duration | Pay the confirmed price for two fish stews and keep the soup promise to Petch | soup stall by the mere-shore | 85/60 | 12.5 s |
| 25 | "Six coppers for the two fish stews, as you say." I count six coppers into her palm and give Petch his bowl. | Erzähler | open_run_duration | Complete the confirmed soup purchase | soup stall by the mere-shore | 85/60 | 17.1 s |
| 26 | #pay dec.pay.t20.1 | System (Befehl) | open_run_duration | Pay the confirmed 6 cp for two fish stews and keep the soup promise to Petch | soup stall by the mere-shore | 85/60 | 3.0 s |
| 27 | The stew is paid — one bowl for you, Petch, as promised. I take my own bowl and eat, then head for the Adventurers' Guild hall to turn in th… | Erzähler | open_run_duration | Keep the soup promise and turn in the quest at the Guild hall | Adventurers' Guild hall, Glassmere | 85/60 | 19.8 s |
| 28 | #assign WIL 2 VIT 2 INT 1 | System (Befehl) | open_run_duration | Spend the 5 free stat points from leveling up | Adventurers' Guild hall, Glassmere | 85/60 | 3.1 s |
| 29 | "Is there anything else on the board suited to a level-two novice? Preferably a hunt or escort with decent pay." | Erzähler | open_run_duration | Ask the clerk for the next contract | Adventurers' Guild hall, Glassmere | 85/60 | 9.7 s |
| 30 | "The wolves at Fold Hollow — I'll take that one. Please stamp it for me. | Erzähler | open_run_duration | Accept the wolf hunt contract at the Guild desk | Adventurers' Guild hall, Glassmere | 85/60 | 9.3 s |
| 31 | I head east out of the city up the gorse track toward Fold Hollow with Petch, to meet shepherd Dredd at the fold gate. | Erzähler | open_run_duration | Travel to Fold Hollow for the stamped wolf hunt | the gorse hills around Fold Hollow | 85/63 | 15.7 s |
| 32 | I set up downwind of the gorse before dusk with my sword ready, and wait with Dredd's dog for the wolves to come to the fold. | Erzähler | open_run_duration | Ambush the wolves at dusk near the fold | the gorse hills around Fold Hollow | 85/63 | 17.3 s |
| 33 | I charge the lead wolf before it can circle me, swinging my sword at Gray Wolf A. | Engine (Menü/Rückfrage) | open_run_duration | Open the fight against the closest wolf | the gorse hills around Fold Hollow | 85/63 | 4.3 s |
| 34 | I use Heavy Slash on Gray Wolf A. | Erzähler | open_run_duration | Answer clarify and attack lead wolf | the gorse hills around Fold Hollow | 85/63 | 10.6 s |
| 35 | I charge across the twenty paces to close with Gray Wolf A, then swing my sword at it with Heavy Slash. | Engine (Menü/Rückfrage) | open_run_duration | Close to ENGAGED range and attack the lead wolf | the gorse hills around Fold Hollow | 85/63 | 4.1 s |
| 36 | I sprint straight at Gray Wolf A to close into ENGAGED range, attacking only once I'm beside it. | Erzähler | open_run_duration | Close distance with the lead wolf | the gorse hills around Fold Hollow | 85/63 | 13.9 s |
| 37 | I rush the last five paces to close fully into ENGAGED range with Gray Wolf A. | Erzähler | open_run_duration | Close with the lead wolf | the gorse hills around Fold Hollow | 85/63 | 13.4 s |
| 38 | I swing my sword at Gray Wolf A with Heavy Slash. | Erzähler | open_run_duration | Attack the lead wolf from ENGAGED range | the gorse hills around Fold Hollow | 76/63 | 16.6 s |
| 39 | I use Heavy Slash on Gray Wolf B. | Erzähler | open_run_duration | Kill the next biggest wolf | the gorse hills around Fold Hollow | 70/63 | 11.9 s |
| 40 | I use Heavy Slash on Gray Wolf D. | Erzähler | open_run_duration | Kill the old grizzled wolf | the gorse hills around Fold Hollow | 64/63 | 11.2 s |
| 41 | I use Heavy Slash on Gray Wolf D to finish it. | Erzähler | open_run_duration | Kill the crippled old wolf | the gorse hills around Fold Hollow | 63/63 | 11.2 s |
| 42 | I finish Gray Wolf C with a Basic Attack before it can slip away. | Erzähler | open_run_duration | Finish the last wolf | the gorse hills around Fold Hollow | 62/63 | 13.2 s |
| 43 | I finish Gray Wolf C with a Heavy Slash. | Erzähler | open_run_duration | Kill the last wolf | the gorse hills around Fold Hollow | 62/63 | 15.7 s |
| 44 | #assign STR 2 VIT 2 WIL 1 | System (Befehl) | open_run_duration | Spend level-up points on fighter stats | the gorse hills around Fold Hollow | 62/63 | 3.1 s |
| 45 | "Aye, that's me. All four are down — your flock's safe. I'll head back to the Guild to report it done." | Erzähler | open_run_duration | Confirm the kill with the shepherd and return to the Guild hall to turn in the completed w… | the gorse hills around Fold Hollow | 62/63 | 12.8 s |
| 46 | I take the coin with a nod. "Much obliged, Dredd — I'll drink to the flock tonight. Now I'll get this slip turned in before the Guild closes… | Erzähler | open_run_duration | Accept the shepherd's thanks and return to turn in the contract | Adventurers' Guild hall, Glassmere | 62/67 | 22.8 s |
| 47 | #assign STR 2 VIT 2 WIL 1 | System (Befehl) | open_run_duration | Spend level-up points on fighter stats | Adventurers' Guild hall, Glassmere | 62/67 | 3.5 s |
| 48 | I walk over to the Novice board and read the fresh notices, looking for a suitable next contract. | Erzähler | open_run_duration | Find the next job at the Guild board | Adventurers' Guild hall, Glassmere | 62/67 | 12.0 s |
| 49 | I take the Webbed Kiln slip to the clerk and ask him to register it, telling him I mean to bring the pickpocket boy Petch along as a second … | Erzähler | open_run_duration | Accept the spider contract with a companion plan | Adventurers' Guild hall, Glassmere | 62/67 | 15.9 s |
| 50 | I find Petch near the mere-shore and tell him the spider contract is signed — we'll meet at dawn instead of walking out in the dark, and I a… | Erzähler | open_run_duration | Find Petch, agree on dawn departure, and secure lodging for the night | soup stall by the mere-shore | 62/68 | 16.3 s |
| 51 | I buy a bowl of soup from the stall woman and ask if the Lens and Ladle up the slope has a cheap bed for the night. | Erzähler | open_run_duration | Eat and secure lodging for the night | soup stall by the mere-shore | 62/68 | 13.6 s |
| 52 | I walk up the slope to the Lens and Ladle, tell Odo that Breda's stall sent me, and pay five coppers for a straw pallet in the common room, … | Erzähler | open_run_duration | Get lodging and sleep | Lens and Ladle | 62/69 | 19.1 s |
| 53 | I pay Odo the five coppers for the straw pallet in the common room, take the blanket, and settle in to sleep until morning. | Erzähler | open_run_duration | Secure lodging and sleep until dawn | Lens and Ladle | 62/69 | 15.4 s |
| 54 | I pay Odo six coppers for the pallet and blanket, then sleep until morning. | Erzähler | open_run_duration | Pay the agreed six coppers and sleep until bellrise | Lens and Ladle | 130/84 | 20.5 s |
| 55 | I buy the blanket from Odo for a copper, then head out to find Petch and head to Hartwell Brickworks for the Webbed Kiln contract. | Erzähler | open_run_duration | Finish the stay and start the spider hunt with Petch | Lens and Ladle | 130/84 | 32.9 s |
| 56 | I leave the blanket and tell Petch, "Lead the way to the Hartwell Brickworks gate," then we set out along the mill road east. | Erzähler | open_run_duration | Travel with Petch to Hartwell Brickworks for the Webbed Kiln contract | Hartwell Brickworks | 130/84 | 30.5 s |
| 57 | Petch, which of the sheds did the brick workers use most? I'll scout that one first — I move up to the gate slowly and watch the webbed door… | Erzähler | open_run_duration | Scout the spider-infested sheds before entering | Hartwell Brickworks | 130/84 | 17.2 s |
| 58 | I draw my sword, keep my eyes on the third shed's dark, and back toward Petch's wall — I ask him to stay put while I call out the spiders by… | Erzähler | open_run_duration | Provoke the hidden spider from a safe distance before entering | Hartwell Brickworks | 130/84 | 23.6 s |
| 59 | I charge the spider at the second shed's lintel and strike it with my sword. | Engine (Menü/Rückfrage) | open_run_duration | Fight the cellar-spiders for the Webbed Kiln contract | Hartwell Brickworks | 130/84 | 5.8 s |
| 60 | I charge the pale spider at the second shed's lintel and strike it with my sword. | Engine (Menü/Rückfrage) | open_run_duration | Attack the closest cellar-spider at the second shed | Hartwell Brickworks | 130/84 | 4.6 s |
| 61 | I use Heavy Slash on the pale spider at the second shed's lintel. | Engine (Menü/Rückfrage) | open_run_duration | Attack the lintel spider with a named skill | Hartwell Brickworks | 130/84 | 3.9 s |
| 62 | I use Heavy Slash on the pale cellar-spider in the second shed. | Engine (Menü/Rückfrage) | open_run_duration | Attack the spider with the named skill | Hartwell Brickworks | 130/84 | 6.0 s |
| 63 | I use Heavy Slash on the pale cellar-spider at the second shed, moving to face it at its webbed doorway. | Engine (Menü/Rückfrage) | open_run_duration | Attack the spider with the named skill | Hartwell Brickworks | 130/84 | 5.1 s |
| 64 | I step into the third shed through its webbed doorway, sword ready, to face whatever is hiding inside. | Erzähler | open_run_duration | Enter the third shed to engage the cellar-spider there | the third shed of Hartwell Brickworks | 130/84 | 13.2 s |
| 65 | I use Heavy Slash on Cellar-Spider A. | Erzähler | open_run_duration | Attack the confirmed Cellar-Spider A with my skill | the third shed of Hartwell Brickworks | 130/84 | 11.5 s |
| 66 | I close the ten feet and engage Cellar-Spider A, then use Heavy Slash on it. | Erzähler | open_run_duration | Move into reach and attack the spider | the third shed of Hartwell Brickworks | 115/84 | 10.9 s |
| 67 | I use Heavy Slash on Cellar-Spider A again to finish it. | Erzähler | open_run_duration | Kill the wounded cellar-spider | the third shed of Hartwell Brickworks | 115/84 | 10.2 s |
| 68 | #assign VIT 3 WIL 2 | System (Befehl) | open_run_duration | Spend level-up points | the third shed of Hartwell Brickworks | 115/84 | 3.4 s |
| 69 | I step back out through the torn web to Petch. "One down. Two more — are the rest in these sheds too, or do you know where?" | Erzähler | open_run_duration | Continue the Webbed Kiln hunt with Petch's guidance | the third shed of Hartwell Brickworks | 115/84 | 12.2 s |
| 70 | "Give me that rag, Petch — better a rag than a torn sleeve." I wrap the shoulder, then move to the fourth shed, tear through its webbed door… | Erzähler | open_run_duration | Accept Petch's rag, bind the wound, and enter the fourth shed to fight the next cellar-spi… | the fourth shed of Hartwell Brickworks | 115/85 | 20.7 s |
| 71 | I close the ten feet and use Heavy Slash on Cellar-Spider B. | Erzähler | open_run_duration | Attack the confirmed spider in the fourth shed | the fourth shed of Hartwell Brickworks | 100/85 | 8.7 s |
| 72 | I use Heavy Slash on Cellar-Spider B again to finish it. | Erzähler | open_run_duration | Kill the wounded cellar-spider | the fourth shed of Hartwell Brickworks | 100/85 | 16.2 s |
| 73 | I level-up: #assign VIT 3 WIL 2. Then I cut loose from the web and step out to Petch. "Two down. One left — the fifth shed. Stay back a pace… | Erzähler | open_run_duration | Spend level-up points and move to the third shed for the last spider | the fourth shed of Hartwell Brickworks | 100/85 | 15.6 s |
| 74 | I nod to Petch. "You hear that toll too? Sounded like it came from the kiln shed. I'm going in — stay where you are." I walk to the fifth sh… | Erzähler | open_run_duration | Enter the fifth shed for the final spider, wary of the mysterious toll | the fifth shed of Hartwell Brickworks | 100/86 | 18.2 s |
| 75 | I call back to Petch, "Alive — hold the yard." Then I follow the tracks toward the open kiln door, sword up, and peer inside without steppin… | Erzähler | open_run_duration | Investigate the kiln and the toll for the final spider | the fifth shed of Hartwell Brickworks | 100/86 | 19.1 s |
| 76 | I step back from the kiln door for room, then use Heavy Slash on the spider leg at the threshold. | Engine (Menü/Rückfrage) | open_run_duration | Strike the emerging spider at the kiln door | the fifth shed of Hartwell Brickworks | 100/86 | 5.5 s |
| 77 | I wait at the threshold with my sword ready, watching the leg — if the creature comes out far enough to show itself as a target, I strike it… | Erzähler | open_run_duration | Bait the kiln creature into a targetable position | the fifth shed of Hartwell Brickworks | 100/86 | 15.3 s |
| 78 | I use Heavy Slash on Cellar-Spider C. | Erzähler | open_run_duration | Attack the third spider | the fifth shed of Hartwell Brickworks | 71/86 | 9.5 s |
| 79 | I strike Cellar-Spider C again with Heavy Slash. | Erzähler | open_run_duration | Finish the third spider with Heavy Slash | the fifth shed of Hartwell Brickworks | 56/86 | 14.3 s |
| 80 | I finish it with a Heavy Slash to Cellar-Spider C. | Erzähler | open_run_duration | Kill the final spider | the fifth shed of Hartwell Brickworks | 56/86 | 11.0 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 3 (notiert vor Zug 4): Warrior style calls for repaying kindness; a hungry boy may become a local contact at the Guild.
- zu Zug 5 (notiert vor Zug 6): Boy is still at the counter, half-interested; the brickworks job warns its vermin bite above their rank.
- zu Zug 8 (notiert vor Zug 9): Registration confirmed; clerk says the miller may be unreliable about paying the boy, so I offered to pay the boy myself.
- zu Zug 9 (notiert vor Zug 10): Contract ACTIVE 0/1; engine blocked the wage offer as party-forming but the boy accepted in narration — I'll treat him as a hired runner paid in person, not a party member.
- zu Zug 10 (notiert vor Zug 11): Petch's pickpocket trait listed but he kept his word about the coin pouch; watching it.
- zu Zug 11 (notiert vor Zug 12): Engine blocked the earlier combined move as 'not arrived' at the pond, though narration showed Durn leading us there — I'll act from the confirmed pond location now.
- zu Zug 15 (notiert vor Zug 16): The adder isn't in the active scene yet despite narration placing us at the pond; only Petch and Miller are present, so the encounter must be triggered by travelling to the reed banks.
- zu Zug 16 (notiert vor Zug 17): HUD says 'Present: nobody besides Alaric' though Petch led me here; also adder count is L1-1, single beast. Also 'Marsh Adder' quest still shows 0/1.
- zu Zug 19 (notiert vor Zug 20): Ambush crit one-shot the adder; quest marked READY FOR TURN-IN, loot acquired, +60 XP.
- zu Zug 22 (notiert vor Zug 23): Miller can't pay or stamp a Guild contract at his mill; must return to a Guild hall to turn in. Petch still has the copper and awaits soup.
- zu Zug 24 (notiert vor Zug 25): Merchant named the binding total (six for two) after my open offer; the prior NOT BOUGHT should clear once she takes the coins.
- zu Zug 26 (notiert vor Zug 27): Purchase confirmed: 6 cp paid, wallet 24 cp. Stew bowls should now be in hand after payment cleared.
- zu Zug 27 (notiert vor Zug 28): Engine accepted the Guild turn-in and level-up despite the offer.accept refusal for stew; purchase was confirmed separately by the PAY card.
- zu Zug 28 (notiert vor Zug 29): Turn-in and level-up confirmed; wallet 59 cp, stat points spent. Petch left without the promised copper at the mill being settled on-screen — the promise note still stands.
- zu Zug 31 (notiert vor Zug 32): Petch did not show at the corner; travelled alone. Contract is READY, 0/4 kills.
- zu Zug 35 (notiert vor Zug 36): System rejects combined charge+attack even when movement is declared; trying movement as its own action first.
- zu Zug 37 (notiert vor Zug 38): Closing worked in steps; wolf A now ENGAGED, dog covering left flank.
- zu Zug 38 (notiert vor Zug 39): Combat panel shows Wolf C last in turn order after Alaric, though round 1 listed A there; minor ordering inconsistency. Sheepdog and Dredd are nearby but not yet involved.
- zu Zug 48 (notiert vor Zug 49): Board is German-labeled (Annehmen/Warenangebot) though text is English; ring quest remains on the board.
- zu Zug 49 (notiert vor Zug 50): Clerk warned spiders hunt at dusk; waiting for morning avoids the disadvantage.
- zu Zug 50 (notiert vor Zug 51): Petch wasn't at the mere-shore despite the promise; the dawn meeting stands, but I'll need to find him in the morning.
- zu Zug 52 (notiert vor Zug 53): Engine refused the pallet purchase earlier because Odo's offer lacked a binding total; now he stated five coppers plus a copper blanket. Chalk sigil with fresh mana on the slope milestone — not Guild work.
- zu Zug 55 (notiert vor Zug 56): Engine keeps refusing the blanket purchase despite Odo naming a copper price twice; abandoned it. Arrival at the brickworks not yet confirmed by the engine.
- zu Zug 56 (notiert vor Zug 57): Goal 'find Petch' can be marked done; arrival at Hartwell Brickworks now confirmed by HUD.
- zu Zug 62 (notiert vor Zug 63): Repeated target refusals name the active scene as Petch only — the spider may need to be engaged directly before it can be targeted.
- zu Zug 63 (notiert vor Zug 64): Target refusals name the active scene as Petch; the shed spiders may only become targetable once entered directly.
- zu Zug 72 (notiert vor Zug 73): Level 6 gained; Heavy Slash upgraded to P2; new chitin plate looted.
- zu Zug 73 (notiert vor Zug 74): A mysterious bell-like toll came from the kiln end — possibly more than just spiders in the fifth shed.
- zu Zug 75 (notiert vor Zug 76): The pale curled shape and toll suggest something besides the third spider may be inside the kiln; the quest target may still be separate.
- zu Zug 76 (notiert vor Zug 77): The leg at the threshold is scenery, not yet a targetable actor — no valid target in the active scene yet.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t15 | 19 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t29 | 38 | 4 | – | nein | 4 | gewonnen, 360 XP |
| enc.t50 | 66 | 1 | – | nein | 1 | gewonnen, 360 XP |
| enc.t54 | 71 | 1 | – | nein | 1 | gewonnen, 360 XP |
| enc.t60 | 78 | 1 | – | nein | 1 | gewonnen, 515 XP |

## Quests

- **Marsh Adder by the Mill Stream** — active (Zug 9) → completed (Zug 27), READY
  - Aufgabe: Kill 1 1 marsh adder at the reed banks of the Mill Stream below Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 1 marsh adder killed at the reed banks of the Mill Stream below Glassmere.
- **Four Wolves worrying the Fold Hollow sheep** — active (Zug 30) → completed (Zug 46)
  - Aufgabe: Kill 4 4 gray wolves at the gorse hills around Fold Hollow. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 4 gray wolves killed at the gorse hills around Fold Hollow.
- **Webbed Kiln: three cellar-spiders at Hartwell Brickworks** — active (Zug 49)
  - Aufgabe: Kill 3 3 cellar-spiders at the abandoned drying sheds of Hartwell Brickworks. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 3 cellar-spiders killed at the abandoned drying sheds of Hartwell Brickworks.

## Auffälligkeiten

- Zug 5, Nachricht 9 (planner_repaired): the planner's first answer needed a repair
- Zug 7, Nachricht 13 (planner_failed): the planner failed: pay seq 2: the money "Two silver" is no single amount in his message (money_not_found); quote his exact coin words, or null when he names none
- Zug 7, Nachricht 13 (planner_repaired): the planner's first answer needed a repair
- Zug 9, Nachricht 17 (planner_repaired): the planner's first answer needed a repair
- Zug 10, Nachricht 19 (planner_repaired): the planner's first answer needed a repair
- Zug 13, Nachricht 25 (planner_repaired): the planner's first answer needed a repair
- Zug 15, Nachricht 29 (planner_repaired): the planner's first answer needed a repair
- Zug 21, Nachricht 41 (planner_failed): the planner failed: pay seq 2: the money "copper" continues in his words; quote the complete amount he hands over, or null when he names no complete amount
- Zug 21, Nachricht 41 (planner_repaired): the planner's first answer needed a repair
- Zug 25, Nachricht 49 (planner_repaired): the planner's first answer needed a repair
- Zug 27, Nachricht 53 (planner_repaired): the planner's first answer needed a repair
- Zug 52, Nachricht 104 (extraction_repaired): the extractor's first answer needed a repair
- Zug 54, Nachricht 107 (planner_repaired): the planner's first answer needed a repair
- Zug 55, Nachricht 109 (planner_repaired): the planner's first answer needed a repair
- Zug 55, Nachricht 110 (extraction_repaired): the extractor's first answer needed a repair
- Zug 59, Nachricht 117 (planner_repaired): the planner's first answer needed a repair
- Zug 63, Nachricht 125 (planner_repaired): the planner's first answer needed a repair
- Zug 76, Nachricht 151 (planner_repaired): the planner's first answer needed a repair
- Spieler: 22× keine gültige JSON-Entscheidung (Züge 5, 15, 19, 20, 24, 26, 31, 32, 35, 37, 40, 43, 48, 51, 56, 59, 62, 63, 64, 70, 76, 78)
- Einrichtung: reload restored test chat "Avereth Live 20261207-230038Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 2, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: thread_change 6, guild_canon 1, engine_owned_memory 1, party_decision 3, no_go 2, engine_owned_fact 4, scene_context 10, population 2, schema 5, world_rule 7, engine_owned_combat 2, time_authority 2, anchor_first_contact 1, regard_evidence 1, offer 5, group_unclear 1, passage 2, arrival_evidence 1, travel_time 1, regard_holder 1, quest_count 1, standpoint_evidence 2, attack_commitment 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 22/80 Erstantworten ungültig (27.5 %); 22 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 87 | 14 | 1.2 s | 2.6 s | 14550 | 12800 | 128 | 49 | stop 87 | 0 |
| narrator | 60 | 0 | 4.8 s | 8.1 s | 13128 | 8960 | 483 | 105 | stop 60 | 0 |
| extract | 62 | 2 | 4.0 s | 7.3 s | 16345 | 13568 | 576 | 297 | stop 62 | 0 |
| board | 1 | 0 | 13.3 s | 13.3 s | 3307 | 3072 | 1839 | 520 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 23:03 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 14.5 s) | 0:39 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 17:01 min — Median 12.8 s, p90 20.5 s, max 32.9 s |
| 80 Züge, Spieler-Entscheidung | 2:00 min — Median 1.3 s, 22 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:08 min / 0:13 min / 5:34 min / 4:43 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 14.3 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 9:31 min, 80 Züge ≈ 19:01 min (ohne Einrichtung) |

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
