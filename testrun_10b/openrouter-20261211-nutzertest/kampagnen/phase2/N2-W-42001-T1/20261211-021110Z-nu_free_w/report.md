# Avereth Live-Test 20261211-021110Z-nu_free_w

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** warrior (warrior.heavy_slash, warrior.cleave) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nu_free_w („Nutzertest freie Kampagne Warrior (Nutzerprofil)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Warrior: blunt and practical, likes clear jobs and a fair fight, friendly to people who are friendly to him.
- **Züge:** 82 · **Dauer:** 19:22 min · **LLM-Aufrufe der Engine/des Erzählers:** 216
- **Beobachtete Abdeckung:** 12 unterschiedliche gebuchte Reiseziele · 6 Kämpfe · 2 Verkäufe (66 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 9
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | c8b496b423a2 (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8181, Start 17.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/N2-W-42001-T1/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/N2-W-42001-T1/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261211-021110Z-nu_free_w“, Seed 42001 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 82 | 164 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | warrior *i say and pick warrior* | Engine (Menü/Rückfrage) | creation_complete | choose warrior class | public roadside verge outside Ashbridge | 80/60 | 3.3 s |
| 2 | heavy slash and cleave *i say* | Engine (Menü/Rückfrage) | creation_complete | pick starter skills | public roadside verge outside Ashbridge | 85/60 | 3.3 s |
| 3 | *i set off towards ashbridge to find the adventurers guild* | Erzähler | open_run_duration | head into town to the guild | Adventurers' Guild hall, Ashbridge | 85/60 | 15.5 s |
| 4 | *i walk up to the counter and say* hello im alaric and id like to register | Erzähler | open_run_duration | register at the guild | Adventurers' Guild hall, Ashbridge | 85/60 | 6.9 s |
| 5 | alright *i say and pay the 20 gold* | Erzähler | open_run_duration | register at the guild | Adventurers' Guild hall, Ashbridge | 85/60 | 6.8 s |
| 6 | no thank you *i say and go look at the questboard* | Erzähler | open_run_duration | look at the board | Adventurers' Guild hall, Ashbridge | 85/60 | 7.9 s |
| 7 |  | Erzähler | open_run_duration | take the serpent job | Adventurers' Guild hall, Ashbridge | 85/60 | 6.9 s |
| 8 | *i nod and head out the door toward the west gate, following the drovers road to the ford* | Erzähler | open_run_duration | head to millbrook ford | reed banks of the Millbrook ford | 85/60 | 8.7 s |
| 9 | *i approach the flattened tunnel carefully, watching where i put my feet* | Erzähler | open_run_duration | hunt the serpent in the reeds | reed banks of the Millbrook ford | 85/60 | 7.6 s |
| 10 | *i step back onto the gravel and raise my sword, bracing for its lunge* come on then | Erzähler | open_run_duration | fight the serpent | reed banks of the Millbrook ford | 85/60 | 7.9 s |
| 11 | *i step in fast and swing at its head* | Erzähler | open_run_duration | start the fight with a step-in attack | reed banks of the Millbrook ford | 84/60 | 7.6 s |
| 12 | *i wipe the blade clean on the reeds and head back along the drovers road to town* | Erzähler | open_run_duration | return to town with the kill | Ashbridge | 84/60 | 7.3 s |
| 13 | *i walk up to the counter* serpent at the ford is done *i say and hand over the slip* | Erzähler | open_run_duration | turn in the contract | Adventurers' Guild hall, Ashbridge | 84/60 | 7.3 s |
| 14 | #assign str 3 vit 2 | System (Befehl) | open_run_duration | spend free stat points | Adventurers' Guild hall, Ashbridge | 84/60 | 3.2 s |
| 15 | tuskers sound like my kind of work *i say and press the accept control on the new slip* | Erzähler | open_run_duration | take the tusker contract | Adventurers' Guild hall, Ashbridge | 84/60 | 8.5 s |
| 16 | *i take the slip and head out south toward the orchard meads* | Erzähler | open_run_duration | travel to the orchards | South Meads orchard walls | 84/60 | 9.5 s |
| 17 | *i walk over to the old fruit man and say* morning. im here about the tuskers, any sense where they're holed up? | Erzähler | open_run_duration | talk to the fruit man | South Meads orchard walls | 84/60 | 8.5 s |
| 18 | *i nod my thanks and head around by the pasture toward the thorn belt, keeping quiet* | Erzähler | open_run_duration | sneak toward the boar hollow | the thorn belt | 84/60 | 7.9 s |
| 19 | *i edge down the game trail into the hollow, slow and quiet, looking for the sleeping boars* | Erzähler | open_run_duration | sneak toward the boars | the thorn belt | 84/60 | 9.7 s |
| 20 | come on then *i growl and step in to meet it* | Erzähler | open_run_duration | step in and heavy slash the big boar | the thorn belt | 48/60 | 10.1 s |
| 21 | *i keep my eyes on the big one and press in with a heavy slash* | Engine (Menü/Rückfrage) |  | hit the big boar hard | the thorn belt | 48/60 | 7.3 s |
| 22 |  | Erzähler | open_run_duration | heavy slash the big boar | the thorn belt | 31/60 | 7.4 s |
| 23 | finish it *i rasp, setting my feet before it charges* | Erzähler | open_run_duration | heavy slash the big boar | the thorn belt | 14/60 | 9.1 s |
| 24 |  | Erzähler | open_run_duration | finish the boar with a basic attack | the thorn belt | 14/60 | 12.1 s |
| 25 | #assign str 3 vit 5 con 2 | System (Befehl) | open_run_duration | spend level points into strength and vitality | the thorn belt | 14/60 | 3.3 s |
| 26 | #assign STR 4 VIT 4 WIL 2 | System (Befehl) | open_run_duration | spend level points | the thorn belt | 14/60 | 3.3 s |
| 27 | #passives accept | System (Befehl) | open_run_duration | accept the passive | the thorn belt | 14/60 | 3.2 s |
| 28 | *i stay low and catch my breath, watching the two suspicious boars* | Erzähler | open_run_duration | recover and watch the boars before engaging | the thorn belt | 14/60 | 8.1 s |
| 29 | *i wait for my strength to return a bit before i do anything* | Engine (Menü/Rückfrage) | open_run_duration | recover first, one more boar needed but at 14 hp | the thorn belt | 14/60 | 3.8 s |
| 30 | for two hours *i say quietly, not taking my eyes off the sow* | Erzähler | open_run_duration | rest two hours | the thorn belt | 14/60 | 8.3 s |
| 31 | *i finally get up and search the dead tusker for anything useful, keeping one eye on the brush* | Erzähler | open_run_duration | loot the dead boar | the thorn belt | 14/60 | 7.2 s |
| 32 | *i wipe my gloves and get moving back toward the pasture side, keeping well clear of the far brush* | Erzähler | open_run_duration | accept the tusker contract and head home | the thorn belt | 14/60 | 16.2 s |
| 33 | *i ignore the pale thing by the ditch and keep limping on toward the orchard wall* | Erzähler | open_run_duration | head back to town, badly hurt | the thorn belt | 14/60 | 10.2 s |
| 34 | *i cut wide away from the orchard wall and make for the town gate, keeping clear of the torn sign* | Erzähler | open_run_duration | limp back to town, avoid the boars | the town gate | 14/60 | 9.3 s |
| 35 | *i shuffle through the gate with the last of the light and look for the nearest inn* | Erzähler | open_run_duration | get to an inn and rest | the Broken Spear | 14/65 | 9.2 s |
| 36 | room and supper *i say and count out 5 gold* | Erzähler | open_run_duration | pay for room and supper | the Broken Spear | 14/65 | 11.2 s |
| 37 | room and supper *i say and count out the 5 gold, then eat at the hearth bench before finding the stairs* | Erzähler | open_run_duration | pay for room and supper, then rest | the stairs | 130/68 | 16.1 s |
| 38 | *i skip the cold tray and head down the stairs out into the morning, making for the guild hall to check on the tusker count* | Erzähler | open_run_duration | go to the guild, check the tusker quest | Adventurers' Guild hall, Ashbridge | 130/68 | 17.0 s |
| 39 | right, back to the orchards then *i say and tuck the slip away. i head out of the hall south toward the orchard meads* | Erzähler | open_run_duration | hunt the second tusker boar | South Meads orchard walls | 130/68 | 8.9 s |
| 40 | *i nod to the old man* after the other big un *i say and look over at the east corner where the fresh rooting is* any idea what time they co… | Erzähler | open_run_duration | hunt the second tusker boar | South Meads orchard walls | 130/68 | 8.6 s |
| 41 | *i thank the old man for the advice and head over to the great old ash at the east corner to get a look at how best to climb it* | Erzähler | open_run_duration | scout the ash tree for the dusk ambush | the great old ash at the east corner | 130/68 | 9.3 s |
| 42 | *i climb up into the broad fork, settle my back against the trunk and keep an eye on the broken sill, waiting for dusk* | Erzähler | open_run_duration | climb the ash and wait for dusk | the great old ash at the east corner | 130/68 | 10.0 s |
| 43 | *i stay still in the fork and watch the sill, waiting to see how many there really are before i move* | Erzähler | open_run_duration | wait and count the boars from cover | the great old ash at the east corner | 130/68 | 11.2 s |
| 44 | *i drop from the fork and charge the big boar before it knows im there* | Erzähler | open_run_duration | drop down and ambush boar C | the great old ash at the east corner | 130/68 | 10.2 s |
| 45 | *i close the last step and swing the heavy slash into the bedded boar* | Erzähler | open_run_duration | attack boar C from ambush | the great old ash at the east corner | 115/68 | 8.7 s |
| 46 | *i press in and swing the heavy slash again before it can rally* | Erzähler | open_run_duration | finish the wounded boar with heavy slash | the great old ash at the east corner | 96/68 | 8.7 s |
| 47 | *i meet its last lunge with the heavy slash* | Erzähler | open_run_duration | finish boar C | the great old ash at the east corner | 96/68 | 8.4 s |
| 48 | #assign STR 3 VIT 2 | System (Befehl) | open_run_duration | spend stat points | the great old ash at the east corner | 96/68 | 3.3 s |
| 49 | *i shoulder the hide and tusks and start the walk back to the guild in ashbridge to turn in the contract* | Erzähler | open_run_duration | head back to ashbridge for turn-in | Adventurers' Guild hall, Ashbridge | 96/68 | 9.6 s |
| 50 | #assign STR 3 VIT 2 | System (Befehl) | open_run_duration | spend the stat points | Adventurers' Guild hall, Ashbridge | 96/68 | 3.3 s |
| 51 | *i pocket the gold and look over the new board. the serpent at the millbrook ford sounds like morning work* ill take that one *i say and acc… | Erzähler | open_run_duration | take the serpent job for tomorrow | Adventurers' Guild hall, Ashbridge | 96/68 | 8.2 s |
| 52 | *i head out and look for an inn nearby* | Erzähler | open_run_duration | find an inn for the night | the Broken Spear | 96/68 | 9.4 s |
| 53 | room supper and the bath *i say and pay seven gold* | Erzähler | open_run_duration | take room, supper, bath | the Broken Spear | 96/68 | 11.4 s |
| 54 | the hot tub *i say and hand her the two gold* | Erzähler | open_run_duration | pay for the hot bath | the Broken Spear | 96/68 | 10.2 s |
| 55 | *i sleep until morning, then eat something quick and head out the south road toward the millbrook ford* | Erzähler | open_run_duration | rest and head for the ford | reed banks of the Millbrook ford | 160/68 | 9.7 s |
| 56 | *i draw my sword and follow the fresh drag-marks along the waterline, careful where i put my feet* | Erzähler | open_run_duration | hunt the serpent | reed banks of the Millbrook ford | 160/68 | 7.7 s |
| 57 | *i give up the chase, back off a little from the fresh slide and settle down to wait quiet, sword across my knees* | Erzähler | open_run_duration | ambush the serpent at the waterline | reed banks of the Millbrook ford | 160/68 | 7.6 s |
| 58 | *i stay dead still on the log, only turning my head slow toward the sound, and wait to see what comes out of the reeds* | Erzähler | open_run_duration | wait and ambush the serpent | reed banks of the Millbrook ford | 160/68 | 8.9 s |
| 59 | *i lunge off the log before it strikes, basic attack at the head* | Erzähler | open_run_duration | attack the serpent first | reed banks of the Millbrook ford | 159/68 | 8.6 s |
| 60 | *i clean my blade and go looking along the waterline for the second serpent* | Erzähler | open_run_duration | hunt the second serpent | reed banks of the Millbrook ford | 159/68 | 9.1 s |
| 61 | *i follow the drag upstream, slow and low, toward the thick reed stand* | Erzähler | open_run_duration | hunt the second serpent into the reeds | the thick reed stand and its bed | 159/68 | 10.8 s |
| 62 | *i take the shed skin and then edge in slow, sword up, keeping to the edge of the tunnel to watch the dark water* | Erzähler | open_run_duration | loot the skin and creep toward the bed | deeper in, past the bed toward the dark water | 159/68 | 10.0 s |
| 63 | *i throw myself back off the soft edge as it strikes* | Erzähler | open_run_duration | open combat with the big serpent | deeper in, past the bed toward the dark water | 159/68 | 11.3 s |
| 64 | *i step in hard off the bed and swing at the head* | Erzähler | open_run_duration | close and strike the serpent | deeper in, past the bed toward the dark water | 159/68 | 10.5 s |
| 65 | *i pull my sword free and look around the pool for any more loot or signs of the serpents nest* | Erzähler | open_run_duration | look for loot | deeper in, past the bed toward the dark water | 159/68 | 14.0 s |
| 66 | *i step in to meet it and swing hard at the head* | Erzähler | open_run_duration | kill the third serpent | deeper in, past the bed toward the dark water | 158/68 | 8.4 s |
| 67 | *i wipe the blade clean and start walking back to ashbridge to turn in the quest and sell these skins* | Erzähler | open_run_duration | head back to town, turn in quest, sell loot | Ashbridge | 158/68 | 11.6 s |
| 68 | *i sign the ledger and take the 45 gold* thanks. anyone in town buying skins and fangs? *i ask as i gather the hides again* | Erzähler | open_run_duration | turn in quest, ask where to sell loot | Adventurers' Guild hall, Ashbridge | 158/68 | 16.0 s |
| 69 | #assign str 3 vit 2  *i head two doors over to the brass sign with the shears* | System (Befehl) | open_run_duration | spend stat points, sell hides to Hallow | Adventurers' Guild hall, Ashbridge | 158/68 | 3.5 s |
| 70 | #assign STR 3 VIT 2  *i walk two doors over to the brass sign with the shears* | System (Befehl) | open_run_duration | spend stat points and sell hides to Hallow | Adventurers' Guild hall, Ashbridge | 158/68 | 3.5 s |
| 71 | #assign STR 3 VIT 2 | System (Befehl) | open_run_duration | spend stat points properly this time | Adventurers' Guild hall, Ashbridge | 158/68 | 3.5 s |
| 72 | *i head two doors over to the brass sign with the shears* | Erzähler | open_run_duration | go sell hides to Hallow | Hallow's leatherworker shop | 158/68 | 11.7 s |
| 73 | deal, all of it for 26 *i say and hand over the hides and skins* | Erzähler |  | sell the hides and skins to Hallow | Hallow's leatherworker shop | 158/68 | 10.1 s |
| 74 | the hides and skins only, not the fangs. 26 *i say plain and let him take the teeth out of the pile* | Erzähler | open_run_duration | confirm the deal for 26 without fangs | Hallow's leatherworker shop | 158/68 | 10.9 s |
| 75 | thanks *i step out and ask a passer-by* wheres cordwainer row? im looking for a man called mendle, got some fangs to sell | Erzähler | open_run_duration | find Cordwainer Row | Hallow's leatherworker shop | 158/68 | 11.5 s |
| 76 | *i knock twice on the green door and wait* | Erzähler | open_run_duration | knock at mendles shop | Hallow's leatherworker shop | 158/68 | 12.4 s |
| 77 | selling fangs *i say and empty the small pouch on the counter, the seven serpent teeth and four boar tusks* | Erzähler | open_run_duration | sell the fangs to the apprentice | Hallow's leatherworker shop | 158/68 | 11.7 s |
| 78 | deal, forty for the lot *i say and leave the fangs on the counter* | Erzähler | open_run_duration | sell the fangs for 40 gold | Hallow's leatherworker shop | 158/68 | 10.9 s |
| 79 | thanks *i say and head back to the guild hall to look at the board* | Erzähler | open_run_duration | back to the guild hall | Adventurers' Guild hall, Ashbridge | 158/68 | 13.3 s |
| 80 | boars again i suppose the orchard pays best | Erzähler | open_run_duration | take the boar contract | Adventurers' Guild hall, Ashbridge | 158/68 | 13.4 s |
| 81 | aye the orchard job *i say* | Erzähler | open_run_duration | take the boar contract | Adventurers' Guild hall, Ashbridge | 158/68 | 8.5 s |
| 82 | *i take the slip and head for the south meads orchard* | Erzähler | open_run_duration | take the slip and head out | South Meads orchard walls | 158/68 | 11.6 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zum Start (notiert vor Zug 1): no class choice control listed on screen, only audio controls
- zu Zug 10 (notiert vor Zug 11): combat-start needed first probably; i open the fight with the step and basic attack together
- zu Zug 11 (notiert vor Zug 12): fight ended in one round, contract goal 1/1
- zu Zug 19 (notiert vor Zug 20): engine said voluntary arrival stealth not resolved earlier, but narrator moved me into the hollow anyway
- zu Zug 20 (notiert vor Zug 21): boar hits hard, 18 per gore, might want to watch hp
- zu Zug 24 (notiert vor Zug 25): two level ups at once, 10 free points total
- zu Zug 26 (notiert vor Zug 27): boars are suspicious and im at 14 hp, contract needs one more grown boar
- zu Zug 27 (notiert vor Zug 28): HP very low at 14/130 after the boar fight, passive accepted
- zu Zug 30 (notiert vor Zug 31): contract counts 2 kills already but says 1/2 defeated, could be worth a check at the guild
- zu Zug 31 (notiert vor Zug 32): contract says 1/2 defeated though two grown boars are dead, and the board still lists the tusker job as accept while status shows 1 open offer
- zu Zug 32 (notiert vor Zug 33): engine result was incomplete (world takeover) but narration carried on; that pale watcher in the ditch is new
- zu Zug 34 (notiert vor Zug 35): HUD still says the tusker quest is 1/2 defeated even though two grown boars are dead — worth checking at the guild once im patched up
- zu Zug 36 (notiert vor Zug 37): the engine refused my last input because it played out the payment; now the total was confirmed, paying it
- zu Zug 37 (notiert vor Zug 38): the supper question still hangs and the tray went cold; quest still shows 1/2 despite two boar kills
- zu Zug 38 (notiert vor Zug 39): the clerk confirmed the count works anywhere in the countryside, not a specific beast
- zu Zug 42 (notiert vor Zug 43): boar D shows only 41 hp next to boar C at 90, likely the young one the contract does not count
- zu Zug 43 (notiert vor Zug 44): boar D is the young one, so only C counts toward the contract
- zu Zug 45 (notiert vor Zug 46): boar C at 35 hp, second heavy slash should end it; raiding family may close in
- zu Zug 49 (notiert vor Zug 50): status bar still shows 5 free points after my earlier assign, maybe i leveled again without noticing
- zu Zug 50 (notiert vor Zug 51): assign finally shows 0 free points, the earlier double assign went through twice
- zu Zug 62 (notiert vor Zug 63): serpent has HP 20/20 and LONG reach; it struck first
- zu Zug 63 (notiert vor Zug 64): HUD needs a declared step closer before melee skills reach LONG
- zu Zug 65 (notiert vor Zug 66): quest already shows 2/2, this one is a free kill
- zu Zug 66 (notiert vor Zug 67): killed a third serpent, quest shows 3/2 and is ready for turn-in
- zu Zug 69 (notiert vor Zug 70): assign failed last time because i put the action text after it, so the command is its own message this turn
- zu Zug 70 (notiert vor Zug 71): the assign command keeps reading my action text as part of it, so this time it goes in alone with no walking
- zu Zug 77 (notiert vor Zug 78): the shop came up as hallows again instead of mendles, but the fang sale went through anyway

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t11 | 11 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t19 | 20 | 1 | – | nein | 1 | gewonnen, 450 XP |
| enc.t39 | 45 | 1 | – | nein | 1 | gewonnen, 450 XP |
| enc.t51 | 59 | 1 | – | nein | 1 | gewonnen, 75 XP |
| enc.t56 | 64 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t58 | 66 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Grass Serpent at the Millbrook Ford** — active (Zug 7) → completed (Zug 13)
  - Aufgabe: Kill 1 grass serpent at reed banks of the Millbrook ford. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 grass serpent killed at reed banks of the Millbrook ford.
- **Cull the Heath Wolves** — expired (Zug 38)
  - Aufgabe: Kill 3 grey heath wolf at quarry-track heath east of Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 grey heath wolf killed at quarry-track heath east of Ashbridge.
- **Tuskers in the South Orchard Meads** — active (Zug 15) → completed (Zug 49), READY
  - Aufgabe: Kill 2 tusker boar at South Meads orchard walls. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 tusker boar killed at South Meads orchard walls.
- **Clear Mossback Warrens, Level 1** — expired (Zug 38), Dungeon loc.mossback_warrens Ebene 1
  - Aufgabe: Clear level 1 of Mossback Warrens. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Mossback Warrens is clear.
- **Walk the Old Toll Stone** — expired (Zug 38)
  - Aufgabe: Since the spring flood rewrote the roadside verge, nobody has set eyes on the old toll stone that marked the Ashbridge boundary. The warden needs a Guild member to reach the stone and see whether it still stands where the roads remember it.
  - Endzustand: The old toll stone has been visited and its standing or absence is known to the warden.
- **Serpents in the Millbrook Reeds — Cull of 2** — active (Zug 51) → completed (Zug 68), READY
  - Aufgabe: Kill 2 grass serpent at reed banks of the Millbrook ford. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 grass serpent killed at reed banks of the Millbrook ford.
- **Heath Wolves on the Quarry Track — Cull of 3** — expired (Zug 68)
  - Aufgabe: Kill 3 grey heath wolf at quarry-track heath east of Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 grey heath wolf killed at quarry-track heath east of Ashbridge.
- **Weir Vermin — Kill 2 Grey Eels at the Riverweir Shallows** — expired (Zug 68)
  - Aufgabe: Kill 2 grey eel at riverweir shallows below the fish weirs. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 grey eel killed at riverweir shallows below the fish weirs.
- **Clear Mossback Warrens, Level 1** — expired (Zug 68), Dungeon loc.mossback_warrens Ebene 1
  - Aufgabe: Clear level 1 of Mossback Warrens. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Mossback Warrens is clear.
- **The Apiarist's Brass Smoke Lantern** — expired (Zug 68)
  - Aufgabe: Widow Maren set down her brass smoke lantern somewhere near the old wayside cistern while tending the far hives, and has been unable to go back for it. Recover the lantern and bring it back to the Guild for her.
  - Endzustand: Widow Maren's brass smoke lantern is found at the old wayside cistern and returned to the Guild on her behalf.
- **Break the Tusker Boars at the Orchard Walls** — active (Zug 81)
  - Aufgabe: Kill 2 tusker boars at the South Meads orchard walls. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 tusker boars killed at the South Meads orchard walls.

## Auffälligkeiten

- Zug 10, Nachricht 19 (planner_repaired): the planner's first answer needed a repair
- Zug 36, Nachricht 71 (planner_repaired): the planner's first answer needed a repair
- Zug 37, Nachricht 73 (planner_repaired): the planner's first answer needed a repair
- Zug 42, Nachricht 83 (planner_repaired): the planner's first answer needed a repair
- Zug 53, Nachricht 105 (planner_repaired): the planner's first answer needed a repair
- Zug 54, Nachricht 107 (planner_repaired): the planner's first answer needed a repair
- Zug 63, Nachricht 125 (planner_repaired): the planner's first answer needed a repair
- Zug 74, Nachricht 147 (planner_repaired): the planner's first answer needed a repair
- Zug 78, Nachricht 155 (planner_repaired): the planner's first answer needed a repair
- Spieler: 27× keine gültige JSON-Entscheidung (Züge 2, 9, 12, 13, 16, 18, 26, 31, 34, 35, 36, 37, 38, 39, 41, 42, 48, 52, 54, 57, 58, 60, 68, 70, 77, 79)
- Einrichtung: reload restored test chat "Avereth Live 20261211-021110Z-nu_free_w" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: attack_commitment 6, guild_payout 1, ambient 4, quest_count 2, time_authority 3, offer 4, schema 3, world_rule 4, group_unclear 1, thread_change 2, recover 1, coin_already_received 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 26/93 Erstantworten ungültig (28.0 %); 27 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 69 | 9 | 0.9 s | 1.5 s | 14931 | 12800 | 104 | 36 | stop 69 | 0 |
| board | 5 | 2 | 4.5 s | 4.9 s | 3715 | 3328 | 1516 | 275 | stop 5 | 0 |
| narrator | 69 | 0 | 2.5 s | 3.2 s | 12862 | 9216 | 447 | 52 | stop 69 | 0 |
| extract | 72 | 0 | 1.8 s | 2.9 s | 11293 | 8960 | 271 | 147 | stop 72 | 0 |
| forge | 1 | 0 | 0.9 s | 0.9 s | 365 | 0 | 58 | 0 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 19:22 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 17.0 s) | 0:40 min |
| 82 Züge, Spiel (Senden bis HUD nach der Extraktion) | 12:17 min — Median 8.9 s, p90 12.4 s, max 17.0 s |
| 82 Züge, Spieler-Entscheidung | 1:35 min — Median 1.1 s, 27 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:14 min / 0:20 min / 3:28 min / 2:26 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 10.1 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 6:46 min, 80 Züge ≈ 13:32 min (ohne Einrichtung) |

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
