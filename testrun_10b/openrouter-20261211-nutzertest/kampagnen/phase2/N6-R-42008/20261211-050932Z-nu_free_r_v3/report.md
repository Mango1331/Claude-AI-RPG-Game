# Avereth Live-Test 20261211-050932Z-nu_free_r_v3

## Kurzfassung

- **Ergebnis:** abgebrochen: unerwarteter UI-Zustand — turn 59: 4 HUD looks in one turn without playing it
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** rogue (rogue.razor_cut, rogue.piercing_thrust) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nu_free_r_v3 („Nutzertest freie Kampagne Rogue (Nutzerprofil)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Rogue: quiet and quick, careful with his coin, likes to slip past trouble when he can.
- **Züge:** 59 · **Dauer:** 12:25 min · **LLM-Aufrufe der Engine/des Erzählers:** 146
- **Beobachtete Abdeckung:** 10 unterschiedliche gebuchte Reiseziele · 2 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 6
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | adb2d3ca8c58 (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8161, Start 16.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/N6-R-42008/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/N6-R-42008/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 683 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261211-050932Z-nu_free_r_v3“, Seed 42008 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | rogue | Engine (Menü/Rückfrage) | creation_complete | choose rogue class | public roadside verge outside Ashbridge | 80/60 | 3.5 s |
| 2 | razor cut and piercing thrust | Engine (Menü/Rückfrage) | creation_complete | finish rogue creation | public roadside verge outside Ashbridge | 80/60 | 3.2 s |
| 3 | *i make my way to the adventurers guild in Ashbridge* | Erzähler | open_run_duration | go to the guild | Adventurers' Guild hall, Ashbridge | 80/60 | 14.1 s |
| 4 | *i walk up to the counter and say* hello im alaric and im here to register | Erzähler | open_run_duration | register at the guild | Adventurers' Guild hall, Ashbridge | 80/60 | 7.6 s |
| 5 | just alaric *i say and take the pen. i pay the 20 gold and sign* | Erzähler | open_run_duration | register as alaric | Adventurers' Guild hall, Ashbridge | 80/60 | 8.1 s |
| 6 | *i nod my thanks and go over to the board to look at the notices* | Erzähler | open_run_duration | look at the questboard | Adventurers' Guild hall, Ashbridge | 80/60 | 6.8 s |
| 7 |  | Erzähler | open_run_duration | take the serpent kill job | Adventurers' Guild hall, Ashbridge | 80/60 | 6.3 s |
| 8 | *i tuck the slip away and head out to the quarry track east of the city, watching the verge as i go* | Erzähler | open_run_duration | head out to hunt the adder | the old quarry track east of Ashbridge | 80/60 | 7.6 s |
| 9 | *i walk the narrow stretch slowly, eyes on the warm grass at the ruts edge, looking for the adder* | Erzähler | open_run_duration | hunt the adder along the track | the old quarry track east of Ashbridge | 80/60 | 7.4 s |
| 10 | *i slide a step closer on the ruts and drive a quick thrust at the adders head before it can lift* | Erzähler | open_run_duration | ambush the unaware adder | the old quarry track east of Ashbridge | 80/60 | 7.0 s |
| 11 | *i wipe the blade clean and turn back toward town, contract done. one adder was the whole job* | Erzähler | open_run_duration | head back to the guild | Ashbridge | 80/60 | 6.7 s |
| 12 | *i touch the beam lightly as i pass, then head up the street to the guild hall* | Erzähler | open_run_duration | turn in the adder contract | Adventurers' Guild hall, Ashbridge | 80/60 | 8.9 s |
| 13 |  | Erzähler | open_run_duration | turn in the adder contract | Adventurers' Guild hall, Ashbridge | 80/60 | 6.3 s |
| 14 | *i pocket the coin and take the wolf job at the drove ford, more money for less digging* | Erzähler | open_run_duration | accept the wolf pack quest | Adventurers' Guild hall, Ashbridge | 80/60 | 7.3 s |
| 15 | *i head out west toward the drovers way* | Erzähler | open_run_duration | travel to the drove ford | the alder thickets around the Drove Ford, Ashbridge countryside | 80/60 | 7.9 s |
| 16 | *i keep low and quiet, following the tracks along the waters edge toward the alders, watching for where the pack beds down* | Erzähler | open_run_duration | track the wolf pack | the alder thickets around the Drove Ford, Ashbridge countryside | 80/60 | 7.6 s |
| 17 | *i move upstream toward where the stick cracked, staying in the alder cover and watching ahead* | Erzähler | open_run_duration | sneak toward the noise | the alder thickets around the Drove Ford, Ashbridge countryside | 80/60 | 11.0 s |
| 18 | *i back off quietly out of sight and listen at a distance, counting the breathing* | Erzähler |  | count the wolves before deciding | the alder thickets around the Drove Ford, Ashbridge countryside | 80/60 | 7.2 s |
| 19 | five of them and im level two *i mutter and back out of the thickets toward the ford, keeping the den marked in my head* | Erzähler | open_run_duration | retreat from the five-wolf den | the Drove Ford | 80/60 | 9.0 s |
| 20 | #assign dex 3 vit 2 | System (Befehl) | open_run_duration | finally spend the free stat points | the Drove Ford | 80/60 | 3.2 s |
| 21 | #assign AGI 3 VIT 2 | System (Befehl) | open_run_duration | spend free stat points with correct stat names | the Drove Ford | 80/60 | 3.3 s |
| 22 | too many for me alone *i mutter and head back along the drove lane toward town* | Erzähler | open_run_duration | give up the wolf job for now | Ashbridge | 80/60 | 8.7 s |
| 23 | *i clean the adder blood off my dagger at a trough, then head into the guild hall and look at the board for something at my level* | Erzähler | open_run_duration | wipe dagger, check board for easier job | Adventurers' Guild hall, Ashbridge | 80/60 | 8.5 s |
| 24 |  | Erzähler | open_run_duration | take the brand iron job, fits a rogue and my level | Adventurers' Guild hall, Ashbridge | 80/60 | 6.8 s |
| 25 | *i shake my head* nah thanks. im off to the kiln then *i say and head out along the quarry track* | Erzähler | open_run_duration | head out to the bramble kiln | bramble-covered lime kiln | 80/60 | 17.7 s |
| 26 | *i look around the kiln site and search the fire-mouth and lean-to for the brand iron* | Erzähler | open_run_duration | search for the iron | bramble-covered lime kiln | 80/60 | 10.5 s |
| 27 | easy now *i say quietly and step back a few paces, giving her the den* | Engine (Menü/Rückfrage) | open_run_duration | back off from the vixen | bramble-covered lime kiln | 80/60 | 4.2 s |
| 28 |  | Erzähler | open_run_duration | grab the iron and leave her be | bramble-covered lime kiln | 80/60 | 9.6 s |
| 29 |  | Erzähler | open_run_duration | back away and leave the vixen her den | bramble-covered lime kiln | 80/60 | 8.9 s |
| 30 | *i keep the iron low and back away slow toward the track, no sudden moves* | Erzähler | open_run_duration | leave the vixen her den and head back | the track | 80/60 | 9.1 s |
| 31 | *i put the iron away and take the track east toward the city* | Erzähler | open_run_duration | head back to the guild with the iron | Adventurers' Guild hall, Ashbridge | 80/60 | 10.8 s |
| 32 | *i step up to the clerk's window and say* the brand iron is back from the kiln. both slips are done | Erzähler | open_run_duration | turn in both slips | Adventurers' Guild hall, Ashbridge | 80/60 | 9.3 s |
| 33 | #assign dex 3 vit 2 | System (Befehl) | open_run_duration | spend stat points | Adventurers' Guild hall, Ashbridge | 80/60 | 3.3 s |
| 34 | #assign AGI 3 PER 2 | System (Befehl) | open_run_duration | spend stat points correctly | Adventurers' Guild hall, Ashbridge | 80/60 | 3.3 s |
| 35 | the wolf slip too *i say and set it on the counter* four wolves at the drove ford | Erzähler | open_run_duration | turn in wolf slip | Adventurers' Guild hall, Ashbridge | 80/60 | 8.0 s |
| 36 | *i take the boars slip from the board* | Erzähler | open_run_duration | take the boars job | Adventurers' Guild hall, Ashbridge | 80/60 | 12.1 s |
| 37 | *i pocket the slips and head south out of the walls toward the stubbles while the light holds* | Erzähler | open_run_duration | head to the stook-yards at last light | the stook-yards and stubble fields south of Ashbridge countryside | 80/60 | 10.2 s |
| 38 | *i move quiet along the fence line toward the closer huffing sound, dagger out, listening for the second one* | Erzähler | open_run_duration | stalk the boar | the stook-yards and stubble fields south of Ashbridge countryside | 80/60 | 8.9 s |
| 39 | *i freeze for a heartbeat, then rush the near boar before it makes up its mind* | Erzähler |  | attack the near boar | the stook-yards and stubble fields south of Ashbridge countryside | 65/60 | 8.1 s |
| 40 | *i put my weight on the good leg and go for the deep stab before it settles on charging* | Erzähler |  | finish the boar with piercing thrust | the stook-yards and stubble fields south of Ashbridge countryside | 50/60 | 10.3 s |
| 41 |  | Erzähler | open_run_duration | finish the boar with a cheap hit | the stook-yards and stubble fields south of Ashbridge countryside | 50/60 | 9.1 s |
| 42 | #assign DEX 3 VIT 2 | System (Befehl) | open_run_duration | spend stat points | the stook-yards and stubble fields south of Ashbridge countryside | 50/60 | 3.3 s |
| 43 | #assign AGI 3 VIT 2 | System (Befehl) |  | spend stat points | the stook-yards and stubble fields south of Ashbridge countryside | 50/60 | 3.3 s |
| 44 | *i back away slow and quiet along the fence, keeping out of its line* | Erzähler | open_run_duration | disengage from the aware boar | the stook-yards and stubble fields south of Ashbridge countryside | 50/60 | 10.5 s |
| 45 | *i keep to the hedgerow and head for the track back, keeping an eye on the dark* | Erzähler | open_run_duration | leave the fields before that silence finds me | the track | 50/60 | 10.4 s |
| 46 | *i head for the gate and go in, meaning to find an inn and sleep till morning* | Erzähler | open_run_duration | get into town and rest | Ashbridge | 50/60 | 15.5 s |
| 47 | *i pick the quieter place, the one with the boar over the door, and knock* a room for the night | Erzähler |  | take a room at the Sow and Whistle | the Sow and Whistle | 50/60 | 10.2 s |
| 48 | just the room *i say and pay the 4 gold* | Erzähler | open_run_duration | take the room | the Sow and Whistle | 50/60 | 7.9 s |
| 49 | *i sleep until morning* | Erzähler | open_run_duration | rest and recover | the Sow and Whistle | 115/60 | 7.9 s |
| 50 | the hot food *i say and pay the 2 gold* | Erzähler | open_run_duration | buy breakfast | the Sow and Whistle | 115/60 | 10.2 s |
| 51 | *i finish my beer and head out to find the cobbler* | Erzähler | open_run_duration | get the boot fixed, then back to the guild board | Dritt's cobbler shop | 115/60 | 10.8 s |
| 52 | those instead, i need something that lasts | Erzähler | open_run_duration | buy the secondhand boots for 2.5 gold | Dritt's cobbler shop | 115/60 | 9.9 s |
| 53 | those fit fine *i say and pay the 2 gold* | Erzähler | open_run_duration | buy the boots | Dritt's cobbler shop | 115/60 | 10.7 s |
| 54 | dubbin too *i say and dig out the two coppers* | Engine (Menü/Rückfrage) | open_run_duration | buy the dubbin | Dritt's cobbler shop | 115/60 | 4.4 s |
| 55 | the dubbin for two coppers *i say and dig out the coins* | Engine (Menü/Rückfrage) | open_run_duration | buy the dubbin | Dritt's cobbler shop | 115/60 | 4.6 s |
| 56 | how much is that in gold? the coppers are all i have on me | Erzähler |  | ask the gold price for the dubbin | Dritt's cobbler shop | 115/60 | 9.4 s |
| 57 | right, one gold then *i say and pay for the dubbin* | Erzähler | open_run_duration | buy the dubbin for 1 gold | Dritt's cobbler shop | 115/60 | 10.3 s |
| 58 | *i take the dubbin and head up the street toward the guild quarter* | Erzähler | open_run_duration | take the dubbin and head out | Adventurers' Guild hall, Ashbridge | 115/60 | 32.4 s |
| 59 |  | – | open_run_duration | take the brand iron job |  |  | – **4 HUD looks in one turn without playing it** |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 7 (notiert vor Zug 8): narrator output was garbled and contradictory on turn 6 but settled on a coherent reading
- zu Zug 12 (notiert vor Zug 13): no turn-in control at the counter; status says the contract lives under the quests tab
- zu Zug 13 (notiert vor Zug 14): status bar still shows 5 free points, the assign command is not listed as a hud control
- zu Zug 14 (notiert vor Zug 15): status bar still shows 5 free points despite earlier assign attempts
- zu Zug 15 (notiert vor Zug 16): still 5 free points showing in status
- zu Zug 18 (notiert vor Zug 19): contract needs 4 kills of L4+ but im level 2, five asleep wolves is too many for a straight fight
- zu Zug 19 (notiert vor Zug 20): status bar still shows 5 free points, trying the assign command again before heading back
- zu Zug 20 (notiert vor Zug 21): assign failed before because stat names are STR/VIT/AGI/INT/PER/WIL, not dex
- zu Zug 21 (notiert vor Zug 22): assign worked this time, all points spent
- zu Zug 28 (notiert vor Zug 29): earlier turn failed because hud choice and text conflicted; quest brand iron shows done
- zu Zug 32 (notiert vor Zug 33): the adder slip was already turned in this morning, only the iron paid out now
- zu Zug 33 (notiert vor Zug 34): stats use long names, dex was unknown
- zu Zug 38 (notiert vor Zug 39): the cricket silence came from the farm tracks, not the boars — something else out there
- zu Zug 42 (notiert vor Zug 43): #assign rejected DEX, correct stat names are AGI etc
- zu Zug 43 (notiert vor Zug 44): HP only 50/115, second boar already suspicious — pushing the fight looks risky
- zu Zug 44 (notiert vor Zug 45): boars contract at 1/2, second boar left alive and suspicious — may come back for it
- zu Zug 47 (notiert vor Zug 48): engine wanted a confirmed price before booking the room
- zu Zug 55 (notiert vor Zug 56): the system refuses copper coins entirely, only gold exists in avereth
- zu Zug 58 (notiert vor Zug 59): the mossback warrens contract shows as no longer acceptable here, so i leave it

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t10 | 10 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t34 | 39 | 1 | – | nein | 1 | gewonnen, 255 XP |

## Quests

- **Serpent on the Quarry Track** — active (Zug 7) → completed (Zug 13)
  - Aufgabe: Kill 1 a grey-banded adder that has been striking at cart horses' hooves on the verge at the old quarry track east of Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 a grey-banded adder that has been striking at cart horses' hooves on the verge killed at the old quarry track east of Ashbridge.
- **Boars Rooting Up the Barley Stooks** — active (Zug 36)
  - Aufgabe: Kill 2 tusker boars breaking into the stook-yards at night at the stook-yards and stubble fields south of Ashbridge countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 tusker boars breaking into the stook-yards at night killed at the stook-yards and stubble fields south of Ashbridge countryside.
- **Wolf Pack at the Drove Ford** — active (Zug 14)
  - Aufgabe: Kill 4 the grey wolf pack that has pulled down two ewes and menaced the drovers at the alder thickets around the Drove Ford, Ashbridge countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 the grey wolf pack that has pulled down two ewes and menaced the drovers killed at the alder thickets around the Drove Ford, Ashbridge countryside.
- **Clear Mossback Warrens, Level 1** — expired (Zug 58), Dungeon loc.mossback_warrens Ebene 1
  - Aufgabe: Clear level 1 of Mossback Warrens. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Mossback Warrens is clear.
- **The Brand Iron at the Bramble Kiln** — active (Zug 24) → completed (Zug 32), READY
  - Aufgabe: A cooper's brass-bound brand iron was left behind at the old bramble-choked lime kiln off the quarry track and is to be found there and brought back to the Guild.
  - Endzustand: Marda Coppershold's brand iron is found at the kiln site and returned to the Adventurers' Guild hall in Ashbridge.

## Auffälligkeiten

- Zug 59 (Runner/UI): 4 HUD looks in one turn without playing it
- Zug 5, Nachricht 9 (planner_repaired): the planner's first answer needed a repair
- Zug 9, Nachricht 17 (planner_repaired): the planner's first answer needed a repair
- Zug 14, Nachricht 27 (cull_count): Wolf Pack at the Drove Ford: its objective counts 4, its texts say 4, 2 (for review)
- Zug 50, Nachricht 99 (planner_repaired): the planner's first answer needed a repair
- Zug 51, Nachricht 101 (planner_repaired): the planner's first answer needed a repair
- Spieler: 13× keine gültige JSON-Entscheidung (Züge 4, 11, 12, 16, 18, 19, 23, 33, 36, 38, 42, 53)
- Spieler: 1× Nachricht zu lang (Erzählung statt Spielerzug), einmal nachgefragt (Züge 22)
- Einrichtung: reload restored test chat "Avereth Live 20261211-050932Z-nu_free_r_v3" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 2, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: schema 2, collective_person 1, world_rule 6, ambient 2, guild_payout 1, engine_owned_fact 1, anchor_scope 1, plan_evidence 1, quest_count 1, anchor_first_contact 1, regard_value 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 12/69 Erstantworten ungültig (17.4 %); 14 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 49 | 4 | 0.9 s | 1.4 s | 15223 | 12800 | 98 | 26 | stop 49 | 0 |
| board | 3 | 1 | 6.6 s | 8.5 s | 3701 | 0 | 1962 | 579 | stop 3 | 0 |
| narrator | 47 | 0 | 2.5 s | 3.3 s | 13301 | 256 | 410 | 38 | stop 47 | 0 |
| extract | 47 | 0 | 1.6 s | 2.9 s | 11786 | 8960 | 260 | 145 | stop 47 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 12:25 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 16.0 s) | 0:40 min |
| 59 Züge, Spiel (Senden bis HUD nach der Extraktion) | 8:19 min — Median 8.3 s, p90 11.0 s, max 32.4 s |
| 59 Züge, Spieler-Entscheidung | 0:55 min — Median 0.8 s, 13 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 0:48 min / 0:20 min / 2:30 min / 1:29 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 9.4 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 6:16 min, 80 Züge ≈ 12:31 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 58 | – | 32.4 s | 8.3 s |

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
