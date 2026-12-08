# Avereth Live-Test 20261208-003431Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgebrochen: Fehler im Runner — player failure: remote completion unknown (HTTP 429: Provider returned error). No retry sent.
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** mage (mage.arcane_bolt, mage.arcane_ward) · Regelstand 2 (Warrior, Mage, Rogue)
- **Ziel-Dungeon:** Glimmerdeep Grotto, Ebene 1 (Vertrag quest.clear_glimmerdeep_grotto_level_1)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Mage: a curious newcomer who listens to witnesses, follows promising leads and prepares for danger.
- **Züge:** 76 · **Dauer:** 28:00 min · **LLM-Aufrufe der Engine/des Erzählers:** 210
- **Beobachtete Abdeckung:** 15 unterschiedliche gebuchte Reiseziele · 2 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 15
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | ac67d8aa3677 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8928, Start 12.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/K3-24042b/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/K3-24042b/api/v1/models: 434 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, z-ai/glm-5.2:tee, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261208-003431Z-roadside_livelihood“, Seed 24042 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Mage. | Engine (Menü/Rückfrage) | creation_complete | Select Mage as base class in the creation menu | public roadside verge outside Glassmere | 80/60 | 2.8 s |
| 2 | I pick Arcane Bolt and Arcane Ward as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish class creation with two legal starter skills | public roadside verge outside Glassmere | 80/72 | 2.7 s |
| 3 | I head into Glassmere, looking for the Adventurers' Guild. | Erzähler | creation_complete | Reach town and find the Guild to look for work | Adventurers' Guild hall, Glassmere | 80/72 | 19.0 s |
| 4 | "I'm new — I'd like to register with the Guild as a mage, and see what novice work is available." I glance at the low slips on the board. | Erzähler | creation_complete | Register at the Guild and ask about novice work | Adventurers' Guild hall, Glassmere | 80/72 | 28.8 s |
| 5 | "Alaric — trained at the Redveil chantry school, no particular house." I pay the two silver fee and lay my hand on the measuring stone. | Erzähler | open_run_duration | Register with the Guild | Adventurers' Guild hall, Glassmere | 80/72 | 19.3 s |
| 6 | I take the 'Adder at the Wychen Ford' slip to the clerk and ask her to accept it for me. | Erzähler | open_run_duration | Accept the novice adder contract | Adventurers' Guild hall, Glassmere | 80/72 | 12.9 s |
| 7 | I leave by the east gate, follow the river road to the Wychen Ford, and on arrival look for the farmer Wym Doel to point me to the adder. | Erzähler | open_run_duration | Travel to the ford and find the reporter | the Wychen Ford | 80/72 | 19.1 s |
| 8 | I keep to the gravel shoal and cast Arcane Bolt into the reed line to draw the adder out onto open ground. | Erzähler | open_run_duration | Start the adder hunt on the clerk's advice: fight it on gravel, not in water. | the Wychen Ford | 80/62 | 16.4 s |
| 9 | I wade out onto the gravel shoal in the middle of the ford, keeping well clear of the first stone piling and its dark water. | Erzähler | open_run_duration | Get onto the safe fighting ground before engaging the adder again | the gravel shoal in the middle of the Wychen Ford | 80/62 | 16.8 s |
| 10 | I stand my ground on the shoal and cast Arcane Bolt at the dark water under the first Piling to draw the adder out into the open. | Engine (Menü/Rückfrage) | open_run_duration | Lure the adder into a fight on open gravel | the gravel shoal in the middle of the Wychen Ford | 80/62 | 8.6 s |
| 11 | I cast Arcane Bolt at the large adder's head the moment it breaks the surface under the first Piling. | Engine (Menü/Rückfrage) | open_run_duration | Attack the adder once it shows itself as a target | the gravel shoal in the middle of the Wychen Ford | 80/62 | 5.3 s |
| 12 | I hurl the bleached driftwood into the shadowed water under the first Piling, then hold my Bolt ready in case the adder rises after it. | Erzähler | open_run_duration | Lure the adder into a targetable position without entering the dark water | the gravel shoal in the middle of the Wychen Ford | 80/62 | 28.9 s |
| 13 | The moment the adder's head levels at me, I cast Arcane Bolt at the large adder. | Erzähler | open_run_duration | Strike the now-targetable adder | the gravel shoal in the middle of the Wychen Ford | 73/52 | 27.8 s |
| 14 | I call back to Doel, "It's dead! The contract's done — I'm taking the skin and fangs, let's get back to the bank before I leak any more bloo… | Erzähler | open_run_duration | Confirm the kill with Doel and collect the loot | the gravel shoal in the middle of the Wychen Ford | 73/52 | 20.6 s |
| 15 | I accept the milk with thanks, gather the skin and fangs, and ask Doel to help me haul the carcass back to the bank so I can turn the contra… | Erzähler | open_run_duration | Loot confirmed kill and return to town for turn-in | the bank of the Wychen Ford | 73/52 | 47.0 s |
| 16 | I thank Doel and the family, shoulder the rolled skin, and set off east along the river toward Glassmere to turn the contract in at the Guil… | Erzähler | open_run_duration | Return to town and turn in the adder contract | Adventurers' Guild hall, Glassmere | 73/67 | 13.5 s |
| 17 | "Ford work — it's done. One large adder at the Wychen Ford, skin and fangs here for turn-in." I set the rolled skin on the counter and lay t… | Erzähler | open_run_duration | Turn in the adder contract and ask about the herbwife | Adventurers' Guild hall, Glassmere | 73/67 | 17.4 s |
| 18 | I sit on the bench briefly, then cross to the board and read the Coldbrook wolves slip and the Glimmerdeep slip in full before leaving the h… | Erzähler | open_run_duration | Review the top contract slips before choosing work | Adventurers' Guild hall, Glassmere | 73/67 | 13.4 s |
| 19 | I accept the Glimmerdeep level 1 contract at the counter, then head for the red-door chandlery to see Margit Crane about clean wraps for my … | Erzähler | open_run_duration | Take the grotto contract, then get the leg treated before diving | Margit Crane's rooms over the chandlery with the red door | 73/68 | 25.0 s |
| 20 | I pay the two coppers for the salve and hold out my leg. "Yes, that's the Glimmerdeep slip — level one only. What would you advise for going… | Erzähler | open_run_duration | Buy salve and wrap, get her advice before the dive | Margit Crane's rooms over the chandlery with the red door | 73/68 | 25.5 s |
| 21 | I take the woadroot pot and the mothbloom ash twist and pay the three coppers. "I'll sleep with the wrap on tonight as you said — is there a… | Erzähler | open_run_duration | Buy her two offered remedies, then find lodging to rest the leg before the dive | Margit Crane's rooms over the chandlery with the red door | 73/68 | 16.1 s |
| 22 | I take the woadroot pot and the mothbloom twist from the shelf, thank Margit, and head for the Lens and Ladle to ask for Hesta — a bed with … | Erzähler |  | Find lodging as Margit advised and rest the leg overnight | The Lens and Ladle | 73/69 | 24.3 s |
| 23 | "Supper first, please — barley soup with ham. I'll take the bath too: three coppers on top of the two for bed and supper." I hand over five … | Erzähler | open_run_duration | Pay Hesta's named price for bed, supper and bath, then eat and sleep the leg overnight | The Lens and Ladle | 73/69 | 32.0 s |
| 24 | "Yes — three copper agreed," I say, and take the warm bath, then sleep through until morning. | Erzähler | open_run_duration | Take the booked bath and sleep the night for the leg | The Lens and Ladle | 85/72 | 23.2 s |
| 25 | I buy the porridge with honey for a copper, eat, then set out from the Lens and Ladle for the Glimmerdeep Grotto to clear the level 1 contra… | Erzähler | open_run_duration | Breakfast, then travel to the contracted grotto | Glimmerdeep Grotto | 85/72 | 22.2 s |
| 26 | I enter the Glimmerdeep Grotto, staff ready, and follow the chewing sound cautiously. | Erzähler | open_run_duration | Enter the dungeon and start clearing level 1 | part 1 of level 1 | 85/72 | 23.2 s |
| 27 | I lower my staff and greet them. "Alaric, Guild-registered. The level's not cleared then — what's left down here, and what should I watch fo… | Erzähler |  | Ask the two adventurers about the level's remaining threats | part 1 of level 1 | 85/72 | 15.7 s |
| 28 | "Company suits me — the queen's gallery is more than I want alone. Fair split of whatever we take, and I keep my own glitter. Lead on when y… | Erzähler | open_run_duration | Accept Corvin and Merrin's offer to split the queen's gallery fairly and head deeper toget… | part 2 of level 1 | 85/72 | 21.0 s |
| 29 | I hold back from the coin-grit and study the walls where Corvin pointed, looking for whatever he wants me to see. | Erzähler | open_run_duration | Check the walls before touching the glitter | part 2 of level 1 | 85/72 | 15.8 s |
| 30 | I ask Merrin quietly, "Is the brood-guard a fight we want, or do we slip past it toward the queen?" | Erzähler | open_run_duration | Consult the party on how to handle the brood-guard before moving deeper | part 2 of level 1 | 85/72 | 12.2 s |
| 31 | "Head-on, then. We take the guard at its near end while the queen's branch is empty — I'd rather meet that wall with legs in this gallery th… | Erzähler | open_run_duration | Commit the party to fighting the brood-guard head-on in the gallery, timing it near the co… | part 2 of level 1 | 85/72 | 15.6 s |
| 32 | I take position behind Corvin's crossing with my staff aimed at the branch mouth, bolts ready, well clear of his shield line. | Erzähler | open_run_duration | Prepare the brood-guard ambush from a clear backline | part 2 of level 1 | 85/72 | 14.9 s |
| 33 | I hold my fire and stay still behind Corvin's crossing, letting the brood-guard settle before we strike. | Erzähler | open_run_duration | Await the ambush moment without drawing its feelers early | part 2 of level 1 | 85/72 | 16.4 s |
| 34 | I give my read: "It's on a fixed loop and doesn't check corners — we move down its track now while it's deep, quietly, and stay ready to fal… | Erzähler | open_run_duration | Agree to follow the brood-guard's track into the deep branch while it's away | part 2 of level 1 | 85/72 | 15.7 s |
| 35 | I keep moving quietly in Corvin's wake, staying to the wall side off the drag-track, matching Merrin's slow pace as the chewing sound carrie… | Erzähler | open_run_duration | Advance down the queen's branch behind Corvin's point | part 3 of level 1 of Glimmerdeep Grotto | 85/72 | 17.1 s |
| 36 | I whisper back to Corvin and Merrin: "That chewing stopped near the empty casing — the guard could be doubling back to the eggs. Do we clear… | Erzähler | open_run_duration | Decide with the party how to handle the egg chamber before the brood-guard returns | part 3 of level 1 of Glimmerdeep Grotto | 85/72 | 12.9 s |
| 37 | I follow Merrin's wall-side path in silence, staying low and clear of the shell bed, watching the dark arch for movement. | Erzähler | open_run_duration | Scout the egg chamber quietly alongside the party | part 3 of level 1 of Glimmerdeep Grotto | 85/72 | 13.3 s |
| 38 | I whisper it back to Corvin: "If the walker's in there brooding with her, the eggs out here are ours. If it's out walking, we take the nest … | Erzähler | open_run_duration | Decide with the party whether to strike the nest or withdraw | part 3 of level 1 of Glimmerdeep Grotto | 85/72 | 13.4 s |
| 39 | I breathe my answer to Corvin: "Then it's her first. A fire spell straight into the arch mouth on your mark — I start it, you two watch the … | Erzähler | open_run_duration | Propose striking the brooder with a surprise opening spell | part 3 of level 1 of Glimmerdeep Grotto | 85/72 | 19.4 s |
| 40 | I check my mana and whisper back: "I've fire in me for more than one bolt — I'll put it deep, onto her back past the rim, on your mark. Merr… | Erzähler | open_run_duration | Confirm the strike plan and prepare the deep fire cast | part 3 of level 1 of Glimmerdeep Grotto | 85/72 | 12.7 s |
| 41 | On Corvin's falling hand, I cast the fire bolt deep past the rim onto the brooder's back, then step back two paces toward him. | Erzähler | open_run_duration | Strike the brooder with the agreed opening spell | part 3 of level 1 of Glimmerdeep Grotto | 85/72 | 20.8 s |
| 42 | #skills | System (Befehl) | open_run_duration | Find out what spells I actually know before acting again | part 3 of level 1 of Glimmerdeep Grotto | 85/72 | 3.4 s |
| 43 | I stay stone-still, then breathe to Corvin: "It's arcane bolt, not fire — I have it ready on your next mark once she settles." | Erzähler | open_run_duration | Correct the failed cast: use Arcane Bolt on the brooder on Corvin's next mark | part 3 of level 1 of Glimmerdeep Grotto | 85/72 | 14.8 s |
| 44 | I wait until the claw-ticking has run steady for three breaths, arcane bolt held ready, and cast it deep onto the brooder's back the instant… | Engine (Menü/Rückfrage) | open_run_duration | Strike the settled brooder with Arcane Bolt on the mark | part 3 of level 1 of Glimmerdeep Grotto | 85/72 | 6.7 s |
| 45 | On Corvin's mark I cast Arcane Bolt at the sitter behind the arch, deep onto her back past the rim. | Engine (Menü/Rückfrage) | open_run_duration | Retarget the bolt using the scene's name for the brooder | part 3 of level 1 of Glimmerdeep Grotto | 85/72 | 4.2 s |
| 46 | I breathe to Corvin: "She's not a valid target while she's hidden — I can't cast on her through the arch. The bolt goes in the moment she sh… | Erzähler | open_run_duration | Report the targeting failure and adapt the plan: cast only when the creature emerges | part 3 of level 1 of Glimmerdeep Grotto | 85/72 | 14.3 s |
| 47 | I whisper back to Corvin: "Knock, then — a loose stone down the shell bed from cover. The bolt goes the moment she shows at the arch mouth." | Erzähler | open_run_duration | Bait the brooder out with a stone, ready to cast on her emergence | part 3 of level 1 of Glimmerdeep Grotto | 85/72 | 17.5 s |
| 48 | I hold my cast — eyes fixed on the arch mouth — and fire Arcane Bolt into her the instant her head crests the rim, on Corvin's dropped hand. | Engine (Menü/Rückfrage) | open_run_duration | Execute the agreed plan: bait successful, now wait for emergence and cast | part 3 of level 1 of Glimmerdeep Grotto | 85/72 | 5.9 s |
| 49 | I hold my cast — the scrape of claws means she's rising but not yet in sight. I keep Arcane Bolt ready and watch the arch mouth, waiting for… | Erzähler | open_run_duration | Wait for the brooder to emerge as an actual target before casting | part 3 of level 1 of Glimmerdeep Grotto | 85/72 | 16.8 s |
| 50 | I keep my cast held — the carapace fills the arch rim but she's not yet a target. I wait for her body to actually come through into the arch… | Erzähler | open_run_duration | Hold fire until the brooder emerges as a valid scene target, then strike on the agreed mar… | part 3 of level 1 of Glimmerdeep Grotto | 85/72 | 13.7 s |
| 51 | I hold my cast and my post — eyes on the arch mouth, saying nothing, waiting until her body actually comes through into the light on Corvin'… | Erzähler | open_run_duration | Wait for the brooder to fully emerge before casting | part 3 of level 1 of Glimmerdeep Grotto | 85/72 | 28.3 s |
| 52 | I whisper back: "The deep cast, then — your plan. Fire over her back past the rim on my word, your ward up the same beat. Let's wake her pro… | Erzähler | open_run_duration | Choose the louder option: lure the brooder out with a deeper cast over her back | part 3 of level 1 of Glimmerdeep Grotto | 85/72 | 18.5 s |
| 53 | I let my fire build, then say it plain: "Now — firing deep!" — and release the Arcane Bolt over her back past the rim into the nest. | Erzähler | open_run_duration | Execute the agreed deep cast to drive the brooder out of the arch | part 3 of level 1 of Glimmerdeep Grotto | 85/62 | 15.9 s |
| 54 | I fire Arcane Bolt at the brooder's head as she presses on Corvin's ward — she's through the arch and a target now. | Engine (Menü/Rückfrage) | open_run_duration | Attack the emerged brooder while she's pinned on the ward | part 3 of level 1 of Glimmerdeep Grotto | 85/62 | 4.8 s |
| 55 | I fire Arcane Bolt at the brooder beetle. | Engine (Menü/Rückfrage) | open_run_duration | Attack the emerged brooder now that she is through the arch | part 3 of level 1 of Glimmerdeep Grotto | 85/62 | 4.3 s |
| 56 | I fire Arcane Bolt at the giant beetle. | Engine (Menü/Rückfrage) | open_run_duration | Attack the emerged brooder with a simpler target name | part 3 of level 1 of Glimmerdeep Grotto | 85/62 | 4.8 s |
| 57 | I glance from the arch to Corvin and mutter, "She's not showing on my casting sense yet — is she actually through, or still digging?" | Erzähler | open_run_duration | Reconcile scene: System sees only allies, so confirm whether the brooder has actually emer… | part 3 of level 1 of Glimmerdeep Grotto | 85/62 | 21.4 s |
| 58 | "In on your lead, Corvin — I'll back you with fire if the young ones press us." I follow him through the arch. | Erzähler | open_run_duration | Enter the arch with Corvin's lead to find the nest | part 4 of level 1 | 85/62 | 20.2 s |
| 59 | I signal Corvin to hold, then let an Arcane Bolt fly at the Glimmer Queen's flank while she's still unaware and feeding. | Erzähler | open_run_duration | Ambush the unaware Glimmer Queen | part 4 of level 1 | 85/52 | 13.2 s |
| 60 | I cast Arcane Bolt at the Glimmer Queen's wounded flank. | Erzähler | open_run_duration | Finish the ambush fight | part 4 of level 1 | 64/42 | 15.5 s |
| 61 | #assign INT 4 WIL 3 VIT 3 | System (Befehl) | open_run_duration | Spend the ten level-up stat points from levels 3 and 4 | part 4 of level 1 | 64/42 | 3.4 s |
| 62 | I pick up the crystal spear and the chitin plate, then tell Corvin, "Level's clear — let's head back to town and turn the quest in at the Gu… | Erzähler | open_run_duration | Loot the queen's hoard and leave the cleared dungeon for the Guild turn-in | Adventurers' Guild hall, Glassmere | 64/57 | 27.9 s |
| 63 | #assign INT 2 WIL 2 VIT 1 | System (Befehl) | open_run_duration | Spend the five new level-up stat points from level 5 | Adventurers' Guild hall, Glassmere | 64/57 | 3.6 s |
| 64 | "Aye, let's see the board," I tell the clerk, and step over to read what contracts are posted. | Erzähler | open_run_duration | Look for the next worthwhile contract on the Guild board | Adventurers' Guild hall, Glassmere | 64/57 | 30.5 s |
| 65 | "The goblins pay best, but I'd rather not rush them in the dark. Let's take the snare-lodge errand now, and plan the wolves or goblins for a… | Erzähler | open_run_duration | Take the snare-lodge contract as a sensible evening-pending job | Adventurers' Guild hall, Glassmere | 64/57 | 23.9 s |
| 66 | I take the slip from the clerk. "Merrin — care to walk out to Coldbrook with us, or will you wait for morning?" | Engine (Menü/Rückfrage) | open_run_duration | Accept the snare-lodge errand and invite Merrin along | Adventurers' Guild hall, Glassmere | 64/57 | 5.3 s |
| 67 | The snare-lodge slip — Check the Snare-Lodge at Coldbrook, the one the clerk already wrote in the ledger. I take it and ask Merrin, "Care to… | Erzähler | open_run_duration | Confirm the snare-lodge contract slip and invite Merrin along | Adventurers' Guild hall, Glassmere | 64/57 | 20.0 s |
| 68 | "We take the lodge track — the contract wants someone standing at it, and daylight can check on Marrow after. Corvin, walk slow and watch fo… | Erzähler | open_run_duration | Head up the pine track to reach Marrow's snare-lodge at night, watching for snares | Marrow's snare-lodge | 64/64 | 29.4 s |
| 69 | "We've stood at it as asked. I'll turn the slip in at the Guild come morning — let's find Marrow's cot in the village for the night, if he'l… | Erzähler | open_run_duration | Complete the lodge errand, then seek lodging with Marrow | Marrow's cot | 64/66 | 25.5 s |
| 70 | "That's kind of you, Marrow. What'll it cost for the three of us — the floor by the fire and a share of the barley pot?" | Erzähler | open_run_duration | Agree on a fair price for Marrow's lodging and meal before sleeping | Marrow's cot | 64/66 | 19.1 s |
| 71 | I count out nine copper and hand it to Marrow for the floor and the barley, then ask him what the wolves have been taking and whether he'd p… | Erzähler |  | Pay the named price and ask about the wolf problem | Marrow's cot | 64/66 | 23.8 s |
| 72 | #pay dec.pay.t59.1 | System (Befehl) | open_run_duration | Pay Marrow's nine copper | Marrow's cot | 64/66 | 3.6 s |
| 73 | "I'd take the wolf bounty at the Guild, and your knowledge would be worth more than coin, Marrow. But tonight we sleep — we came to stand at… | Erzähler | open_run_duration | Pay accepted, agree on wolf plan for dawn and sleep at Marrow's | Marrow's cot | 120/140 | 19.6 s |
| 74 | "We've a slip to turn in at the Guild and a wolf bounty to take — Marrow, show us where they cross before we go, and we'll come back to your… | Erzähler | open_run_duration | Get Marrow's crossing knowledge, then head to the Guild to turn in the slip and take the w… | Adventurers' Guild hall, Glassmere | 120/140 | 28.3 s |
| 75 | I hand the lodge slip to the Guild clerk and ask to take the wolf bounty at Coldbrook as a new contract. | Erzähler | open_run_duration | Turn in the slip and take the wolf bounty | Adventurers' Guild hall, Glassmere | 120/140 | 34.4 s |
| 76 | I look over the fresh notices on the board, asking the clerk if any of them carry a bounty that suits a small group — and whether anything m… | Erzähler | open_run_duration | Check the new board for a worthwhile contract | Adventurers' Guild hall, Glassmere | 120/140 | 22.0 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 8 (notiert vor Zug 9): The prototype resolved only one action per message; the bolt landed but the adder merely shifted cover to the deep hole under the first piling.
- zu Zug 10 (notiert vor Zug 11): The System rejected 'dark water' as a target; the adder itself must be named and visible before a roll is possible.
- zu Zug 12 (notiert vor Zug 13): The System now lists 'Large Adder A' as a targetable actor, so the lure worked.
- zu Zug 13 (notiert vor Zug 14): Loot (skin, 2 fangs) and quest READY FOR TURN-IN confirmed by System; thigh bite wounds need attention.
- zu Zug 14 (notiert vor Zug 15): Thigh wounds are scored, not deep; leg shakes under weight. Doel introduced himself properly; farmer family nearby lost sheep to the adder.
- zu Zug 15 (notiert vor Zug 16): Thigh wounds need a herbwife's clean wraps per Doel's rumor; leg weak for long walking.
- zu Zug 17 (notiert vor Zug 18): Payout confirmed: 70 copper total. Clerk named Margit Crane, herbwife, red door over the chandlery by the fishmarket; look-fee waived via Guild. Board: wolves at Coldbrook, goblins at Rustcut (advised against), Glimmerdeep level one grotto, locket in a south-road toll hut.
- zu Zug 21 (notiert vor Zug 22): Pelder's debt threat against fishwife Wenna downstairs — a possible small side matter; not my business today.
- zu Zug 22 (notiert vor Zug 23): Engine required the exact price to be named before booking; Hesta has now given it: 2 for bed+supper, 3 for bath with boiled clothes.
- zu Zug 23 (notiert vor Zug 24): Bath was already booked at 3 copper per engine, so it is paid; narrator asked again but engine is authoritative.
- zu Zug 27 (notiert vor Zug 28): Level shows 0 of ? threats dealt with; near-nest beetles come fiercer, and wet sheen/cracked crystal footing are the named hazards.
- zu Zug 28 (notiert vor Zug 29): Two moldy abandoned packs and swept coin-grit sit in the dead camp; level still shows 0 of ? threats.
- zu Zug 32 (notiert vor Zug 33): It stopped at the branch mouth and the feelers read the changed room; the alarm may already be raised.
- zu Zug 33 (notiert vor Zug 34): Merrin reframed the guard as walking a path rather than guarding the mouth; party has spent about an hour waiting with no contact.
- zu Zug 35 (notiert vor Zug 36): The party has reached part 3: an egg chamber with a shed crystal casing and the chewing sound stopped just past it; the brood-guard's position is unconfirmed.
- zu Zug 39 (notiert vor Zug 40): Corvin's plan assigns Merrin to the crossing as a lookout for the rounds-walker; the arch ticking paused three beats, suggesting the brooder may have sensed us.
- zu Zug 40 (notiert vor Zug 41): The arch went fully silent before the mark — the brooder may already be alert.
- zu Zug 41 (notiert vor Zug 42): Fire bolt cast failed: I don't know that spell. Need to learn what skills I have.
- zu Zug 42 (notiert vor Zug 43): Cast failed because fire bolt isn't a known skill; Arcane Bolt (10 MP) is the actual offensive spell.
- zu Zug 43 (notiert vor Zug 44): The sitter resumed ticking on her own, suggesting she settled after the failed cast; the agreed plan is now bolt plus Corvin's ward on the same beat.
- zu Zug 44 (notiert vor Zug 45): System says 'the brooder' isn't a valid target in the active scene — the creature may not yet exist as a target until it emerges.
- zu Zug 45 (notiert vor Zug 46): The scene refuses attacks on the hidden sitter entirely — she may only become targetable once she emerges.
- zu Zug 46 (notiert vor Zug 47): Corvin confirms no line of sight casting; plan shifts to baiting her out, with retreat as the alternative.
- zu Zug 47 (notiert vor Zug 48): Bait worked: ticking broke and claws are taking hold, so the brooder should emerge as a targetable creature.
- zu Zug 48 (notiert vor Zug 49): The System rejects 'head cresting the arch mouth' — a partial glimpse isn't a target; the creature only becomes castable once she's actually in the scene at the arch.
- zu Zug 49 (notiert vor Zug 50): The System rejected 'head cresting the rim' — a partial glimpse isn't a target; the brooder only becomes castable when her body actually enters the arch mouth. She's rising slowly and listening; Corvin still waits on the falling-hand mark.
- zu Zug 52 (notiert vor Zug 53): Narration resolved the turn without a System result — mana cost and spell effect not yet confirmed in a panel.
- zu Zug 53 (notiert vor Zug 54): Deep cast confirmed: MP 62, d100 64, she filled the arch and is striking Corvin's ward — a valid target at last.
- zu Zug 54 (notiert vor Zug 55): System rejected the previous target phrasing as invalid despite her filling the arch — scene may need her registered as present or a simpler target name.
- zu Zug 55 (notiert vor Zug 56): The System twice refused the brooder as a target despite narration placing her in the arch; only allies appear in the active scene panel.
- zu Zug 56 (notiert vor Zug 57): Three target phrasings rejected; only allies appear in the active scene panel, suggesting the brooder is not yet registered as present despite narration placing her at the arch.
- zu Zug 57 (notiert vor Zug 58): Brooder confirmed never present — the rim held only shed shell; the System panel matched the narration all along.
- zu Zug 58 (notiert vor Zug 59): Queen confirmed present in the engine scene (HP 133/133, unaware); Merrin stayed watching the door.
- zu Zug 60 (notiert vor Zug 61): Queen defeated, +525 XP, two level-ups giving 10 free stat points; quest ready for turn-in at a Guild hall; spear and chitin plate still on the ground.
- zu Zug 63 (notiert vor Zug 64): Stat accounting looks off: the second #assign spent 5 points yet the System still reports 5 free points left; noting it and not spending more until #status clarifies.
- zu Zug 66 (notiert vor Zug 67): System clarify did not list the snare-lodge contract among the takeable options; the HUD already shows it as active, so I restate it explicitly.
- zu Zug 67 (notiert vor Zug 68): Narrator moved the party to the fork at Coldbrook but the engine result still lists the Guild hall as location; newest result governs, so I state the direction without assuming arrival.
- zu Zug 68 (notiert vor Zug 69): Engine confirmed quest READY at the lodge; also confirmed MP regen +7 from travel. Narration still describes the Guild hall door closing despite the engine recording arrival at the lodge — newest result governs.
- zu Zug 73 (notiert vor Zug 74): Recovery confirmed for all three; quest REACH done but the Guild turn-in is still pending.
- zu Zug 75 (notiert vor Zug 76): Wolf bounty listing expired at renewal; payout 70c received, coin 122.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t11 | 13 | 1 | – | nein | 1 | gewonnen, 75 XP |
| enc.t50 | 59 | 1 | – | nein | 1 | gewonnen, 525 XP |

## Quests

- **Adder at the Wychen Ford** — active (Zug 6) → completed (Zug 17), READY
  - Aufgabe: Kill 1 a large adder at the Wychen Ford. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 a large adder killed at the Wychen Ford.
- **Cull the Coldbrook Wolf Pack** — expired (Zug 64)
  - Aufgabe: Kill 4 timber wolves of the Coldbrook pack at the Coldbrook pines. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 timber wolves of the Coldbrook pack killed at the Coldbrook pines.
- **Drive Out the Rustcut Goblins** — expired (Zug 64)
  - Aufgabe: Kill 3 Rustcut goblins raiding the salt road at the Rustcut chalk pits. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 Rustcut goblins raiding the salt road killed at the Rustcut chalk pits.
- **Clear Glimmerdeep Grotto, Level 1** — active (Zug 19) → completed (Zug 62), READY, Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **The Locket in the Old Toll Hut** — expired (Zug 64)
  - Aufgabe: Jesp left her silver swallow locket behind when the old toll hut on the verge road was shut, and the hut is due for demolition. Bring the locket back to the Guild hall.
  - Endzustand: The locket is recovered from the old toll hut and returned to Jesp via the Guild.
- **Cull the Ford Adders** — expired (Zug 75)
  - Aufgabe: Kill 3 adder at the Wychen Ford. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 adder killed at the Wychen Ford.
- **Take Two Timber Wolves at Coldbrook** — expired (Zug 75)
  - Aufgabe: Kill 2 timber wolf at the Coldbrook pines. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 timber wolf killed at the Coldbrook pines.
- **Drive Down the Rustcut Goblin Band** — expired (Zug 75)
  - Aufgabe: Kill 4 Rustcut goblin at the Rustcut chalk pits. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 Rustcut goblin killed at the Rustcut chalk pits.
- **Clear Glimmerdeep Grotto, Level 1** — expired (Zug 75), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Check the Snare-Lodge at Coldbrook** — active (Zug 65) → completed (Zug 75), READY
  - Aufgabe: A trapper laid up with a twisted knee has not been able to reach his snare-lodge in the pines since the last cold snap and needs someone to go out and look in on it. Arriving at the lodge and reporting back that the visit was made fulfils t
  - Endzustand: The snare-lodge has been visited and the trapper knows someone has stood at it since the cold snap.

## Auffälligkeiten

- Zug 4, Nachricht 7 (planner_repaired): the planner's first answer needed a repair
- Zug 20, Nachricht 39 (planner_repaired): the planner's first answer needed a repair
- Zug 22, Nachricht 43 (planner_repaired): the planner's first answer needed a repair
- Zug 23, Nachricht 45 (planner_repaired): the planner's first answer needed a repair
- Zug 25, Nachricht 49 (planner_repaired): the planner's first answer needed a repair
- Zug 28, Nachricht 55 (planner_repaired): the planner's first answer needed a repair
- Zug 32, Nachricht 64 (dungeon_foe_refused): the narrator brought a foe the Dungeon's engine did not (giant plated six-legged shell queen): refused, no fight (Patch 8.4.1 guard)
- Zug 41, Nachricht 81 (planner_repaired): the planner's first answer needed a repair
- Zug 44, Nachricht 87 (planner_repaired): the planner's first answer needed a repair
- Zug 48, Nachricht 95 (planner_repaired): the planner's first answer needed a repair
- Zug 51, Nachricht 102 (dungeon_foe_refused): the narrator brought a foe the Dungeon's engine did not (great crystal brood-sitter): refused, no fight (Patch 8.4.1 guard)
- Zug 52, Nachricht 104 (extraction_repaired): the extractor's first answer needed a repair
- Zug 53, Nachricht 106 (dungeon_foe_refused): the narrator brought a foe the Dungeon's engine did not (great crystal beetle): refused, no fight (Patch 8.4.1 guard)
- Zug 68, Nachricht 135 (planner_repaired): the planner's first answer needed a repair
- Zug 73, Nachricht 145 (planner_repaired): the planner's first answer needed a repair
- Spieler: 13× keine gültige JSON-Entscheidung (Züge 10, 12, 19, 30, 37, 42, 43, 46, 47, 58, 62, 63, 66)
- Einrichtung: reload restored test chat "Avereth Live 20261208-003431Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 1 Chat-Completion-Aufruf(e) ohne Engine-Block und ohne Engine-Rolle (Nr. 80): hat SillyTavern den Engine-Block weggekürzt (Kontextgröße) oder lief eine fremde Generierung?

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_branch 1, ambient 2, entity_fact 4, regard_holder 1, standpoint_evidence 2, thread_change 18, schema 10, npc_continuity 1, world_rule 5, regard_evidence 5, engine_owned_detail 1, anchor_first_contact 4, engine_booked 2, offer 3, no_go 3, time_authority 6, scene_context 2, engine_owned_fact 1, party_decision 6, dungeon_foe 3, creature_continuity 6, knowledge_source 4, dungeon_sight 1, quest 1, anchor_development 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 1 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 1 mit Erzähltext, 0 leer, 0 ohne Antwort; 1 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 13/77 Erstantworten ungültig (16.9 %); 13 Zusatzanfragen; 1 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 81 | 11 | 1.5 s | 3.7 s | 14962 | 12800 | 128 | 52 | stop 81 | 0 |
| narrator | 62 | 0 | 5.8 s | 9.7 s | 13968 | 8960 | 512 | 82 | stop 62 | 1 |
| extract | 62 | 1 | 5.4 s | 11.6 s | 16629 | 13568 | 717 | 309 | stop 62 | 0 |
| board | 4 | 1 | 10.5 s | 12.8 s | 3496 | 1664 | 1589 | 252 | stop 4 | 0 |
| other | 1 | 0 | 0.8 s | 0.8 s | 311 | 0 | 46 | 10 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 28:00 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 12.5 s) | 0:33 min |
| 76 Züge, Spiel (Senden bis HUD nach der Extraktion) | 21:53 min — Median 16.8 s, p90 28.3 s, max 47.0 s |
| 76 Züge, Spieler-Entscheidung | 2:16 min — Median 1.5 s, 14 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:38 min / 0:40 min / 7:07 min / 7:06 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 19.1 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 12:43 min, 80 Züge ≈ 25:25 min (ohne Einrichtung) |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (432 Dateien, Größe und Zeit): unverändert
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
