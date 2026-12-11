# Avereth Live-Test 20261211-070824Z-nu_free_r_v3

## Kurzfassung

- **Ergebnis:** abgebrochen: Fehler im Runner — player failure: provider rejected the request (HTTP 402: budget guard refused the call (turn boundary: 0.0310 USD left for run P3-R-43002-N8-T3 (experiment or share), below the turn reserve 0.03: no new turn)). No retry sent.
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** rogue (rogue.razor_cut, rogue.evasive_step) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nu_free_r_v3 („Nutzertest freie Kampagne Rogue (Nutzerprofil)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Rogue: quiet and quick, careful with his coin, likes to slip past trouble when he can.
- **Züge:** 77 · **Dauer:** 19:41 min · **LLM-Aufrufe der Engine/des Erzählers:** 192
- **Beobachtete Abdeckung:** 8 unterschiedliche gebuchte Reiseziele · 6 Kämpfe · 1 Verkäufe (2 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 3
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | b7dc955981df (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8171, Start 15.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/P3-R-43002-N8-T3/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/P3-R-43002-N8-T3/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261211-070824Z-nu_free_r_v3“, Seed 43002 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | *i pick rogue* | Engine (Menü/Rückfrage) | creation_complete | choose rogue class | public roadside verge outside Glassmere | 80/60 | 3.2 s |
| 2 | razor cut and evasive step | Engine (Menü/Rückfrage) | creation_complete | finish character creation | public roadside verge outside Glassmere | 80/60 | 3.2 s |
| 3 | *i make my way to the adventurers guild in Glassmere* | Erzähler | open_run_duration | find the guild hall | Adventurers' Guild hall, Glassmere | 80/60 | 16.3 s |
| 4 | *i walk up to the counter and say* hello im alaric and im here to register | Erzähler | open_run_duration | register at the guild | Adventurers' Guild hall, Glassmere | 80/60 | 7.4 s |
| 5 | yes twenty it is *i say and pay the fee* | Erzähler | open_run_duration | pay registration | Adventurers' Guild hall, Glassmere | 80/60 | 9.2 s |
| 6 | *i nod and go look at the board, scanning for novice work* | Erzähler | open_run_duration | look at the quest board | Adventurers' Guild hall, Glassmere | 80/60 | 7.1 s |
| 7 |  | Erzähler | open_run_duration | take the wolf job | Adventurers' Guild hall, Glassmere | 80/60 | 8.7 s |
| 8 | big grey one, got it *i say and take the east road toward the coppice* | Erzähler | open_run_duration | head out to hunt the wolf | the roadside coppice east of Glassmere | 80/60 | 9.5 s |
| 9 | *i study the tracks and slip into the coppice, following the ditch line* | Erzähler |  | track the wolf into the coppice | the roadside coppice east of Glassmere | 80/60 | 9.9 s |
| 10 |  | Erzähler | open_run_duration | open the fight and cut at the wolf | the roadside coppice east of Glassmere | 74/60 | 7.8 s |
| 11 | *i wrap my forearm with a strip of cloth and start the walk back to glassmere* | Erzähler |  | head back to turn in the wolf job | Glassmere | 74/60 | 10.7 s |
| 12 | *i head to the guild desk to turn in the wolf job* | Erzähler | open_run_duration | turn in the wolf contract | Adventurers' Guild hall, Glassmere | 74/60 | 8.7 s |
| 13 | #assign dex 3 vit 2 | System (Befehl) | open_run_duration | spend stat points on dex and vit | Adventurers' Guild hall, Glassmere | 74/60 | 3.2 s |
| 14 | #assign AGI 3 VIT 2 | System (Befehl) | open_run_duration | spend stat points | Adventurers' Guild hall, Glassmere | 74/60 | 3.2 s |
| 15 | *i glance at the board and pick the tannery dogs job, looks close enough* | Erzähler | open_run_duration | take the tannery dogs job | Adventurers' Guild hall, Glassmere | 74/60 | 10.0 s |
| 16 | *i take the slip and head out the south road to the tannery flats* | Erzähler | open_run_duration | head to the tannery flats | the tannery scrap flats south of Glassmere | 74/60 | 10.8 s |
| 17 | *i nod to the worker and head for the counting shed to find wexlow* | Erzähler |  | find wexlow | the tannery scrap flats south of Glassmere | 74/60 | 8.8 s |
| 18 | *i draw my blade and start the fight, eyeing the closest dog* | Erzähler |  | start the fight | the tannery scrap flats south of Glassmere | 74/60 | 8.2 s |
| 19 | *i strike at the near dog before it can circle* | Erzähler | open_run_duration | attack the engaged dog | the tannery scrap flats south of Glassmere | 61/60 | 11.0 s |
| 20 | *i wrench free and cut at the dog on my leg* | Engine (Menü/Rückfrage) | open_run_duration | attack the dog biting my leg | the tannery scrap flats south of Glassmere | 61/60 | 5.0 s |
| 21 |  | Erzähler |  | razor cut dog C | the tannery scrap flats south of Glassmere | 53/60 | 13.3 s |
| 22 | *i cut the last one off my leg* | Erzähler | open_run_duration | kill the last dog | the tannery scrap flats south of Glassmere | 44/60 | 11.2 s |
| 23 | *i finish it, one more cut* | Erzähler | open_run_duration | kill the last dog | the tannery scrap flats south of Glassmere | 44/60 | 11.5 s |
| 24 | #assign STR 3 VIT 2 | System (Befehl) | open_run_duration | spend stat points | the tannery scrap flats south of Glassmere | 44/60 | 3.3 s |
| 25 | *i pick my way toward the heap, careful of the pits, blade out* | Erzähler | open_run_duration | approach the fourth dog | the tannery scrap flats south of Glassmere | 44/60 | 10.5 s |
| 26 | *i step back off the tunnel mouth and wait for it to come out, blade ready* | Erzähler |  | let the dog come out of the den | the tannery scrap flats south of Glassmere | 44/60 | 10.3 s |
| 27 | *i sidestep and stab for its throat as it lunges* | Erzähler | open_run_duration | kill the big dog | the tannery scrap flats south of Glassmere | 44/60 | 8.2 s |
| 28 | *i wheel into it and drive the dagger down at its neck* | Erzähler | open_run_duration | kill the big dog | the tannery scrap flats south of Glassmere | 44/60 | 10.4 s |
| 29 | *i cross the gap and drive the dagger at its neck* | Erzähler | open_run_duration | close and finish the big dog | the tannery scrap flats south of Glassmere | 30/60 | 8.2 s |
| 30 |  | Erzähler |  | finish the dog | the tannery scrap flats south of Glassmere | 30/60 | 11.5 s |
| 31 | how much for the water and the rag? *i ask as i wrap the sleeve over the worse arm* | Erzähler | open_run_duration | ask the price before buying | the tannery scrap flats south of Glassmere | 30/60 | 27.8 s |
| 32 | *i sit on the bench and wash the bites with the scoop, then wrap them loose with the rag* thanks wexlow *i say and get up to head back north… | Erzähler | open_run_duration | dress the wounds for free, then walk back to the guild | Adventurers' Guild hall, Glassmere | 30/60 | 14.0 s |
| 33 | here to turn in the dog cull *i say and lay the slip and the fang on the counter* and ill take that salve too | Erzähler |  | turn in contract and take salve | Adventurers' Guild hall, Glassmere | 30/60 | 14.3 s |
| 34 | thanks *i say and take the salve* i might rest up first but ill read the board | Erzähler |  | turn done, then check board | Adventurers' Guild hall, Glassmere | 30/60 | 9.9 s |
| 35 | *i take the ford slip off the board* ill walk the ford first then rest | Erzähler | open_run_duration | take the easy job | Milestone Ford on the Eastern Road | 30/60 | 12.6 s |
| 36 | #assign str 3 vit 2 | System (Befehl) | open_run_duration | spend stat points | Milestone Ford on the Eastern Road | 30/60 | 3.3 s |
| 37 | #rest 180 | System (Befehl) | open_run_duration | rest before walking on | Milestone Ford on the Eastern Road | 67/60 | 3.3 s |
| 38 | *i look the ford over and then walk on toward the toll-keepers house at harrowfield* | Erzähler |  | deliver the report | toll-keeper's house at Harrowfield | 67/60 | 10.4 s |
| 39 | its still standing *i say and hand over the slip* crossing held and the rope line is up | Erzähler | open_run_duration | report the ford is fine | toll-keeper's house at Harrowfield | 67/60 | 9.4 s |
| 40 | ill take some supper thanks *i say and step inside* the road back can wait till i eat | Erzähler |  | accept the meal | toll-keeper's house at Harrowfield | 67/60 | 11.0 s |
| 41 | two gold *i say and push the coins across the table before i eat* | Erzähler |  | pay the 2 gold for supper | toll-keeper's house at Harrowfield | 67/60 | 11.6 s |
| 42 | *i slip out the door, knife low, and close on the nearest dog* | Erzähler | open_run_duration | start the fight on the dogs | toll-keeper's house at Harrowfield | 67/60 | 11.8 s |
| 43 |  | Erzähler |  | razor cut the lead dog | toll-keeper's house at Harrowfield | 57/60 | 10.9 s |
| 44 |  | Erzähler |  | razor cut dog F | toll-keeper's house at Harrowfield | 52/60 | 12.6 s |
| 45 | let it go its done *i say and step back from the ford* | Engine (Menü/Rückfrage) | open_run_duration | not chase the retreating dog | toll-keeper's house at Harrowfield | 52/60 | 6.5 s |
| 46 | *i follow her up to the house* thanks, that salve sounds good | Erzähler | open_run_duration | leave the ford, follow her to the house | toll-keeper's house at Harrowfield | 52/60 | 9.2 s |
| 47 | *i spin and cut at the dog* | Erzähler | open_run_duration | kill the last dog | toll-keeper's house at Harrowfield | 52/60 | 34.9 s |
| 48 | #assign VIT 3 STA 2 | System (Befehl) | open_run_duration | spend stat points | toll-keeper's house at Harrowfield | 52/60 | 3.4 s |
| 49 | #assign VIT 3 AGI 2 | System (Befehl) | open_run_duration | spend stat points | toll-keeper's house at Harrowfield | 52/60 | 3.4 s |
| 50 | *i roll up my sleeve and let her look at the arm* thanks for the stew *i say and take the salve* | Erzähler | open_run_duration | take salve and stew, get patched up | toll-keeper's house at Harrowfield | 52/60 | 14.8 s |
| 51 | *i nod* deal, five gold for the work. i leave you the pelts and fangs, theyd only weigh me down | Erzähler | open_run_duration | take the offered pay | toll-keeper's house at Harrowfield | 52/60 | 18.8 s |
| 52 | *i glance at my leg* the settle by the fire suits me fine, thanks. and ill take the seven gold | Erzähler | open_run_duration | take the pay, stay the night by the fire | toll-keeper's house at Harrowfield | 145/60 | 16.5 s |
| 53 | *i take the pot of porridge and eat a bite before stepping out* thanks for all that *i say toward the yard* | Erzähler | open_run_duration | grab porridge, check travel options | Glassmere countryside | 145/60 | 16.0 s |
| 54 | *i head into town, the gate is close enough* glassmere it is | Erzähler | open_run_duration | travel to Glassmere | Glassmere | 145/60 | 9.7 s |
| 55 | *i walk up to the slip-window and glance at the board* | Erzähler | open_run_duration | look at the guild board | Adventurers' Guild hall, Glassmere | 145/60 | 16.4 s |
| 56 | the ford slip first *i say and hold it out* then ill take the tannery dogs one | Erzähler | open_run_duration | turn in the ford quest and take the dog cull | Adventurers' Guild hall, Glassmere | 145/60 | 14.8 s |
| 57 | *i nod at the lad* ill keep an eye out for the box if the shed stands open *i turn back to the clerk* ill take the deed box slip too | Erzähler | open_run_duration | take the deed box job | Adventurers' Guild hall, Glassmere | 145/60 | 15.4 s |
| 58 | *i take both slips and follow perrin out* right, lead the way down to the flats | Erzähler | open_run_duration | head to the tannery flats with perrin | the tannery scrap flats south of Glassmere | 145/60 | 13.4 s |
| 59 | aye, now is the right time for it *i say* if your showing me past the third range lead on | Erzähler |  | head for the counting shed with perrin | the tannery scrap flats south of Glassmere | 145/60 | 15.9 s |
| 60 | *i step back from the heaps and watch them shift* perrin get back to wexlow, this is my part now *i say quietly, keeping my eyes on the tunn… | Erzähler | open_run_duration | send perrin back and watch the heaps | the tannery scrap flats south of Glassmere | 145/60 | 13.6 s |
| 61 | *i draw my blades and wait for it to commit, letting it make the first move* | Erzähler |  | start the fight carefully | the tannery scrap flats south of Glassmere | 145/60 | 11.1 s |
| 62 | *i step in fast and cut at the torn-ear dog before the fourth one shows* | Erzähler | open_run_duration | strike the torn-ear dog before the fourth arrives | the tannery scrap flats south of Glassmere | 145/60 | 13.7 s |
| 63 | #assign AGI 3 STA 2 | System (Befehl) | open_run_duration | spend stat points | the tannery scrap flats south of Glassmere | 145/60 | 3.6 s |
| 64 | #assign AGI 3 INT 2 | System (Befehl) | open_run_duration | spend stat points | the tannery scrap flats south of Glassmere | 145/60 | 3.6 s |
| 65 | *i pick up the rag and scoop of water, then draw steel and go for the next dog* | Engine (Menü/Rückfrage) | open_run_duration | take the rag and fight the remaining dogs | the tannery scrap flats south of Glassmere | 145/60 | 6.4 s |
| 66 | *i go for the first dog in the tunnel, blade low* | Erzähler |  | fight the remaining dogs | the tannery scrap flats south of Glassmere | 145/60 | 10.8 s |
| 67 | *i close in on the dog at the tunnel mouth* | Erzähler | open_run_duration | close in on dog I | the tannery scrap flats south of Glassmere | 145/60 | 14.6 s |
| 68 | *i step right up to the tunnel mouth, blade up* | Erzähler | open_run_duration | get into reach of dog I | the tannery scrap flats south of Glassmere | 145/60 | 9.9 s |
| 69 | come on then *i growl and set my feet to meet the charge* | Erzähler | open_run_duration | meet the charging dog with razor cut | the tannery scrap flats south of Glassmere | 145/60 | 12.1 s |
| 70 |  | Erzähler | open_run_duration | kill the second dog with razor cut | the tannery scrap flats south of Glassmere | 145/60 | 13.1 s |
| 71 | *i grab the rag and water, wipe my blade and my arms, then head for the black door of the counting shed* | Erzähler | open_run_duration | clean up and check the counting shed for the deed box | counting shed | 145/60 | 15.4 s |
| 72 | *i slip inside low, blade out, eyes on the lighter patch in the dark* | Erzähler | open_run_duration | investigate the shed interior | counting shed | 145/60 | 12.6 s |
| 73 | *i back away toward the door, blade lowered, giving it the way out* | Erzähler | open_run_duration | let the young dog slip past and search for the deed box | counting shed | 145/60 | 11.4 s |
| 74 | *i kneel and check under the bench and through the ledger stacks for the deed box* | Erzähler | open_run_duration | search for the deed box | counting shed | 145/60 | 10.0 s |
| 75 | *i take the deed box, give the floorboards a last wary look, and back out the door before whatever is under there gets curious* | Erzähler | open_run_duration | take the deed box and leave the thing under the boards alone | the tannery scrap flats south of Glassmere | 145/61 | 10.4 s |
| 76 | *i give the young one a wide berth and take the track back toward town* | Erzähler | open_run_duration | avoid the young dog and head back | Glassmere | 145/65 | 11.4 s |
| 77 | *i head into the guild hall and open the quest tab to turn in the cull and the deed box* | Erzähler | open_run_duration | turn in both jobs | Adventurers' Guild hall, Glassmere | 145/66 | 14.0 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 13 (notiert vor Zug 14): system didnt accept dex, wants full stat names
- zu Zug 15 (notiert vor Zug 16): quest:...cull_the_feral_dogs was still listed on the board, maybe i double took it? it was accepted though
- zu Zug 18 (notiert vor Zug 19): earlier attack failed because the target was still at short range, basic attack only reaches engaged
- zu Zug 21 (notiert vor Zug 22): world takeover failed again with 2 unread lines, there is an action-retry button
- zu Zug 33 (notiert vor Zug 34): engine says world takeover incomplete on its own line
- zu Zug 35 (notiert vor Zug 36): quest goal already flagged done but not turned in yet; hp still very low at 30/115
- zu Zug 39 (notiert vor Zug 40): xp only 15 from level up but no free points shown
- zu Zug 40 (notiert vor Zug 41): seller finally named a price: 2 gold for the bowl
- zu Zug 41 (notiert vor Zug 42): combat draft was open before i pressed start, maybe pressing the skill alone would have sent
- zu Zug 44 (notiert vor Zug 45): panel still lists the dog engaged though the narrator clearly said it fled
- zu Zug 45 (notiert vor Zug 46): combat panel is stale, narrator already ended the fight, so i sent text only without a hud action
- zu Zug 46 (notiert vor Zug 47): the fight is on again, my earlier retreat was rejected
- zu Zug 51 (notiert vor Zug 52): the engine split a sale message into a second part with a price open for the shelter, nothing was bought yet
- zu Zug 54 (notiert vor Zug 55): the board in the chat lists the same ford quest already done, plus a grotto job
- zu Zug 63 (notiert vor Zug 64): last assign failed because STA is not a stat
- zu Zug 66 (notiert vor Zug 67): contract needs grown dogs only, the pup does not count
- zu Zug 67 (notiert vor Zug 68): engine refused my free-text movement, the hud move control should work
- zu Zug 68 (notiert vor Zug 69): the charge is committed so i add the step closer to the razor cut as the engine wants
- zu Zug 74 (notiert vor Zug 75): only 3/4 dog kills so the cull is one short, and the box settles for 30 gold either way
- zu Zug 75 (notiert vor Zug 76): the last dog is only a young one so it would not count toward the cull; i leave it and head home with the box

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t10 | 10 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t17 | 19 | 3 | – | nein | 3 | gewonnen, 240 XP |
| enc.t25 | 29 | 1 | – | nein | 1 | gewonnen, 120 XP |
| enc.t37 | 42 | 3 | – | nein | 3 | gewonnen, 180 XP |
| enc.t54 | 62 | 1 | – | nein | 1 | gewonnen, 120 XP |
| enc.t58 | 69 | 2 | – | nein | 2 | gewonnen, 300 XP |

## Quests

- **Cull the Feral Dogs at the Tannery Flats** — active (Zug 15) → completed (Zug 33)
  - Aufgabe: Kill 4 feral dogs that have denned among the scrap pits and worry carts and workers at the flats at the tannery scrap flats south of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 feral dogs that have denned among the scrap pits and worry carts and workers at the flats killed at the tannery scrap flats south of Glassmere.
- **Clear Glimmerdeep Grotto, Level 1** — expired (Zug 55), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Cull one wolf at the roadside coppice east of Glassmere** — active (Zug 7) → completed (Zug 12), READY
  - Aufgabe: Kill 1 wolf at the roadside coppice east of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 wolf killed at the roadside coppice east of Glassmere.
- **Check the Milestone Ford After the Storms** — active (Zug 35) → completed (Zug 56), READY
  - Aufgabe: The stormwaters have cut the ferry track and no one has reached the milestone ford on the eastern road since the rains. The toll-keeper needs to know the crossing is there and passable.
  - Endzustand: Someone from the Guild has visited the milestone ford on the eastern road and the toll-keeper has the report.
- **Cull the feral dogs on the tannery scrap flats** — active (Zug 56)
  - Aufgabe: Kill 4 feral dogs at the tannery scrap flats south of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 feral dogs killed at the tannery scrap flats south of Glassmere.
- **The tanners' deed box in the counting shed** — active (Zug 57) → completed (Zug 77)
  - Aufgabe: Orla Vesh locked the shed's deed box with the tanners' land papers inside when the dogs first scattered the crews, and no one has dared the flats since. Retrieve the deed box and bring it back to the Guild hall.
  - Endzustand: The deed box with the tanners' land papers is recovered from the counting shed and returned to the Guild.

## Auffälligkeiten

- Zug 26, Nachricht 51 (planner_repaired): the planner's first answer needed a repair
- Zug 60, Nachricht 119 (planner_repaired): the planner's first answer needed a repair
- Zug 77, Nachricht 153 (planner_repaired): the planner's first answer needed a repair
- Spieler: 19× keine gültige JSON-Entscheidung (Züge 4, 6, 8, 9, 25, 27, 28, 29, 33, 37, 38, 49, 51, 54, 63, 67, 72, 74, 77)
- Einrichtung: reload restored test chat "Avereth Live 20261211-070824Z-nu_free_r_v3" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: ambient 3, attack_commitment 5, world_rule 10, group_unclear 1, engine_owned_fact 2, offer 3, regard_evidence 4, engine_owned_combat 1, schema 2, thread_change 2, engine_booked 2, engine_recovery 1, regard_holder 1, plan_evidence 1, quest_dependency 2, anchor_absent 1, quest_count 1, engine_owned 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 19/94 Erstantworten ungültig (20.2 %); 19 Zusatzanfragen; 1 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 62 | 3 | 1.0 s | 1.9 s | 15006 | 12800 | 125 | 56 | stop 62 | 0 |
| board | 3 | 1 | 4.7 s | 6.8 s | 3458 | 3072 | 1357 | 28 | stop 3 | 0 |
| narrator | 63 | 0 | 2.9 s | 3.9 s | 13293 | 9216 | 430 | 60 | stop 63 | 0 |
| extract | 64 | 0 | 2.4 s | 5.6 s | 11590 | 8960 | 420 | 233 | stop 64 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 19:41 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 15.0 s) | 0:35 min |
| 77 Züge, Spiel (Senden bis HUD nach der Extraktion) | 13:50 min — Median 10.7 s, p90 15.9 s, max 34.9 s |
| 77 Züge, Spieler-Entscheidung | 1:21 min — Median 1.0 s, 20 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:17 min / 0:16 min / 3:54 min / 3:27 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 11.8 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 7:53 min, 80 Züge ≈ 15:46 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 47 | – | 34.9 s | 10.7 s |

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
