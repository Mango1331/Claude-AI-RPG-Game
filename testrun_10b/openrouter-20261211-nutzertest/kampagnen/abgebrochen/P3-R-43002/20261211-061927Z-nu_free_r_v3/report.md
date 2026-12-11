# Avereth Live-Test 20261211-061927Z-nu_free_r_v3

## Kurzfassung

- **Ergebnis:** abgebrochen: unerwarteter UI-Zustand — turn 34: no reply after the message
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** rogue (rogue.razor_cut, rogue.evasive_step) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nu_free_r_v3 („Nutzertest freie Kampagne Rogue (Nutzerprofil)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Rogue: quiet and quick, careful with his coin, likes to slip past trouble when he can.
- **Züge:** 34 · **Dauer:** 7:30 min · **LLM-Aufrufe der Engine/des Erzählers:** 85
- **Beobachtete Abdeckung:** 4 unterschiedliche gebuchte Reiseziele · 1 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 9
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | d676a605acba (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8162, Start 15.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/P3-R-43002/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/P3-R-43002/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261211-061927Z-nu_free_r_v3“, Seed 43002 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | rogue | Engine (Menü/Rückfrage) | creation_complete | pick rogue class | public roadside verge outside Glassmere | 80/60 | 3.6 s |
| 2 | razor cut and evasive step | Engine (Menü/Rückfrage) | creation_complete | pick starter skills | public roadside verge outside Glassmere | 80/60 | 3.2 s |
| 3 | *i make my way to the adventurers guild in Glassmere* | Erzähler | open_run_duration | go to the guild | Adventurers' Guild hall, Glassmere | 80/60 | 15.7 s |
| 4 | *i walk up to the clerk and say* hello my name is alaric and im here to register | Erzähler | open_run_duration | register at the guild | Adventurers' Guild hall, Glassmere | 80/60 | 6.0 s |
| 5 | *i nod* deal *i say and push the coins over* | Erzähler | open_run_duration | pay the 20 gold registration fee | Adventurers' Guild hall, Glassmere | 80/60 | 8.9 s |
| 6 | *i wander over to the contracts board and scan the novice slips* | Erzähler | open_run_duration | look at the quest board | Adventurers' Guild hall, Glassmere | 80/60 | 6.3 s |
| 7 |  | Erzähler | open_run_duration | take the serpent job | Adventurers' Guild hall, Glassmere | 80/60 | 7.4 s |
| 8 | *i head out the door and make my way down the south road to the reedwater ford* | Erzähler | open_run_duration | go to the serpent job | Reedwater ford, a reed-fringed crossing on the stream south of Glassmere | 80/60 | 8.6 s |
| 9 | *i walk onto the plank jetty and call over to the wading ferryman* hey im after the snake. where has it been striking? | Erzähler | open_run_duration | ask the ferryman about the serpent | Reedwater ford, a reed-fringed crossing on the stream south of Glassmere | 80/60 | 10.2 s |
| 10 | so it sticks to the shallows and the soft mud on the far bank *i say* ill wade out mid ford then and see if it fancies me | Erzähler |  | plan the hunt | Reedwater ford, a reed-fringed crossing on the stream south of Glassmere | 80/60 | 9.7 s |
| 11 |  | Erzähler | open_run_duration | strike the serpent | Reedwater ford, a reed-fringed crossing on the stream south of Glassmere | 75/60 | 12.8 s |
| 12 | *grimace and say* that will need a bandage when im back *i wade out of the ford and start the walk back to the guild hall* | Erzähler | open_run_duration | return to the guild for turn-in | Adventurers' Guild hall, Glassmere | 75/60 | 8.7 s |
| 13 | it obliged. bit me clean though *i say and nod at the board* the serpent is dead, id like to turn it in | Erzähler | open_run_duration | turn in the serpent job | Adventurers' Guild hall, Glassmere | 75/60 | 9.3 s |
| 14 | #assign dex 3 vit 2 | System (Befehl) | open_run_duration | spend my stat points | Adventurers' Guild hall, Glassmere | 75/60 | 3.2 s |
| 15 | *i glance at the board while the screen catches up* | Erzähler | open_run_duration | clear the stuck selection | Adventurers' Guild hall, Glassmere | 75/60 | 8.5 s |
| 16 | *i sit on the bench and take the linen to bind the cut before i decide* | Erzähler | open_run_duration | spend points, bind wound | Adventurers' Guild hall, Glassmere | 75/60 | 7.9 s |
| 17 | *i stand and nod to brava* the lens it is *i take the contract and head for the holt* | Erzähler | open_run_duration | take the lens job | Willow holt stepping stones | 75/60 | 11.2 s |
| 18 | *i hurry to the stones and grab the lens first* | Erzähler | open_run_duration | grab the lens before the other man gets there | Willow holt stepping stones | 67/60 | 10.0 s |
| 19 | *i catch my breath and call back* just wet thats all *i reach for the lens while im at it* | Erzähler | open_run_duration | answer the swordsman and grab the lens | Willow holt stepping stones | 67/60 | 10.3 s |
| 20 | its mine i went in for it. *i wade back to the bank* lets walk together im alaric | Erzähler | open_run_duration | claim the lens, walk back with him | Glassmere | 67/60 | 10.3 s |
| 21 | #assign agi 3 vit 2 | System (Befehl) | open_run_duration | spend free stat points | Glassmere | 67/60 | 3.3 s |
| 22 | *i lead on toward the hall* after you no wait me first *i grin and head for the guild door* | Erzähler | open_run_duration | walk back to the guild hall with corvan, turn in the lens | Adventurers' Guild hall, Glassmere | 67/60 | 9.9 s |
| 23 | whole as far as i can tell *i fish the lens out and hand it over* | Erzähler |  | hand over the lens and turn it in | Adventurers' Guild hall, Glassmere | 67/60 | 9.3 s |
| 24 | aye close it *i nod at the ledger* | Erzähler |  | turn in the lens for sixty gold | Adventurers' Guild hall, Glassmere | 67/60 | 10.5 s |
| 25 | *i sigh* it slipped the pouch at the crossing somehow. corvan, come on, il take you for half the pay | Engine (Menü/Rückfrage) | open_run_duration | go back for the lens with corvan | Adventurers' Guild hall, Glassmere | 67/60 | 4.4 s |
| 26 | corvan, come back out with me and you get half the pay for it | Engine (Menü/Rückfrage) | open_run_duration | offer corvan half the pay to come along | Adventurers' Guild hall, Glassmere | 67/60 | 4.8 s |
| 27 | *i head for the door* corvan, lets move before someone else snatches it | Erzähler | open_run_duration | go back for the lens with corvan | Willow holt stepping stones | 67/60 | 12.6 s |
| 28 | *i stop a few paces off, hand loose near my belt* easy. i dropped it, im just back for it. you turned anything up yet? | Erzähler | open_run_duration | talk to the rival seeker | Willow holt stepping stones | 67/60 | 8.5 s |
| 29 | aye that was me. tell you what, we split the water and search both banks, finder keeps the paper but i pay you something fair for your after… | Engine (Menü/Rückfrage) |  | propose a search split | Willow holt stepping stones | 67/60 | 5.9 s |
| 30 | aye that was me. so, we search together, finder keeps the paper and i pay the other something fair for the afternoon. deal? | Engine (Menü/Rückfrage) | open_run_duration | settle the search split as a party deal | Willow holt stepping stones | 67/60 | 6.5 s |
| 31 | the seeker then, we search both banks and the stones, finder keeps the lens *i say and open the party tab* |  | open_run_duration | open party tab to settle the deal | Willow holt stepping stones | 67/60 | 5.3 s |
| 32 | *i nod at the seeker* we search together, finder keeps the lens and i pay you fair for the afternoon. deal? | Erzähler | open_run_duration | settle the deal in words | Willow holt stepping stones | 67/60 | 9.6 s |
| 33 | a third it is. you wade, i watch the banks *i say and spit on my palm* | Erzähler | open_run_duration | accept the third cut deal | Willow holt stepping stones | 67/60 | 10.9 s |
| 34 | *i take the junk and walk the willow line, scanning the mud* | – | open_run_duration | search the banks while Dritt wades | Willow holt stepping stones | 67/60 | 24.1 s **no reply after the message** |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 2 (notiert vor Zug 3): creation complete, rogue ready
- zu Zug 14 (notiert vor Zug 15): a quest accept got stuck in the action draft, clearing it first
- zu Zug 22 (notiert vor Zug 23): the turn-in control is actually the accept button on the board, not a turn-in — watching what it does
- zu Zug 24 (notiert vor Zug 25): the engine says i never had the lens in hand, narrator says i lost it at the crossing — going with the narration
- zu Zug 25 (notiert vor Zug 26): system wants the offer quoted exactly, maybe to formalize the party deal
- zu Zug 26 (notiert vor Zug 27): party formed, i chose the keep-active option over the 30 gold partial
- zu Zug 29 (notiert vor Zug 30): the party panel popped up asking to pick a companion or offer, so i open the party tab
- zu Zug 30 (notiert vor Zug 31): party panel asks to select a companion or offer but tab-party shows only 1 entry, maybe the seeker needs to be identified first
- zu Zug 31 (notiert vor Zug 32): the party tab only shows the Lens Seeker as an invite candidate, no accept control for him

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t11 | 11 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Cull the Reedbank Serpent** — active (Zug 7) → completed (Zug 13), READY
  - Aufgabe: Kill 1 reedbank serpent (a single young watersnake that has struck at wading ferrymen) at Reedwater ford, a reed-fringed crossing on the stream south of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 reedbank serpent (a single young watersnake that has struck at wading ferrymen) killed at Reedwater ford, a reed-fringed crossing on the stream south of Glassmere.
- **The Stargazer's Dropped Lens** — active (Zug 17), READY
  - Aufgabe: An academy apprentice dropped a small brass-bound magnifying lens while hurrying along the stream path after last night's storm. She believes she lost it near the stepping stones by the willow holt north of town. Bring it back to the Guild 
  - Endzustand: The apprentice's brass-bound lens has been recovered from the stepping stones by the willow holt and returned to the Guild hall.

## Auffälligkeiten

- Zug 34 (Runner/UI): no reply after the message
- Zug 5, Nachricht 9 (planner_repaired): the planner's first answer needed a repair
- Zug 22, Nachricht 43 (planner_repaired): the planner's first answer needed a repair
- Zug 29, Nachricht 57 (planner_repaired): the planner's first answer needed a repair
- Zug 30, Nachricht 59 (planner_repaired): the planner's first answer needed a repair
- Zug 31, Nachricht 61 (planner_failed): the planner failed: $.commands[0] (party): : unexpected property "party_words"
- Zug 31, Nachricht 61 (planner_repaired): the planner's first answer needed a repair
- Seitenfehler: Payment Required     at sendOpenAIRequest (http://127.0.0.1:8162/scripts/openai.js:3199:19)     at async sendGenerationRequest (http://127.0.0.1:8162/script.js:6118:16)
- Hinweis (error): API returned an errorPayment Required
- Spieler: 9× keine gültige JSON-Entscheidung (Züge 4, 6, 12, 16, 18, 20, 21, 32, 34)
- Spieler: 2× Nachricht zu lang (Erzählung statt Spielerzug), einmal nachgefragt (Züge 20, 25)
- Server: Chat completion request error:  Payment Required {"error":{"message":"budget guard refused the call (run P3-R-43002 share: 0.0595 + this call 0.0036 >= 0.0575 USD)","code":402}}
- Einrichtung: reload restored test chat "Avereth Live 20261211-061927Z-nu_free_r_v3" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 1 Chat-Completion-Aufruf(e) ohne Engine-Block und ohne Engine-Rolle (Nr. 65): hat SillyTavern den Engine-Block weggekürzt (Kontextgröße) oder lief eine fremde Generierung?

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: ambient 2, regard_evidence 4, attack_commitment 1, guild_payout 1, thread_change 2, world_rule 1, engine_owned_fact 1, quest_goal 1, party_decision 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 9/38 Erstantworten ungültig (23.7 %); 11 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 33 | 5 | 0.8 s | 1.5 s | 15074 | 12800 | 93 | 26 | stop 33 | 0 |
| board | 2 | 1 | 4.1 s | 5.3 s | 3910 | 2944 | 1032 | 104 | stop 2 | 0 |
| narrator | 25 | 0 | 2.8 s | 4.1 s | 13119 | 3328 | 429 | 61 | stop 24 | 0 |
| extract | 24 | 0 | 2.1 s | 3.4 s | 11577 | 8960 | 342 | 183 | stop 24 | 0 |
| other | 1 | 0 | 0.5 s | 0.5 s | 314 | 0 | 90 | 52 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 7:30 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 15.0 s) | 0:36 min |
| 34 Züge, Spiel (Senden bis HUD nach der Extraktion) | 4:57 min — Median 8.8 s, p90 12.6 s, max 24.1 s |
| 34 Züge, Spieler-Entscheidung | 0:33 min — Median 0.8 s, 9 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 0:33 min / 0:08 min / 1:16 min / 0:56 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 9.7 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 6:29 min, 80 Züge ≈ 12:57 min (ohne Einrichtung) |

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
