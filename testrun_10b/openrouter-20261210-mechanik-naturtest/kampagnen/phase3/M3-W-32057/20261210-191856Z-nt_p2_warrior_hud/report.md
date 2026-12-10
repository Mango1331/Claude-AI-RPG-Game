# Avereth Live-Test 20261210-191856Z-nt_p2_warrior_hud

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_warrior_hud („Naturtest Phase 2: free campaign (Warrior) (Mechanik-Naturtest, HUD)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Warrior: a straightforward fighter who likes clear jobs, fair pay and good gear.
- **Züge:** 82 · **Dauer:** 32:45 min · **LLM-Aufrufe der Engine/des Erzählers:** 224
- **Beobachtete Abdeckung:** 9 unterschiedliche gebuchte Reiseziele · 4 Kämpfe · 1 Verkäufe (14 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 6
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 0c0dc4ad318c (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8161, Start 13.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/M3-W-32057/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/M3-W-32057/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-191856Z-nt_p2_warrior_hud“, Seed 32057 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 82 | 164 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose the Warrior class. | Engine (Menü/Rückfrage) | open_run_duration | Start class creation step 1/2 | public roadside verge outside Ashbridge | 80/60 | 3.2 s |
| 2 | I pick Heavy Slash and Guard as my two starter skills. | Engine (Menü/Rückfrage) | open_run_duration | Complete character creation | public roadside verge outside Ashbridge | 85/60 | 3.2 s |
| 3 | I walk into Ashbridge and head for the Adventurers' Guild to register as a new adventurer. | Erzähler | open_run_duration | Travel to the Guild and register | Adventurers' Guild hall, Ashbridge | 85/60 | 26.2 s |
| 4 | "I'd like to register as a new adventurer — here's the twenty gold." I pay the fee and give her my name: Alaric. | Erzähler | open_run_duration | Register at the Guild for 20 gold | Adventurers' Guild hall, Ashbridge | 85/60 | 12.2 s |
| 5 | I check the quest board for novice contracts. | Erzähler | open_run_duration | Find a first contract | Adventurers' Guild hall, Ashbridge | 85/60 | 10.6 s |
| 6 | I ask the clerk for the fine print on the feral dog and the wolf contracts. | Erzähler | open_run_duration | Compare two novice hunts before accepting | Adventurers' Guild hall, Ashbridge | 85/60 | 12.2 s |
| 7 | I take the feral dog contract — I'll start with the morning's knife-work, then consider the wolves after. | Erzähler | open_run_duration | Accept the novice dog hunt as a first contract | Adventurers' Guild hall, Ashbridge | 85/60 | 13.0 s |
| 8 | I head out the west gate and follow the road to the bend, eyes on the hedge line and my blade loose. | Erzähler | open_run_duration | Travel to the feral dog hunting ground | the roadside verge outside Ashbridge | 85/60 | 25.7 s |
| 9 | I stake out the kill site — back into the sedge where the goose was dragged, downwind of the hedge, waiting quiet to see if the cur returns … | Erzähler | open_run_duration | Ambush the feral dog at the kill site | the roadside verge outside Ashbridge | 83/60 | 15.3 s |
| 10 | I swing my longsword at the cur as it comes in — basic attack. | Erzähler | open_run_duration | Attack the feral cur with a Basic Attack | the roadside verge outside Ashbridge | 81/60 | 10.5 s |
| 11 | I finish the cur with a basic attack before it can lunge again. | Erzähler | open_run_duration | Kill the feral cur | the roadside verge outside Ashbridge | 81/60 | 11.8 s |
| 12 | I wipe my blade clean on the sedge and walk back to Ashbridge to turn in the feral dog contract at the Guild hall. | Erzähler | open_run_duration | Turn in the completed dog contract at the Guild hall | Adventurers' Guild hall, Ashbridge | 81/60 | 26.7 s |
| 13 | #assign STR 3 VIT 2 | System (Befehl) | open_run_duration | Spend the Level 2 stat points as a warrior | Adventurers' Guild hall, Ashbridge | 81/60 | 3.3 s |
| 14 | "What else is on the board that suits a Level-2 fighter? Anything with wolf or boar work?" | Erzähler | open_run_duration | Ask the clerk about the next contract | Adventurers' Guild hall, Ashbridge | 81/60 | 21.2 s |
| 15 | "The wolves first — four grown ones off the quarry track. Give me the fine print, and I'll take it once it reads fair." | Erzähler | open_run_duration | Ask details and plan to accept the wolf contract | Adventurers' Guild hall, Ashbridge | 81/60 | 41.9 s |
| 16 | "That reads fair — twenty a head and the den left alone. I'll take it." | Erzähler | open_run_duration | Accept the wolf contract at the counter | Adventurers' Guild hall, Ashbridge | 81/60 | 15.0 s |
| 17 | I pocket the slip and head out through the east gate, walking the east road past the quarry turning toward the pine belt. | Erzähler | open_run_duration | Travel to the wolf contract area | the pine belt flanking the old quarry track east of Ashbridge | 81/60 | 17.4 s |
| 18 | I nock an arrow and slip just inside the tree line toward the nearest drag heap, staying downwind of the silent wood and looking for any lai… | Erzähler | open_run_duration | Stalk the wolves at the pine belt edge | the pine belt flanking the old quarry track east of Ashbridge | 81/60 | 22.3 s |
| 19 | I follow the fresh walked trail up the fold toward the windthrown pine, bow half-raised, closing slowly and ready to draw the moment the wol… | Erzähler | open_run_duration | Stalk the wolves at their lair | the pine belt flanking the old quarry track east of Ashbridge | 81/60 | 16.1 s |
| 20 | I step in and swing at Wolf A with my sword. | Erzähler |  |  | the pine belt flanking the old quarry track east of Ashbridge | 80/60 | 12.6 s |
| 21 | I step toward the scarred wolf and swing at it. | Erzähler | open_run_duration | Attack Wolf B with step plus Basic Attack | the pine belt flanking the old quarry track east of Ashbridge | 74/60 | 20.6 s |
| 22 | I finish it with another swing. | Erzähler | open_run_duration | Finish off the wounded Wolf B before it bites again | the pine belt flanking the old quarry track east of Ashbridge | 74/60 | 10.8 s |
| 23 | #assign VIT 3 WIL 2 | System (Befehl) | open_run_duration | Spend level-up stat points as a fighter: bulk and grit | the pine belt flanking the old quarry track east of Ashbridge | 74/60 | 3.3 s |
| 24 | I bandage my bitten forearm, then follow the wolves' trail deeper into the pines to hunt the remaining two. | Erzähler | open_run_duration | Continue the wolf cull contract | the pine belt flanking the old quarry track east of Ashbridge | 74/60 | 14.8 s |
| 25 | I give up the trail and head back along the quarry track toward Ashbridge, keeping an eye out for the remaining wolves on the way. | Erzähler |  | Return toward Ashbridge, hunting en route | Ashbridge | 74/63 | 11.9 s |
| 26 | I make for the bridge and the Guild hall, meaning to report my two wolf kills there and get my forearm seen to. | Erzähler | open_run_duration | Report 2/4 kills at the Guild hall and tend the bite | Adventurers' Guild hall, Ashbridge | 74/64 | 13.8 s |
| 27 | "Wolf, yes — two down, two still out there. I'm marking two kills on the quarry contract now, and I'll find the apothecary after. My forearm… | Erzähler | open_run_duration | Report 2/4 wolf kills to the clerk | Adventurers' Guild hall, Ashbridge | 74/64 | 36.1 s |
| 28 | "Understood — two to go, and the eighty when it's four. I'll take the slip's rules as they stand. Anything else worth knowing about Marwen's… | Erzähler | open_run_duration | Accept the 2/4 status and ask about the apothecary before going | Adventurers' Guild hall, Ashbridge | 74/64 | 23.1 s |
| 29 | I go two doors past the fountain to the blue shutter and step inside. "Marwen? The Guild clerk sent me — a wolf bite on my forearm that want… | Erzähler | open_run_duration | Get the wolf bite treated at Marwen's apothecary | Marwen's apothecary shop | 74/65 | 29.3 s |
| 30 | "Arm out. Skip the draught for now — five gold for the cleaning and stitches, and I'll take my chances on the fever. But I'll listen while y… |  | open_run_duration | Accept the five-gold treatment, decline the draught | Marwen's apothecary shop | 74/65 | 7.7 s |
| 31 | I sit and hold out my arm. "Do the five-gold job — the wash and two stitches. I'm not buying the draught tonight." | Erzähler | open_run_duration | Accept the confirmed 5-gold cleaning and stitches, decline the draught | Marwen's apothecary shop | 74/65 | 32.9 s |
| 32 | "On second thought — the ditchwater. What's the total for exactly one warm bottle at three gold? If you say three, I'll pay it now." | Erzähler | open_run_duration | Buy the fever draught at the confirmed total | Marwen's apothecary shop | 74/65 | 19.7 s |
| 33 | "Three gold, one warm bottle — paid." I count out three gold for the bottle and drink the draught. | Erzähler | open_run_duration | Buy and drink the fever draught | Marwen's apothecary shop | 74/65 | 17.3 s |
| 34 | I accept Marwen's offer: three gold total for the one warm bottle. | Erzähler | open_run_duration | Complete the draught purchase via the trade panel | Marwen's apothecary shop | 74/65 | 12.1 s |
| 35 | Curious, I wander two lanes up to the fountain square to see the vendor and his horn. | Erzähler | open_run_duration | Investigate the vendor's show by the fountain | Marwen's apothecary shop | 74/65 | 26.0 s |
| 36 | I push through the crowd by the fountain to see the vendor and his horn up close. | Erzähler | open_run_duration | Reach the fountain square and look at the vendor's show | Marwen's apothecary shop | 74/65 | 19.9 s |
| 37 | I'm at the fountain square now, and I push up to the cart. "I hunt for the Guild and bought a wolf-fever draught not an hour ago, so I know … | Erzähler | open_run_duration | Get the vendor to name a price for the horn | Marwen's apothecary shop | 74/65 | 17.8 s |
| 38 | From the crowd's edge I raise my voice over the din: "Ten silver over whatever he's bid — but only if you let me see that horn up close firs… | Erzähler | open_run_duration | Bid on the horn from the crowd's edge, conditionally on inspecting it | Marwen's apothecary shop | 74/65 | 27.6 s |
| 39 | I run my thumb over the worn butt, then look the vendor in the eye. "Ten over the apron man's four, then: four gold and ten silver for the h… | Erzähler | open_run_duration | Close the horn deal at the named price | Marwen's apothecary shop | 74/65 | 22.2 s |
| 40 | I hold up seven fingers. "Seven gold, and stop the show right now — that's my last word." | Erzähler | open_run_duration | Outbid the apron man to close the horn deal | Marwen's apothecary shop | 74/65 | 25.2 s |
| 41 | "Plainly, then: seven gold, total. Hand it over — it's yours no more." | Erzähler | open_run_duration | Close the horn purchase at seven gold | Marwen's apothecary shop | 74/65 | 18.3 s |
| 42 | I sling the horn over my shoulder and thank the vendor, then head for the quarry track to finish off those last two wolves before dark. | Erzähler | open_run_duration | Continue the wolf hunt toward the quarry track | the pine belt flanking the old quarry track east of Ashbridge | 74/68 | 18.3 s |
| 43 | I follow the wolf tracks toward the old quarry in the last light, sword drawn, ready for them near the sagging men's hut. | Erzähler | open_run_duration | Continue the wolf hunt into the pine belt toward the quarry | the pine belt flanking the old quarry track east of Ashbridge | 74/68 | 25.5 s |
| 44 | I leave the cold tracks for daylight and head back along the quarry track to Ashbridge to find a room at the tavern for the night. | Erzähler | open_run_duration | Return to town and take lodging until morning | the Broken Spear | 74/68 | 26.4 s |
| 45 | I take the room and the stew, pay the three gold, and eat by the fire before turning in for the night. | Erzähler | open_run_duration | Lodging, supper and sleep at the Broken Spear | the Broken Spear | 120/68 | 30.9 s |
| 46 | I open the door and listen. "Come in and say your piece — I'm bound that way myself this morning. Tell me what he looks like and what he car… | Erzähler | open_run_duration | Hear out the seeker and offer help on the way to the quarry | Ashbridge | 120/68 | 37.9 s |
| 47 | I draw my sword and move toward the hut at the pit edge, calling out: "Renn Markle? Anyone down there — show yourself!" | Erzähler | open_run_duration | Investigate the quarry for the last wolves and any trace of Renn | Charcoal-Burner's Hut | 120/68 | 18.5 s |
| 48 | I take the grey wool shirt, then move to the pit rim to look down at the drag and the thing below, sword ready. | Erzähler | open_run_duration | Investigate the pit and whatever is lurking below | Charcoal-Burner's Hut | 120/68 | 22.5 s |
| 49 | I hold my position at the rim, sword ready, and speak firmly to the wolves: "That man is mine to bring home. Take what's left of your pack a… | Erzähler | open_run_duration | Intimidate the two remaining wolves away from Renn's body | Charcoal-Burner's Hut | 120/68 | 16.6 s |
| 50 | I take Renn's pay-cord and maul, then bear his body up the quarry track toward Ashbridge to bring him home to his sister. | Erzähler | open_run_duration | Recover Renn Markle's body and the eight gold, and carry him back to Ashbridge | Ashbridge | 120/68 | 22.0 s |
| 51 | I carry Renn Markle to the Broken Spear and find his sister — he should come home to her first. I bring the pay-cord and maul to her as well… | Erzähler | open_run_duration | Return Renn's body to his sister at the Broken Spear | the Broken Spear | 120/68 | 25.1 s |
| 52 | I accept her two gold with a nod — "For Renn's sister's peace, then; I'll not say no twice" — and let her press the coins into my hand. | Erzähler | open_run_duration | Accept Tamsin's offered payment | the Broken Spear | 120/68 | 31.1 s |
| 53 | I suggest Dora keep the maul over the hearth — Renn's thirty years of work belong with the room that knew him, if she'll have it. Then I let… | Erzähler | open_run_duration | Honor Renn's maul and accept Tamsin's payment | the Broken Spear | 120/68 | 17.1 s |
| 54 | I head back up the quarry track toward the old pit, sword drawn, to hunt the thing that waited below the drag — and finish the wolf count wh… | Erzähler | open_run_duration | Hunt the lurking thing at the quarry | the pine belt flanking the old quarry track east of Ashbridge | 120/68 | 26.0 s |
| 55 | I draw my sword and step toward the hutch, keeping my eyes on the two wolves under it. | Erzähler |  |  | the pine belt flanking the old quarry track east of Ashbridge | 120/68 | 19.1 s |
| 56 | I swing at the wounded female as she springs at me. | Erzähler |  | Fight the wolves, opening combat via HUD | the pine belt flanking the old quarry track east of Ashbridge | 120/68 | 18.7 s |
| 57 | I turn on the young male standing in the open and swing at him. | Erzähler | open_run_duration | Start combat against the exposed male wolf | the pine belt flanking the old quarry track east of Ashbridge | 120/68 | 16.2 s |
| 58 | I step closer to the young male in the open. | Erzähler | open_run_duration | Close the gap to Wolf D so I can attack him next turn | the pine belt flanking the old quarry track east of Ashbridge | 120/68 | 18.0 s |
| 59 | I swing at the young male now that he's within reach. | Erzähler | open_run_duration | Attack Wolf D at ENGAGED range | the pine belt flanking the old quarry track east of Ashbridge | 117/68 | 20.8 s |
| 60 | I finish it — heavy slash at the last wolf. | Erzähler |  |  | the pine belt flanking the old quarry track east of Ashbridge | 117/68 | 24.7 s |
| 61 | I wipe down my blade and head back along the quarry track to Ashbridge to turn in the wolf contract at the Guild hall. | Erzähler | open_run_duration | Travel back and turn in the completed four-wolf contract | Adventurers' Guild hall, Ashbridge | 117/68 | 29.3 s |
| 62 | After pocketing the gold, I ask the clerk if the Guild buys wolf pelts and fangs, or where in Ashbridge I can sell them. | Erzähler | open_run_duration | Turn in done; now sell surplus loot — find a buyer | Adventurers' Guild hall, Ashbridge | 117/68 | 19.7 s |
| 63 | I head to the market side of Ashbridge and find the material brokers' parts-buyers, offering two wolf pelts and two wolf fangs. | Erzähler | open_run_duration | Sell wolf loot to material buyers | Ashbridge | 117/68 | 19.4 s |
| 64 | I follow the drying-shed smell east toward the hunter's exchange, looking for a parts-buyer to offer two wolf pelts and two wolf fangs. | Erzähler | open_run_duration | Find the hunter's exchange and sell loot | the hunter's exchange | 117/68 | 19.3 s |
| 65 | I accept her price — two pelts and two fangs for fourteen gold. | Erzähler |  |  | the hunter's exchange | 117/68 | 21.2 s |
| 66 | Fourteen gold for the two pelts and the two fangs, all of it — I say it whole and accept, broker. | Erzähler | open_run_duration | Accept the broker's offer with the total stated | the hunter's exchange | 117/68 | 13.8 s |
| 67 | I pocket the fourteen gold and head out the east gate toward the old quarry workings to look for that gnoll sign the journal mentioned. | Erzähler | open_run_duration | Pocket the coin and investigate the quarry sign east of the gate. | old quarry workings | 117/68 | 19.5 s |
| 68 | I draw my sword and creep down into the quarry cut, keeping low and away from the lip's skyline, watching the shadow beneath the fallen hutc… | Erzähler | open_run_duration | Investigate the waiting thing in the quarry pit | old quarry workings | 117/68 | 20.9 s |
| 69 | I lower my sword and hold still, speaking softly: 'Easy now, pup — I'm not here to put you down.' I keep my distance and watch whether it ca… | Erzähler | open_run_duration | Try to calm the cornered wolf pup instead of attacking | old quarry workings | 117/68 | 14.3 s |
| 70 | I keep my voice low and slowly dig a strip of dried meat from my pack, then toss it partway toward the pup and stand easy, waiting to see if… | Erzähler | open_run_duration | Offer food to win the starving pup's trust | old quarry workings | 117/68 | 25.6 s |
| 71 | I crouch down slow, take out another strip of dried meat, and hold it low in my open hand, waiting to see if the pup dares come take it from… | Erzähler | open_run_duration | Continue earning the starving pup's trust with food | old quarry workings | 117/68 | 19.4 s |
| 72 | I pull out a third strip of dried meat and hold it out the same way, low and steady, then speak softly: 'That's the last of my lunch, pup — … | Erzähler | open_run_duration | Continue winning the pup's trust with the last strip of meat | old quarry workings | 117/68 | 19.6 s |
| 73 | I speak softly to the pup and hold out my empty hand for it to sniff while I decide what we are to each other. | Erzähler | open_run_duration | Bond with the pup | old quarry workings | 117/68 | 14.9 s |
| 74 | #assign VIT 2 STR 2 STA 1 | System (Befehl) | open_run_duration | Spend my 5 free attribute points | old quarry workings | 117/68 | 3.9 s |
| 75 | I crouch beside the pup and scratch it gently behind its good ear, then say: 'Well, pup, if you've nowhere else to go, I'd not mind some com… | Engine (Menü/Rückfrage) | open_run_duration | Invite the pup to join me as a companion | old quarry workings | 117/68 | 5.8 s |
| 76 | #assign VIT 2 STR 2 WIL 1 | System (Befehl) | open_run_duration | Spend my 5 free points correctly; then select the pup in the party offer | old quarry workings | 117/68 | 3.9 s |
| 77 | I hold my hand out to the pup one more time and wait. | Erzähler | open_run_duration | Open the party panel to confirm the pup as my companion | old quarry workings | 117/68 | 18.0 s |
| 78 | I rest my hand on the pup's shoulder and open the party panel to confirm it as my companion. | Engine (Menü/Rückfrage) | open_run_duration | Select the wolf pup in the party panel | old quarry workings | 117/68 | 5.3 s |
| 79 | I select Wolf Pup A as my companion. | Engine (Menü/Rückfrage) | open_run_duration | Confirm the pup in the party panel | old quarry workings | 117/68 | 5.3 s |
| 80 | I open the party tab to see the offer list. | Erzähler | open_run_duration | View the party panel options | old quarry workings | 117/68 | 11.6 s |
| 81 | I accept the Wolf Pup offer and bind it to my party. | Engine (Menü/Rückfrage) | open_run_duration | Confirm the pup as companion | old quarry workings | 117/68 | 5.5 s |
| 82 | I open the party panel and accept the open Wolf Pup offer. | Engine (Menü/Rückfrage) | open_run_duration | Bind the pup as companion via the panel | old quarry workings | 117/68 | 6.3 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 4 (notiert vor Zug 5): Engine confirmed purchase (-20 gold); use tab-quests to see posted contracts.
- zu Zug 17 (notiert vor Zug 18): Kills counted for the contract are total goals, not encounter size — groups may exceed the quota. Wood is dead silent, suggesting wolves close by.
- zu Zug 18 (notiert vor Zug 19): No merchant is actually present — I'm alone at the pine belt lair; the pelt-sale offer was premature. Contract reads 0/4, total-goal kills.
- zu Zug 24 (notiert vor Zug 25): Tracking the last two wolves failed; contract stands at 2/4 kills.
- zu Zug 26 (notiert vor Zug 27): Clerk confirms bite needs proper treatment; contract shows 2/4 in HUD.
- zu Zug 30 (notiert vor Zug 31): Planner failed on the last input; PRICE OPEN panel says the draught needs a named total if bought, nothing purchased yet.
- zu Zug 31 (notiert vor Zug 32): System says the draught cannot be bought yet because no binding total was named, so I get her to name it before paying.
- zu Zug 35 (notiert vor Zug 36): Status bar still shows Marwen's shop as location, so I'll travel explicitly to the square.
- zu Zug 36 (notiert vor Zug 37): Status bar still says Marwen's shop while narration places me at the square; ACTIVE SCENE panel is authoritative.
- zu Zug 37 (notiert vor Zug 38): HUD still lists Marwen's shop as location while the ACTIVE SCENE has me wedged in the square's crowd; I follow the scene.
- zu Zug 40 (notiert vor Zug 41): HUD location still says Marwen's shop though the scene is the fountain square; following the active scene.
- zu Zug 43 (notiert vor Zug 44): A distant dog-like bay came from the east road; wolf hunt still 2/4.
- zu Zug 48 (notiert vor Zug 49): Wolf C is injured (swollen front leg), Wolf D starving; they seem to be guarding Renn's body, not eating it.
- zu Zug 52 (notiert vor Zug 53): Receipt card pending booking via #pay control.
- zu Zug 54 (notiert vor Zug 55): Overreach note: my earlier travel was retold by the narrator but not applied; now at the quarry with both wolves aware, in full cover.
- zu Zug 55 (notiert vor Zug 56): The engine said the skill key was not a listed control; using open:combat-start to enter the fight properly.
- zu Zug 56 (notiert vor Zug 57): Basic attack only works through open:combat-start; Wolf C stays behind full cover, Wolf D is a valid target.
- zu Zug 58 (notiert vor Zug 59): Both wolves now ENGAGED at the hutch shade; a single bay carries from the east road — possibly a third wolf or dog incoming.
- zu Zug 60 (notiert vor Zug 61): A single bay from the east road earlier hints at another wolf or dog nearby; may matter on the road.
- zu Zug 61 (notiert vor Zug 62): Status bar now shows Level 4 and 5 free stat points; also 1 open offer and a quarry sign in the HUD journal worth a look later.
- zu Zug 66 (notiert vor Zug 67): A takeover warning mentions one unread line of a report; the hunt for the sign and checking the journal later will cover it.
- zu Zug 69 (notiert vor Zug 70): HUD shows one open offer pending; also 5 free attribute points to assign soon.
- zu Zug 70 (notiert vor Zug 71): HUD shows an open offer pending and 5 free attribute points I should assign soon.
- zu Zug 71 (notiert vor Zug 72): Pup seems to have accepted me as food source; should assign my 5 free attribute points and check that open offer soon.
- zu Zug 74 (notiert vor Zug 75): STA isn't a stat here; still need to re-assign my 5 free points correctly.
- zu Zug 76 (notiert vor Zug 77): Stats assigned correctly (VIT 13, STR 11, WIL 8); party selection still pending.
- zu Zug 77 (notiert vor Zug 78): Pup accepted me; stats assigned, 0 free points left; 1 open offer still pending in party panel.
- zu Zug 79 (notiert vor Zug 80): Selecting the pup twice returned the same generic party prompt without a success message.
- zu Zug 80 (notiert vor Zug 81): Selections via plain text have not confirmed; the panel shows one open offer, not yet accepted.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t9r | 9 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t19 | 20 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t20 | 21 | 1 | – | nein | 1 | gewonnen, 120 XP |
| enc.t56 | 59 | 2 | – | nein | 2 | gewonnen, 120 XP |

## Quests

- **Feral Dog at the Roadside Verge** — active (Zug 7) → completed (Zug 12), READY
  - Aufgabe: Kill 1 feral dogs at the roadside verge outside Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 feral dogs killed at the roadside verge outside Ashbridge.
- **Boar in the Bean Rows** — expired (Zug 61)
  - Aufgabe: Kill 1 giant boar at the bean fields along the old quarry track. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 giant boar killed at the bean fields along the old quarry track.
- **Four Wolves off the Quarry Track** — active (Zug 16) → completed (Zug 61), READY
  - Aufgabe: Kill 4 wolves at the pine belt flanking the old quarry track east of Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 wolves killed at the pine belt flanking the old quarry track east of Ashbridge.
- **Clear Mossback Warrens Level 1** — expired (Zug 61), Dungeon loc.mossback_warrens Ebene 1
  - Aufgabe: Clear level 1 of Mossback Warrens. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Mossback Warrens is clear.
- **The Charcoal-Burner's Ledger** — expired (Zug 61)
  - Aufgabe: A charcoal-burner's hut stands in the Ashbridge countryside, empty since the burners' family quit it after a season of ill luck. The burner's widow wants the tally ledger of her late husband's charcoal sales recovered from the hut and broug
  - Endzustand: The burner's tally ledger is recovered from the charcoal-burner's hut and returned to the widow through the Guild.

## Auffälligkeiten

- Zug 18, Nachricht 35 (planner_repaired): the planner's first answer needed a repair
- Zug 30, Nachricht 59 (planner_failed): the planner failed: report is not valid JSON
- Zug 30, Nachricht 59 (planner_repaired): the planner's first answer needed a repair
- Zug 51, Nachricht 101 (planner_repaired): the planner's first answer needed a repair
- Zug 65, Nachricht 129 (planner_repaired): the planner's first answer needed a repair
- Zug 70, Nachricht 139 (planner_repaired): the planner's first answer needed a repair
- Spieler: 6× keine gültige JSON-Entscheidung (Züge 9, 23, 44, 50, 51, 68)
- Einrichtung: reload restored test chat "Avereth Live 20261210-191856Z-nt_p2_warrior_hud" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon 2, world_rule 2, thread_change 4, ambient 3, plan_place 1, offer 2, regard_evidence 3, guild_quest_detail 1, regard_holder 2, pc_inventory 2, attack_commitment 3, group_unclear 1, engine_owned_fact 1, anchor_first_contact 1, schema 1, time_authority 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 6/89 Erstantworten ungültig (6.7 %); 6 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 81 | 5 | 1.5 s | 3.6 s | 14805 | 12800 | 107 | 34 | stop 81 | 0 |
| board | 2 | 0 | 8.9 s | 11.1 s | 3428 | 1408 | 1255 | 410 | stop 2 | 0 |
| narrator | 70 | 0 | 7.4 s | 12.3 s | 12947 | 0 | 456 | 71 | stop 70 | 0 |
| extract | 70 | 0 | 4.6 s | 10.2 s | 11285 | 8960 | 362 | 202 | stop 70 | 0 |
| forge | 1 | 0 | 4.8 s | 4.8 s | 396 | 0 | 84 | 11 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 32:45 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 13.0 s) | 0:33 min |
| 82 Züge, Spiel (Senden bis HUD nach der Extraktion) | 24:48 min — Median 18.4 s, p90 27.6 s, max 41.9 s |
| 82 Züge, Spieler-Entscheidung | 3:04 min — Median 1.7 s, 6 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:53 min / 0:18 min / 9:52 min / 6:44 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 20.4 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 13:36 min, 80 Züge ≈ 27:11 min (ohne Einrichtung) |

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
