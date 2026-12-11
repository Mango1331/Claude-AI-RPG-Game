# Avereth Live-Test 20261211-020127Z-nu_free_r

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** rogue (rogue.razor_cut, rogue.evasive_step) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nu_free_r („Nutzertest freie Kampagne Rogue (Nutzerprofil)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Rogue: quiet and quick, careful with his coin, likes to slip past trouble when he can.
- **Züge:** 82 · **Dauer:** 18:36 min · **LLM-Aufrufe der Engine/des Erzählers:** 216
- **Beobachtete Abdeckung:** 12 unterschiedliche gebuchte Reiseziele · 4 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 5
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 65d264600eac (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8172, Start 14.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/N2-R-42002/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/N2-R-42002/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261211-020127Z-nu_free_r“, Seed 42002 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 82 | 164 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | rogue | Engine (Menü/Rückfrage) | creation_complete | pick rogue class | public roadside verge outside Glassmere | 80/60 | 3.3 s |
| 2 | razor cut and evasive step | Engine (Menü/Rückfrage) | open_run_duration | pick my two starter skills | public roadside verge outside Glassmere | 80/60 | 3.2 s |
| 3 | *i set off towards the adventurers guild in Glassmere* | Erzähler | open_run_duration | go to the guild | Adventurers' Guild hall, Glassmere | 80/60 | 14.1 s |
| 4 | *i walk up to the counter and say* morning. im Alaric, im here to register | Erzähler | open_run_duration | register at the guild | Adventurers' Guild hall, Glassmere | 80/60 | 6.8 s |
| 5 | *i pay the 20 gold and finish the registration* | Erzähler | open_run_duration | register at the guild | Adventurers' Guild hall, Glassmere | 80/60 | 9.4 s |
| 6 | *i sign the card and take the plate* thanks. ill have a look at the board | Erzähler | open_run_duration | sign and read the board | Adventurers' Guild hall, Glassmere | 80/60 | 7.1 s |
| 7 | *i press the accept control of the serpent job at trout weir* | Erzähler | open_run_duration | take the novice serpent job | Adventurers' Guild hall, Glassmere | 80/60 | 7.7 s |
| 8 | thanks *i take the slip and set off towards the stream below the orchards* | Erzähler | open_run_duration | head to trout weir | Trout Weir on the stream below Glassmere's orchards | 80/60 | 8.6 s |
| 9 | *i nod at the young fisher* thats me. where has the serpent been showing itself | Erzähler |  | ask the fisher about the serpent | Trout Weir on the stream below Glassmere's orchards | 80/60 | 9.6 s |
| 10 | *ich nicke* gut, beobachtet vom Ufer. ich werde mich zwischen die Weiden setzen und auf das Tier warten | Erzähler | open_run_duration | hunt the serpent from the willow bank | Trout Weir on the stream below Glassmere's orchards | 80/60 | 11.0 s |
| 11 | *i stay hidden among the roots and wait, dagger ready, till it reaches the mud* | Erzähler |  | ambush the serpent from cover | Trout Weir on the stream below Glassmere's orchards | 80/60 | 9.2 s |
| 12 | *i creep out of the roots toward its blind side, low and slow* | Engine (Menü/Rückfrage) | open_run_duration | sneak closer and strike | Trout Weir on the stream below Glassmere's orchards | 80/60 | 8.1 s |
| 13 | *i creep out of the roots toward its blind side, low and slow* | Erzähler | open_run_duration | close in on the serpent | Trout Weir on the stream below Glassmere's orchards | 80/60 | 6.9 s |
| 14 | *i edge the last body-length closer and go for the vein behind its skull with my dagger* | Erzähler | open_run_duration | sneak attack the serpent | Trout Weir on the stream below Glassmere's orchards | 75/60 | 9.6 s |
| 15 | yeah its dead *i call over to dane. i check the bite on my leg and then start making my way back to town to turn in the contract* | Erzähler | open_run_duration | tell dane and head back | Glassmere | 75/60 | 11.3 s |
| 16 | *i put the slip and the skin and fangs on the counter* heres the slip, serpent is dead. also got bitten a bit, do you know someone who can l… | Erzähler | open_run_duration | turn in the contract | Adventurers' Guild hall, Glassmere | 75/60 | 11.5 s |
| 17 | #assign str 2 vit 3 | System (Befehl) | open_run_duration | spend stat points | Adventurers' Guild hall, Glassmere | 75/60 | 3.3 s |
| 18 | thanks *i say and head out toward chandlers row, third door past the well, looking for the copper serpent bracket* | Erzähler | open_run_duration | go to the healer | Magister Ennet's healing room on Chandler's Row | 75/60 | 9.3 s |
| 19 | go on then, all of it *i say and lie down on the bench to give him the leg* | Erzähler | open_run_duration | get the leg treated | Magister Ennet's healing room on Chandler's Row | 75/60 | 7.6 s |
| 20 | *i pay the five gold on the bench and get up, testing the leg* thanks for the work. i head back to the guild hall to look at the board for a… | Erzähler | open_run_duration | pay healer and head back to the guild board | Adventurers' Guild hall, Glassmere | 75/60 | 9.7 s |
| 21 | *i take the orchard boars contract, eighty gold for three boars sounds fair* | Erzähler | open_run_duration | take the boar contract | Adventurers' Guild hall, Glassmere | 75/60 | 8.5 s |
| 22 | *i tuck the slip away and head out toward the orchard rows south of the city* | Erzähler | open_run_duration | go to the orchard | the orchard rows and hedge breaks of the Hask cider-press, south of Glassmere | 75/60 | 10.2 s |
| 23 | *i move upwind along the third row, quiet and slow, following the torn sign toward the hedge break* | Erzähler | open_run_duration | stalk the boars | the hedge break | 75/60 | 7.9 s |
| 24 | *i move quiet down the dip, wind at my shoulder, following the tracks toward the stream* | Erzähler | open_run_duration | stalk the boars toward the stream | the hedge break | 75/60 | 9.4 s |
| 25 | *i slip from the tussocks and move quiet on the lame one along the gravel* | Erzähler | open_run_duration | close on the lame boar for the ambush strike | the hedge break | 75/60 | 8.7 s |
| 26 | *i close the last steps on the lame one and strike at its throat* | Erzähler | open_run_duration | ambush the lame boar | the hedge break | 75/60 | 9.7 s |
| 27 | *i take the last quiet step and line up the strike* | Erzähler | open_run_duration | close to engaged on the lame boar | the hedge break | 75/60 | 8.0 s |
| 28 | *i strike now at the throat of the lame one* | Engine (Menü/Rückfrage) | open_run_duration | ambush strike on the lame boar | the hedge break | 75/60 | 5.0 s |
| 29 | *i strike the lame boar beside me, blade going for the throat* | Erzähler | open_run_duration | basic attack on the lame boar | the hedge break | 75/60 | 8.2 s |
| 30 | *i finish it before the big one makes up its mind* | Erzähler |  | finish the lame boar with razor cut | the hedge break | 66/60 | 10.1 s |
| 31 | *i finish the small one off before it decides anything* | Engine (Menü/Rückfrage) | open_run_duration | this is a trap, boar only 2 hp but big one coming; try to finish it while the big boar app… | the hedge break | 66/60 | 4.6 s |
| 32 |  | Erzähler | open_run_duration | finish the small boar with razor cut | the hedge break | 66/60 | 8.1 s |
| 33 | #assign DEX 2 AGI 3 | System (Befehl) | open_run_duration | spend stat points | the hedge break | 66/60 | 3.3 s |
| 34 | #assign AGI 3 PER 2 | System (Befehl) | open_run_duration | spend stat points | the hedge break | 66/60 | 3.3 s |
| 35 | *i keep low and sneak closer along the bank, downwind of it* | Engine (Menü/Rückfrage) | open_run_duration | sneak up on the big boar | the hedge break | 66/60 | 5.3 s |
| 36 | *i keep low and stay downwind as i close in* | Engine (Menü/Rückfrage) | open_run_duration | sneak closer to the big boar | the hedge break | 66/60 | 5.5 s |
| 37 |  | Erzähler | open_run_duration | close in on the big boar | the hedge break | 66/60 | 8.8 s |
| 38 |  | Erzähler | open_run_duration | backstab the big boar | the hedge break | 66/60 | 8.5 s |
| 39 |  | Erzähler | open_run_duration | backstab the big boar at last | the hedge break | 66/60 | 8.4 s |
| 40 | razor cut again while its still reeling | Erzähler | open_run_duration | razor cut again | the hedge break | 50/60 | 9.0 s |
| 41 | finish it | Erzähler | open_run_duration | razor cut to finish it | the hedge break | 50/60 | 10.7 s |
| 42 | *i catch my breath and look around the stream bend for more boar sign* | Erzähler | open_run_duration | search for the third boar | the hedge break | 50/60 | 9.4 s |
| 43 | *i follow the fresh trail up the slope, dagger ready* | Erzähler | open_run_duration | track the third boar | the hedge break | 50/60 | 12.3 s |
| 44 | *i use the wind and the tussocks and circle for its blind side, then backstab it* | Engine (Menü/Rückfrage) | open_run_duration | sneak attack the third boar | the hedge break | 50/60 | 6.4 s |
| 45 | i circle in quietly all the way and strike now | Erzähler | open_run_duration | answer the clarify, strike the boar from stealth | the hedge break | 50/60 | 8.8 s |
| 46 | *i close the last few paces quietly and strike at its blind side* | Erzähler | open_run_duration | close in and backstab | the hedge break | 50/60 | 8.6 s |
| 47 | one more quiet step and i strike *i say to myself* | Engine (Menü/Rückfrage) |  | start the fight and backstab the boar | the hedge break | 50/60 | 6.8 s |
| 48 | razor cut *i say quietly and take the last step to strike* | Erzähler | open_run_duration | backstab the boar with razor cut | the hedge break | 43/60 | 8.1 s |
| 49 | finish it *i say and cut again at the opened side* | Erzähler | open_run_duration | razor cut again to kill the boar | the hedge break | 43/60 | 9.9 s |
| 50 | done here *i say and head up through the gap toward town* | Erzähler | open_run_duration | leave for town and turn in the contract | Glassmere | 43/60 | 8.7 s |
| 51 | *i head to the guild hall and turn in the boar contract* | Erzähler | open_run_duration | turn in the contract | Adventurers' Guild hall, Glassmere | 43/60 | 8.8 s |
| 52 | #assign dex 4 vit 4 per 2 | System (Befehl) | open_run_duration | spend stat points | Adventurers' Guild hall, Glassmere | 43/60 | 3.5 s |
| 53 | #assign AGI 4 VIT 4 PER 2 | System (Befehl) | open_run_duration | spend stat points | Adventurers' Guild hall, Glassmere | 43/60 | 3.4 s |
| 54 | *i look at the board for something new* | Erzähler | open_run_duration | look for next quest | Adventurers' Guild hall, Glassmere | 43/60 | 9.0 s |
| 55 | *i press the accept control on the satchel notice* | Erzähler | open_run_duration | take the satchel quest | Adventurers' Guild hall, Glassmere | 43/60 | 11.1 s |
| 56 | *ill take the ford in daylight. i head out and find an inn nearby, taking a room for the night* | Erzähler | open_run_duration | rest at inn before the job | the Ferryman's Arms | 43/60 | 12.0 s |
| 57 | just the bed, and breakfast *i say and pay the 9 gold* | Erzähler | open_run_duration | take a room and rest | the Ferryman's Arms | 43/60 | 13.3 s |
| 58 | *i take the key and head up to the middle room to sleep* | Erzähler | open_run_duration | rest until morning | the Ferryman's Arms | 43/60 | 9.5 s |
| 59 | until morning *i say and settle in for the night* | Erzähler | open_run_duration | sleep until morning | the Ferryman's Arms | 135/60 | 9.5 s |
| 60 | *i grab the scrap of cloth and take a quick look at the bootprints on my way down* curious who left before dawn *i mutter and head to breakf… | Erzähler | open_run_duration | grab cloth and check the prints | the river stage (ferry landing) | 135/60 | 11.9 s |
| 61 | the both then *i say and sit by the hearth. i eat and glance over at harl* quiet morning huh. anyone leave early? | Erzähler | open_run_duration | eat breakfast, probe Harl about the early leaver | the river stage (ferry landing) | 135/60 | 12.4 s |
| 62 | *i put the spoon down and shrug* just a fella passing through. im no toll man. but that green oiled cloth on the fence might be his. and it … | Erzähler | open_run_duration | answer Harl honestly, mention the cloth | the river stage (ferry landing) | 135/60 | 10.7 s |
| 63 | *i finish my sausage and stand* ill have a word with your cousin on my way out *i say and head for the lower stage* | Erzähler | open_run_duration | go tell Ferrand his skiff went downriver toward willow ford | the lower stage | 135/60 | 11.1 s |
| 64 | *i nod at the empty skid* your boat went downriver toward willow ford. big fella in rivermans oilskin, cut the chain before first light. yar… | Erzähler | open_run_duration | tell ferrand what the yard saw | the lower stage | 135/60 | 11.6 s |
| 65 | *i shrug* i got a job at the ford myself. and youve got a boat | Erzähler |  | suggest ferrand take me downriver | the lower stage | 135/60 | 10.4 s |
| 66 | alaric. and ill pull an oar when you say pull *i take the bow and get in* | Erzähler | open_run_duration | give name, board the boat | Willow Ford | 135/60 | 13.6 s |
| 67 | *i step up onto the landing and scan the ford for anyone watching the boats* | Erzähler | open_run_duration | arrive at the ford, look around | Willow Ford | 135/60 | 9.8 s |
| 68 | *i glance at ferrand then crouch and take the satchel* | Erzähler | open_run_duration | take the ledger satchel | Willow Ford | 135/60 | 9.0 s |
| 69 | *i nod and tuck the satchel under my arm* right. not here *i say and start up toward the toll post, looking for a quiet corner away from the… | Erzähler | open_run_duration | look for somewhere quiet to open the satchel | Willow Ford | 135/60 | 8.5 s |
| 70 | *i slip behind the woodpile and unbuckle the stiff strap, opening the satchel* | Erzähler | open_run_duration | open the satchel out of sight | Willow Ford | 135/60 | 11.7 s |
| 71 | *i skim the rest of the letter, careful not to tear the swollen pages, then fold it back and tuck it away with the receipt* | Erzähler | open_run_duration | read what i can of the letter and papers quietly | Willow Ford | 135/60 | 12.7 s |
| 72 | *i tuck the satchel under my arm and go looking for ferrand by the ferry steps* | Erzähler | open_run_duration | find ferrand, hand over the satchel story | Willow Ford | 135/60 | 9.4 s |
| 73 | *i shift the satchel a little so he can see the brass* aye, out of the water. ill tell you straight about your skiff once we talk somewhere … | Erzähler | open_run_duration | answer ferrand, offer the skiff story | Willow Ford | 135/60 | 9.9 s |
| 74 | *i point upriver* downriver side past the toll post, big oak by the boar trail. shes tied and whole | Erzähler | open_run_duration | tell ferrand where his skiff is | Willow Ford | 135/60 | 9.2 s |
| 75 | *i glance at the merchant who drifted close, then lower my voice* not here. big fellow had the bag, i pulled her and it out of the water dow… | Erzähler | open_run_duration | answer ferrand quietly away from ears | Willow Ford | 135/60 | 9.3 s |
| 76 | *i shake my head* hes not breathing, no. and i dont know whos missing the bag yet, no name on the papers *i say quietly* | Erzähler |  | answer ferrand honestly | Willow Ford | 135/60 | 13.2 s |
| 77 | *i hold up the satchel a bit* fine. we look at the pages together, downriver in your skiff. better than standing here while the wheel listen… | Erzähler | open_run_duration | go with ferrand and examine the ledger | the riverbank at the big oak downriver of Willow Ford | 135/60 | 14.3 s |
| 78 | *i settle the satchel between my boots and open it, wetting a thumb to lift the swollen pages* right, lets see what the water left *i say, h… | Erzähler | open_run_duration | examine the ledger pages with ferrand in the skiff | the riverbank at the big oak downriver of Willow Ford | 135/60 | 12.8 s |
| 79 | *i lash the satchel strap around my wrist and drop it in the skiff, then grab a post* hang on, coming *i shout, wading to the waterside to t… | Erzähler | open_run_duration | help pull the brother off the bar | the riverbank at the big oak downriver of Willow Ford | 135/60 | 11.9 s |
| 80 | ill come out and cut, you pull. keep him on the bar | Erzähler | open_run_duration | go cut the wrap with the rope-hauler | Gram out on the bar | 135/60 | 19.7 s |
| 81 | *i haul gram toward the shallows* up you get, riders coming | Erzähler | open_run_duration | get gram out of the water | Gram out on the bar | 135/60 | 13.9 s |
| 82 | *i keep my wrist still and back a half step toward the willows* its guild contract, stamped and bound for delivery. you want it, take it up … | Erzähler | open_run_duration | refuse to hand over the satchel, stall | Gram out on the bar | 135/60 | 17.5 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zum Start (notiert vor Zug 1): creation step 1 is the class choice, hud has no class control
- zu Zug 24 (notiert vor Zug 25): combat-start label is german, fine
- zu Zug 30 (notiert vor Zug 31): the engine earlier refused text vs hud mismatch
- zu Zug 31 (notiert vor Zug 32): system rejected last input because text said attack while hud had flee selected; sending attack with no words now
- zu Zug 33 (notiert vor Zug 34): assign needs uppercase full names; DEX unknown
- zu Zug 36 (notiert vor Zug 37): engine rejected twice because text and hud selection conflicted, so now selection only
- zu Zug 44 (notiert vor Zug 45): the clarify lists two options but no hud keys are shown for them
- zu Zug 53 (notiert vor Zug 54): HP not refilled after assigning, only 43/135, should rest before next job
- zu Zug 56 (notiert vor Zug 57): purchase failed last turn because no price was agreed; innkeeper now named 8 gold for a bed, 1 for breakfast
- zu Zug 60 (notiert vor Zug 61): engine asked how long to sleep and took the rest of my message as room command; it only applied the sleep after my follow-up.
- zu Zug 67 (notiert vor Zug 68): the satchel is the ledger quest item, complete on pickup apparently
- zu Zug 68 (notiert vor Zug 69): quest turn-in is ready but i havent found where to turn it in yet
- zu Zug 70 (notiert vor Zug 71): ledger quest says ready for turn-in but no turn-in control is listed yet
- zu Zug 71 (notiert vor Zug 72): the last narrator reply was garbled nonsense letters, but i got what i needed already
- zu Zug 75 (notiert vor Zug 76): journal says the satchel quest is already done, waiting to turn in
- zu Zug 76 (notiert vor Zug 77): ledger quest shows as done but no turn-in control is listed in the hud
- zu Zug 78 (notiert vor Zug 79): ledger quest is done and still turn-in-less in the hud, the merchant may have heard where the skiff is.
- zu Zug 80 (notiert vor Zug 81): the ledger satchel quest shows as settled for 32 gold but no turn-in control is listed in the hud
- zu Zug 81 (notiert vor Zug 82): the narrator earlier wrongly decided the satchel lashed to my wrist, engine flagged it as overreach and did not apply it; also i never actually lashed it myself in play

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t13 | 14 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t26 | 29 | 1 | – | nein | 1 | gewonnen, 125 XP |
| enc.t31 | 39 | 1 | – | nein | 1 | gewonnen, 230 XP |
| enc.t38 | 48 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **One Serpent at Trout Weir** — active (Zug 7) → completed (Zug 16), READY
  - Aufgabe: Kill 1 marsh serpent at Trout Weir on the stream below Glassmere's orchards. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 marsh serpent killed at Trout Weir on the stream below Glassmere's orchards.
- **Cull the Orchard Boars** — active (Zug 21) → completed (Zug 51), READY
  - Aufgabe: Kill 3 tusker boars at the orchard rows and hedge breaks of the Hask cider-press, south of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 tusker boars killed at the orchard rows and hedge breaks of the Hask cider-press, south of Glassmere.
- **The Ledger Satchel at Willow Ford** — active (Zug 55)
  - Aufgabe: The clerk left his brass-bound ledger satchel on the toll-stone at Willow Ford when a sudden storm scattered the pack train, and the road workers dare not linger there at dusk. Recover the satchel from the ford crossing and bring it back to
  - Endzustand: The clerk's ledger satchel is returned to the Guild and thence to its owner.

## Auffälligkeiten

- Zug 44, Nachricht 87 (planner_repaired): the planner's first answer needed a repair
- Zug 47, Nachricht 93 (planner_repaired): the planner's first answer needed a repair
- Zug 57, Nachricht 113 (planner_repaired): the planner's first answer needed a repair
- Zug 80, Nachricht 159 (planner_repaired): the planner's first answer needed a repair
- Zug 82, Nachricht 163 (planner_repaired): the planner's first answer needed a repair
- Spieler: 22× keine gültige JSON-Entscheidung (Züge 1, 6, 8, 10, 12, 18, 21, 22, 24, 33, 42, 46, 50, 51, 53, 58, 63, 70, 72, 75, 78, 80)
- Spieler: 4× Nachricht zu lang (Erzählung statt Spielerzug), einmal nachgefragt (Züge 64, 65, 74, 81)
- Einrichtung: reload restored test chat "Avereth Live 20261211-020127Z-nu_free_r" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 1 Chat-Completion-Aufruf(e) ohne Engine-Block und ohne Engine-Rolle (Nr. 163): hat SillyTavern den Engine-Block weggekürzt (Kontextgröße) oder lief eine fremde Generierung?
- 1 Aufruf(e) mit finish_reason "length" (Nr. 179 narrator)

System-Panels: CLARIFY 2, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: collective_person 1, ambient 2, schema 4, guild_payout 2, anchor_first_contact 2, world_rule 3, quest_count 1, thread_change 3, time_authority 1, anchor_value 1, regard_evidence 6, pc_inventory 4, object 1, thread_source 1, regard_mood 1, plan_place 1, party_decision 1, regard_holder 1, guild_branch 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 1 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 1 mit Erzähltext, 0 leer, 0 ohne Antwort; 1 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 22/94 Erstantworten ungültig (23.4 %); 26 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 76 | 5 | 0.9 s | 1.6 s | 14876 | 12800 | 98 | 30 | stop 76 | 0 |
| board | 2 | 1 | 3.6 s | 4.2 s | 4147 | 2944 | 1585 | 236 | stop 2 | 0 |
| narrator | 69 | 0 | 2.6 s | 3.3 s | 13032 | 9216 | 441 | 41 | stop 68, length 1 | 1 |
| extract | 68 | 0 | 1.6 s | 3.6 s | 11468 | 8960 | 287 | 165 | stop 68 | 0 |
| other | 1 | 0 | 0.4 s | 0.4 s | 290 | 0 | 39 | 5 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 18:36 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 14.5 s) | 0:35 min |
| 82 Züge, Spiel (Senden bis HUD nach der Extraktion) | 12:42 min — Median 9.3 s, p90 12.8 s, max 19.7 s |
| 82 Züge, Spieler-Entscheidung | 1:25 min — Median 0.9 s, 22 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:24 min / 0:07 min / 3:34 min / 2:27 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 10.3 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 6:53 min, 80 Züge ≈ 13:46 min (ohne Einrichtung) |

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
