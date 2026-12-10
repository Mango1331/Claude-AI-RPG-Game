# Avereth Live-Test 20261210-202508Z-nt_p2_rogue_hud

## Kurzfassung

- **Ergebnis:** abgebrochen: Fehler im Runner — player failure: provider rejected the request (HTTP 402: budget guard refused the call (turn boundary: 0.0315 USD left for run M3-R-32061-T1 (experiment or share), below the turn reserve 0.03: no new turn)). No retry sent.
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** rogue (rogue.razor_cut, rogue.evasive_step) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_rogue_hud („Naturtest Phase 2: free campaign (Rogue) (Mechanik-Naturtest, HUD)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Rogue: a careful, practical adventurer who scouts first, haggles and watches every coin.
- **Züge:** 80 · **Dauer:** 35:05 min · **LLM-Aufrufe der Engine/des Erzählers:** 238
- **Beobachtete Abdeckung:** 17 unterschiedliche gebuchte Reiseziele · 1 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 4
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 9cd94075bd57 (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8162, Start 11.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/M3-R-32061-T1/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/M3-R-32061-T1/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 21 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-202508Z-nt_p2_rogue_hud“, Seed 32061 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select Rogue base class in the creation menu | public roadside verge outside Alderwatch | 80/60 | 3.2 s |
| 2 | I pick Razor Cut and Evasive Step as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation | public roadside verge outside Alderwatch | 80/60 | 3.2 s |
| 3 | I walk into Alderwatch and head for the Adventurers' Guild to register. | Erzähler | open_run_duration | Enter town and register at the Guild | Adventurers' Guild hall, Alderwatch | 80/60 | 42.6 s |
| 4 | I pay the twenty gold and sign the ledger to register as a Novice. | Erzähler | open_run_duration | Register at the Adventurers' Guild | Adventurers' Guild hall, Alderwatch | 80/60 | 17.2 s |
| 5 | I step over to the contract board and read what's posted. | Erzähler | open_run_duration | Check the contract board for a novice-suitable contract | Adventurers' Guild hall, Alderwatch | 80/60 | 41.1 s |
| 6 | I take the tally-book errand for the widow Maren — then, to the carter: "Tell me more about that old chapel road. Which way do they go out, … | Erzähler | open_run_duration | Accept a Level-1 finder's quest and hear the carter out | Adventurers' Guild hall, Alderwatch | 80/60 | 17.7 s |
| 7 | "I'll ride out and ask at the burners' camps once I finish this tally-book errand — it's the same road. What are you offering for the look, … | Erzähler | open_run_duration | Negotiate a side fee with the carter and learn where to report back | Adventurers' Guild hall, Alderwatch | 80/60 | 34.8 s |
| 8 | I set out through the Sheepgate west onto the old chapel road, keeping an eye out for burner camps along the way. | Erzähler | open_run_duration | Travel west toward the charcoal-burner's hut | old chapel road | 80/60 | 26.7 s |
| 9 | I step off the road into the empty clearing and look for whoever tends the smoking stack, calling out a hello. | Erzähler | open_run_duration | Investigate the empty burner clearing | Brama's charcoal-burner's clearing | 80/60 | 22.8 s |
| 10 | I step to Brama's hut and look inside for his tally-book, taking care not to disturb anything I find. | Erzähler | open_run_duration | Search Brama's hut for the tally-book | Brama's charcoal-burner's clearing | 80/60 | 22.6 s |
| 11 | "Eight men with axes, no mark on their wagon — that's what Brama wrote before he vanished." I take the tally-book and the folded scrap. "I'l… | Erzähler | open_run_duration | Take the tally-book and scrap, warn the burner woman, head back to the Guild | Adventurers' Guild hall, Alderwatch | 80/60 | 21.6 s |
| 12 | I set the tally-book and the folded scrap on the clerk's desk. "The burner's book, as asked — and Brama's last note with it: eight men with … | Erzähler | open_run_duration | Turn in the tally-book quest and tell Watt the news | Adventurers' Guild hall, Alderwatch | 80/60 | 36.1 s |
| 13 | I wait at the desk while the clerk books the tally-book properly, and say to Watt: "Your brother's crew went west the old chapel road — I'll… | Erzähler | open_run_duration | See the quest booked and follow up with Watt | Adventurers' Guild hall, Alderwatch | 80/60 | 32.4 s |
| 14 | While the clerk finishes booking the tally, I go over to the Guild board and see what novice contracts are open. | Erzähler | open_run_duration | Check the Guild board while waiting for settlement | Adventurers' Guild hall, Alderwatch | 80/60 | 24.5 s |
| 15 | I turn to Ferro. "Sharp eyes for hire, that's me. What's the work, and what does it pay?" | Erzähler | open_run_duration | Hear Ferro's offer about the vinegar works job | Adventurers' Guild hall, Alderwatch | 80/60 | 34.5 s |
| 16 | "Ten for the afternoon, and I'll want a word for word when the numbers come up crooked — and my fee if the wagoner's Tam's crew and the word… | Erzähler | open_run_duration | Take Ferro's sorting job and head to the Millholme yard | the Millholme yard | 80/60 | 32.6 s |
| 17 | I head into the cooper's shed. "Old Henley? I'm Ferro's man — I'm to check the cooper's measures against the wagoner's books. Forty gallons … | Erzähler | open_run_duration | Start the sorting job with the cooper's measures | the Millholme yard | 80/60 | 15.8 s |
| 18 | I thank Henley and walk over to the lean man by the far wall. "Doss? Ferro's man — I'm to see the wagoner's books against the cooper's. Fort… | Erzähler | open_run_duration | Get the wagoner's side of the numbers from Doss | the Millholme yard | 80/60 | 13.0 s |
| 19 | I look over the book, then nod at the delivery note. "Show me the note itself, Doss — what did Ferro sign for at the works end, gallon by ga… | Erzähler | open_run_duration | Compare the wagoner's book against the delivery note and learn who drove the load | the Millholme yard | 80/60 | 16.8 s |
| 20 | I pick up the cask stave with the iron hoop — that'll be the cracked one from cask twenty-three — pocket a look at the two men on the ramp, … | Erzähler | open_run_duration | Take the evidence and report the yard-side finding to Ferro | the works of M. Ferro | 80/60 | 64.8 s |
| 21 | I keep the stave and head to the Guild hall to find Ferro. "Master Ferro? I'm the one Henley sent — your forty gallons never left the yard. … | Erzähler | open_run_duration | Report the vinegar discrepancy to Ferro in person at the Guild hall | Adventurers' Guild hall, Alderwatch | 80/60 | 48.2 s |
| 22 | "Done, Master Ferro. I'll find Tam at the Cart and Flag this evening, stand him a drink, and bring you back his word for word — the ten will… | Erzähler | open_run_duration | Accept Ferro's tavern request and settle the stave | Adventurers' Guild hall, Alderwatch | 80/60 | 34.6 s |
| 23 | The evening's spoken for, but the afternoon's free — I take a look at the Guild board while I'm here. | Erzähler | open_run_duration | Check the board for a novice contract | Adventurers' Guild hall, Alderwatch | 80/60 | 18.9 s |
| 24 | I turn to the desk. "I'll take the adder contract at the mill dyke — stamp it, please." | Erzähler | open_run_duration | Accept the level-1 adder contract | Adventurers' Guild hall, Alderwatch | 80/60 | 13.6 s |
| 25 | "Nothing else, thanks." I head out toward the millrace upstream of the tannery bridges to find the miller and ask where the adder has been s… | Erzähler | open_run_duration | Travel to the mill dyke and scout the adder ground | the mill on the millrace | 80/60 | 22.3 s |
| 26 | I follow the miller's advice — near bank, firm gravel, past the sluice gate to the head of the dyke — and keep my eyes on the reeds and the … | Erzähler | open_run_duration | Travel by the safe route and scout the adder's ground | the mill on the millrace | 80/60 | 18.6 s |
| 27 | I wait at the head of the dyke, keeping still and low, and watch the flat stone and the waterline for another quarter hour before deciding t… | Erzähler | open_run_duration | Stake out the adder's ground | the mill on the millrace | 80/60 | 14.4 s |
| 28 | I meet its strike with my stave — swing hard at the adder's head as it closes on me. | Erzähler | open_run_duration | Fight the banded adder for the contract | the mill on the millrace | 80/60 | 18.9 s |
| 29 | I wade one steady step closer to bring it into reach, then swing my stave at its head. | Erzähler | open_run_duration | Engage the adder in melee | the mill on the millrace | 80/60 | 21.6 s |
| 30 | I wade back out of the reeds to the miller and tell him the adder is dead, then head to the Adventurers' Guild hall in Valedorn Crown to rep… | Erzähler | open_run_duration | Report the adder kill and turn in the contract at the Guild | Adventurers' Guild hall, Alderwatch | 80/60 | 37.0 s |
| 31 | #assign WIL 2 INT 2 VIT 1 | System (Befehl) | open_run_duration | Spend free stat points | Adventurers' Guild hall, Alderwatch | 80/60 | 3.3 s |
| 32 | "Clean work — I scouted the ground first," I tell the clerk, then accept the Wolves on the Fell Road contract from the board. | Erzähler | open_run_duration | Take a new novice hunt contract from the Guild board | Adventurers' Guild hall, Alderwatch | 80/60 | 19.3 s |
| 33 | I ask the clerk whether the Guild board has any record of the timber crew that went out the old chapel road, or whether Watt has been by tod… | Erzähler | open_run_duration | Follow the Watt lead for paid work | Adventurers' Guild hall, Alderwatch | 80/60 | 14.7 s |
| 34 | I head for Millholme Lane to find the carter's yard and look for Watt about the ten-gold job for his brother's timber crew. | Erzähler | open_run_duration | Find Watt at the Millholme Lane yard | the Millholme yard | 80/61 | 28.7 s |
| 35 | I find the thin yard man Doss and ask to see the wagoner's books — both columns — telling him Ferro sent me. | Erzähler |  | Examine Doss's books for the vinegar discrepancy and Tam's haul | the Millholme yard | 80/61 | 36.4 s |
| 36 | I have what I need from the books — a forty-gallon cask short on yesterday's haul, mid-morning. I thank Doss, tell him I'm after the missing… | Erzähler | open_run_duration | Follow the lead to Brama the charcoal burner | Brama's charcoal-burner's clearing | 80/62 | 26.5 s |
| 37 | I check the hut for the charcoal tally-book the Guild wants recovered, and look for any sign of Brama or the missing crew inside. | Erzähler | open_run_duration | Search Brama's hut for the tally-book | Brama's charcoal-burner's clearing | 80/62 | 34.0 s |
| 38 | I pick up the fresh-snapped coal and take the beaten path through the fern toward the old chapel road fork, following the way Brama went and… | Erzähler | open_run_duration | Follow Brama's trail toward the chapel road fork, tracking the missing crew | the old chapel road fork | 80/66 | 15.4 s |
| 39 | I pick up the fresh pine splinter and follow the heavy wagon ruts west up the old chapel road toward the mounds, scouting the verges as I go… | Erzähler | open_run_duration | Trail the wagon toward the chapel mounds | the timber crew's abandoned clearing at the mounds | 80/68 | 19.3 s |
| 40 | I take the marking axe, then study the opened entrance and drag marks up the mound carefully for any warnings or danger signs before I set f… | Erzähler | open_run_duration | Scout the barrow entrance before entering | the timber crew's abandoned clearing at the mounds | 80/68 | 15.2 s |
| 41 | I mark the entrance with the marking axe and turn back down the old chapel road toward Alderwatch — whatever's down that passage has taken e… | Erzähler | open_run_duration | Withdraw from the barrow at dusk and return to town to report the crew's fate | the timber crew's abandoned clearing at the mounds | 80/68 | 12.4 s |
| 42 | "Alaric, adventurer — I'm back from the old chapel road. I'll give my name at the wardens' lodge." | Erzähler | open_run_duration | Pass the gate at dusk and report the crew's fate | the timber crew's abandoned clearing at the mounds | 80/68 | 16.0 s |
| 43 | I turn back down the old chapel road east toward the west gate of Alderwatch — the light in the north wood holds no interest against night c… | Erzähler | open_run_duration | Return east to Alderwatch before full dark | Alderwatch countryside | 80/72 | 14.4 s |
| 44 | "Short version: I followed the timber crew's road out to the old barrow by the mounds. Wagon went in loaded, came back empty. Something's li… | Erzähler | open_run_duration | Report at the wardens' lodge and enter the gate | Alderwatch countryside | 80/72 | 17.6 s |
| 45 | I give the clerk my name at the shutter — "Alaric, adventurer" — and tell the elder warden the short version: wagon out loaded, back empty; … | Erzähler | open_run_duration | Report the barrow findings and get the warden's name and lodge directions | Alderwatch countryside | 80/72 | 16.6 s |
| 46 | I head up the street toward the third bridge and look for the Cart and Flag tavern — Tam the carter drinks there evenings, and I'd rather br… | Erzähler | open_run_duration | Resume the paused Tam errand at the Cart and Flag | the Cart and Flag past the third bridge | 80/76 | 12.2 s |
| 47 | I take the free stool at the end of Tam's settle and nod to the serving woman for two cups. "Tam? I have word of Ferro's crew — I was on the… | Erzähler | open_run_duration | Deliver word to Tam at the Cart and Flag | the Cart and Flag past the third bridge | 80/76 | 15.1 s |
| 48 | "Alaric — Guild adventurer. I hired onto the wagon's contract, no kin on that road, but I counted the marks myself, in stone. And the ale's … | Erzähler | open_run_duration | Accept the named ale price and answer Tam honestly | the Cart and Flag past the third bridge | 80/76 | 20.9 s |
| 49 | Let me check the trade tab for the ale offer. | Erzähler | open_run_duration | Find the pay key for the serving woman's four-gold offer | the Cart and Flag past the third bridge | 80/76 | 16.3 s |
| 50 | I'll check the trade tab before paying for the ale. | Erzähler | open_run_duration | Find the serving woman's named ale offer and its pay key | the Cart and Flag past the third bridge | 80/76 | 15.1 s |
| 51 | "Same wood, both — pale light at the fork, marks in the chapel stone. No bodies, no blood, no sign of a fight. And a road that empties a wag… | Erzähler | open_run_duration | Answer Tam's question honestly and get a real ale price | the Cart and Flag past the third bridge | 80/76 | 14.0 s |
| 52 | Twelve gold for two cups is a levy price, not an ale price — I'll keep my gold and take the water. But I'll take the names: where do I find … | Erzähler | open_run_duration | Refuse the steep ale price, drink the free water, and pin down tomorrow's leads | the Cart and Flag past the third bridge | 80/76 | 16.8 s |
| 53 | "I'll take the bed if you've one going — and one more thing, Tam: what's the story on that hollow barrow past Brama's clearing?" | Erzähler | open_run_duration | Get lodging for the night and hear the barrow story | the Cart and Flag past the third bridge | 80/76 | 17.8 s |
| 54 | Yes to the bed — six gold, show me up when I'm done here. And Tam, before I go: what would you ask of me, and what would it cost me? | Erzähler | open_run_duration | Accept the six-gold bed and hear Tam's offer and its price | the Cart and Flag past the third bridge | 80/76 | 15.1 s |
| 55 | Both, Tam — I'll send word from the yard or bring it myself, and yes, walk with me to the clearing come morning. Meet me at the west gate at… | Erzähler | open_run_duration | Accept Tam's two requests and set a morning meeting | the Cart and Flag past the third bridge | 80/76 | 14.8 s |
| 56 | I check the water jug at the bottom of the stairs, then go up to my room and sleep until morning. | Erzähler | open_run_duration | Rest for the night before the west gate meeting | my room above the yard | 90/84 | 15.5 s |
| 57 | I grab a quick bread-and-bacon breakfast from the serving woman, then hurry to the west gate where Tam is waiting. | Erzähler | open_run_duration | Eat quickly and meet Tam at the west gate | wardens' lodge at the west gate of Alderwatch | 90/84 | 25.6 s |
| 58 | I walk with Tam up the old chapel road toward Brama's clearing, eating as I go. "Ask away, Tam — and start with what your brother's crew was… | Erzähler | open_run_duration | Head to Brama's clearing with Tam and hear his questions | Brama's charcoal-burner's clearing | 90/84 | 20.0 s |
| 59 | I approach the hut carefully and look inside for Brama's tally-book, checking whether anyone's home before stepping in. | Erzähler | open_run_duration | Search the burner's hut for the tally-book | Brama's charcoal-burner's clearing | 90/84 | 16.2 s |
| 60 | I take the tally-book from the bench and pocket it, then step out and answer Hobb plainly: "Brama's not here, and it doesn't sit right with … | Erzähler | open_run_duration | Take the tally-book and warn Hobb | Brama's charcoal-burner's clearing | 90/84 | 21.1 s |
| 61 | I ask Hobb, "Which way was that empty pitch-wagon heading, and did you mark the stranger's face?" Then to Tam: "I've got Brama's tally-book … | Erzähler | open_run_duration | Question Hobb and head back to the Guild with the tally-book | Brama's charcoal-burner's clearing | 90/84 | 15.8 s |
| 62 | I follow Tam back down the chapel road and through the west gate to the Guild hall with the tally-book, then ask the tally clerks to read th… | Erzähler | open_run_duration | Deliver the tally-book to the Guild clerks | Adventurers' Guild hall, Alderwatch | 90/84 | 23.4 s |
| 63 | I set the tally-book on the counter. "It's Brama the burner's book — we found his hut empty on the old chapel road, hearth cold with a fresh… | Erzähler | open_run_duration | Report the hut's state and hand over the tally-book at the Guild desk | Adventurers' Guild hall, Alderwatch | 90/84 | 20.2 s |
| 64 | I tell the clerk, "The hut itself was empty but undisturbed — that cold hearth and the coal-mark under the floorstone were the only things a… | Erzähler | open_run_duration | Confirm the hut report is logged and learn which chapel the mark points to | Adventurers' Guild hall, Alderwatch | 90/84 | 29.4 s |
| 65 | I slide the tally-book back across the counter to the clerk. "Then let's finish Widow Maren's errand proper — the book's recovered and back … | Erzähler | open_run_duration | Turn in the Burner's Tally-Book contract at the Guild desk | Adventurers' Guild hall, Alderwatch | 90/84 | 24.1 s |
| 66 | I keep the book and tell Watt, "Come on then, let's not keep her wondering." We walk together to Cooper's Row, past the sheep gate, to the h… | Erzähler | open_run_duration | Deliver the tally-book and word to Widow Maren on Cooper's Row | Widow Maren's house on Cooper's Row | 90/84 | 18.8 s |
| 67 | I say, "Twenty gold for the word, taken to the wardens at the ruined chapel and back — forty if I go down into the catacombs after Brama's t… | Erzähler | open_run_duration | Negotiate price with Widow Maren for carrying word and following the trail | Widow Maren's house on Cooper's Row | 90/84 | 15.7 s |
| 68 | I say, "The twenty now suits me, and the forty when I'm up out of the catacombs with word worth showing — that's sixty all told, and Watt's … | Erzähler | open_run_duration | Accept the split payment: twenty now, forty on completion | wardens' lodge at the west gate of Alderwatch | 90/84 | 19.4 s |
| 69 | I take the sergeant's offer and sit. "Tell me the report before I walk out that road." | Erzähler | open_run_duration | Accept Widow Maren's 20 gold and hear the warden sergeant's report | wardens' lodge at the west gate of Alderwatch | 90/84 | 19.2 s |
| 70 | #pay dec.pay.t67.r2 | System (Befehl) | open_run_duration | Take Widow Maren's twenty gold via the pending payment card | wardens' lodge at the west gate of Alderwatch | 90/84 | 3.7 s |
| 71 | I turn back to the wardens' door and ask that Widow Maren's twenty be counted to me again before I set off, since the coin never properly la… | Erzähler | open_run_duration | Re-obtain Widow Maren's twenty gold after the payment card lapsed | wardens' lodge at the west gate of Alderwatch | 90/84 | 11.2 s |
| 72 | "The last place they were seen, and the road after — I'll stop at Fernhollow and give the drover's wife a reason to talk." | Erzähler | open_run_duration | Choose the drover's wife lead, then walk the chapel road | Fernhollow farm | 90/84 | 16.1 s |
| 73 | "I'm the Guild, and the wagons are my errand. Tell me about that pitch wagon and timber wagon — who drove them, and what did they say they w… | Erzähler | open_run_duration | Talk with the drover's wife about the missing wagons | Fernhollow farm | 90/84 | 12.9 s |
| 74 | "About the wagons, and I'll take your word over the ruin's face. The hollow's the thing — show me where your tally last saw them turn off, a… | Erzähler | open_run_duration | Follow the hollow lead with Sella | Fernhollow farm | 90/84 | 13.2 s |
| 75 | I walk the quarter mile to the drover's squeeze and scout the fern ground around it — wagon ruts, tracks, anything of the timber wagon's pas… | Erzähler | open_run_duration | Scout the drover's squeeze and follow the timber wagon's trail | Fernhollow farm | 90/84 | 16.5 s |
| 76 | I push on downhill through the fern toward the sound of dripping water, looking for the wardens' well shaft and any sign of the timber wagon… | Erzähler | open_run_duration | Follow the hollow lead toward the well shaft | Fernhollow farm | 90/84 | 10.7 s |
| 77 | I give up on the blind search and climb back up the slope to the drover's squeeze, then make for the chapel road and the wardens' well — ask… | Erzähler |  | Get a concrete location for the well shaft instead of groping through fern | the drover's squeeze at the farm gate | 90/84 | 13.3 s |
| 78 | I take the second turning uphill, following the walled chapel road the half mile to the old chapel, and look for the garden fence with the w… | Erzähler | open_run_duration | Reach the wardens' chapel and the well for the Tam lead | the wardens' well back of the old chapel | 90/84 | 17.7 s |
| 79 | "Both, and one's the other. The Guild sent me about the missing wagons, and the missing men are part of it — Tam's the one I'm named for. I … | Erzähler | open_run_duration | Answer the warden plainly and press for kitchen word of the timber wagon and Tam | the wardens' well back of the old chapel | 90/84 | 16.3 s |
| 80 | "Then this is what I'd do with it: put me out your lower gate with your leave — walk me to it yourself if you must — and I'll come back thro… | Erzähler | open_run_duration | Get the warden to let me in via the lower gate, escorted if needed | the wardens' well back of the old chapel | 90/84 | 10.8 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 4 (notiert vor Zug 5): Registered as Novice, 30 gold left; a carter seeks his brother's missing timber crew on the old chapel road.
- zu Zug 13 (notiert vor Zug 14): Watt offers 10g (20g with word) to search for his brother's crew on the old chapel road — will follow up. Settlement for the tally-book comes only when the desk officer signs.
- zu Zug 15 (notiert vor Zug 16): The Millholme yard is also where Watt said he'd be — both leads point the same way.
- zu Zug 19 (notiert vor Zug 20): Doss's books and Ferro's signed note agree: the forty gallons never left the yard; Tam's crew drove, Jem held the reins. A cask stave with iron hoop lies on the ground as possible evidence.
- zu Zug 26 (notiert vor Zug 27): Search roll failed; no adder sign found yet.
- zu Zug 28 (notiert vor Zug 29): Combat refused last turn for range; using the HUD move-closer then basic attack.
- zu Zug 31 (notiert vor Zug 32): Stat points assigned (WIL 7, INT 7, VIT 6); adder payout +40g confirmed. Note: HUD status bar shows HP 80/90, MP 60/84, XP 75/200 while the last ENGINE RESULT showed 80/80 HP and XP 60/100 — the newest panel is authoritative, worth checking later.
- zu Zug 36 (notiert vor Zug 37): The clearing is empty but the stack is still tended; a quest panel now shows The Burner's Tally-Book recovery.
- zu Zug 38 (notiert vor Zug 39): Loaded ruts went out, empty wagon returned with one set of small boot prints; blood drag at the fork; something stayed west up the old road toward the mounds.
- zu Zug 40 (notiert vor Zug 41): Eight-count tally on the slab, centuries-old drag groove worn into the floor — something is taken repeatedly into the mound. No prints come out.
- zu Zug 42 (notiert vor Zug 43): HUD still shows the clearing at 18:43; last turn's departure did not take, and the north glow has now appeared twice.
- zu Zug 43 (notiert vor Zug 44): Turn 43's engine said NOT ARRIVED but turn 44's narration has Alaric reaching the west gate at 19:43 — treating the newest result as authoritative: he is now at the gate, before the lodge.
- zu Zug 44 (notiert vor Zug 45): Elder warden took over the report from the clerk; he plans to read the marks by daylight, wardens' business, not the clerk's books.
- zu Zug 47 (notiert vor Zug 48): The pay key must come from a listed offer; opening the trade tab to find its id.
- zu Zug 49 (notiert vor Zug 50): Narration showed the coins taken and ale drawn, but no System purchase was booked — treating payment as unconfirmed.
- zu Zug 51 (notiert vor Zug 52): The earlier 4-gold offer was never booked despite narrated coins; now a 12-gold counter stands unpurchased.
- zu Zug 56 (notiert vor Zug 57): Recovered overnight (HP/MP/STA full), 74 gold. It's already past first light — Tam said he'd be early, so I shouldn't dawdle.
- zu Zug 59 (notiert vor Zug 60): Tally-book confirmed on the ground; Hobb is suspicious but not hostile.
- zu Zug 61 (notiert vor Zug 62): Quest panel shows The Burner's Tally-Book already open with a REACH part to report the hut's state to the Guild.
- zu Zug 62 (notiert vor Zug 63): Previous attempt was refused as quest.turn_in — the report must be made to the clerk directly.
- zu Zug 63 (notiert vor Zug 64): The clerk accepted the tally-book; the REACH part may still show open.
- zu Zug 64 (notiert vor Zug 65): REACH part still shows open in the HUD; earlier turn-in was refused as way conditional — trying an explicit handover with the terms named.
- zu Zug 67 (notiert vor Zug 68): The turn-in of the tally-book is definitively refused — it's the wrong book and the contract was taken after the hut was found; the Guild will copy the book's contents if left a quarter hour.
- zu Zug 68 (notiert vor Zug 69): The twenty was counted out but only books via #pay dec.pay.t67.r2; wallet shown as 74 on the status bar until then.
- zu Zug 69 (notiert vor Zug 70): Payment card from turn 68 was still pending — the status bar shows 74 gold until #pay lands it.
- zu Zug 70 (notiert vor Zug 71): The payment card dec.pay.t67.r2 lapsed without paying — wallet still shows 74 gold.
- zu Zug 71 (notiert vor Zug 72): Maren's twenty never reached me and the wardens deny paying it — wallet stands at 74 gold; I'll have to settle with her in person later.
- zu Zug 76 (notiert vor Zug 77): Two PER searches failed; the hollow gives nothing to sight. Better lead: the wardens at the chapel, where Maren's errand also points.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t29 | 29 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Cull the Adder at the Mill Dyke** — active (Zug 24) → completed (Zug 30)
  - Aufgabe: Kill 1 a banded grass adder at the mill dyke and reed bank along the millrace, Alderwatch countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 a banded grass adder killed at the mill dyke and reed bank along the millrace, Alderwatch countryside.
- **Wolves on the Fell Road** — active (Zug 32)
  - Aufgabe: Kill 4 grey fell wolves at the sheep pastures and fell slopes off the Fell Road, Alderwatch countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 grey fell wolves killed at the sheep pastures and fell slopes off the Fell Road, Alderwatch countryside.
- **Boars in the Cider Orchards** — expired (Zug 62)
  - Aufgabe: Kill 2 tusker boars breaking into the orchard rows at the cider orchards and their scrub edge, Alderwatch countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 tusker boars breaking into the orchard rows killed at the cider orchards and their scrub edge, Alderwatch countryside.
- **Clear the Old Crown Catacombs, Level 1** — expired (Zug 62), Dungeon loc.old_crown_catacombs Ebene 1
  - Aufgabe: Clear level 1 of Old Crown Catacombs. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Old Crown Catacombs is clear.
- **The Burner's Tally-Book** — active (Zug 6)
  - Aufgabe: Widow Maren fled the storm-season without her charcoal tally-book, the record of cord-loads owed and paid by half the roadside buyers. She believes she left it at the charcoal-burner's hut out in the countryside and wants it found and broug
  - Endzustand: The tally-book is recovered from the charcoal-burner's hut and returned to the Guild hall for Widow Maren.

## Auffälligkeiten

- Zug 3, Nachricht 5 (board_failed): the board generator failed
- Zug 12, Nachricht 23 (planner_repaired): the planner's first answer needed a repair
- Zug 48, Nachricht 95 (planner_repaired): the planner's first answer needed a repair
- Zug 66, Nachricht 131 (planner_repaired): the planner's first answer needed a repair
- Spieler: 13× keine gültige JSON-Entscheidung (Züge 10, 13, 26, 30, 43, 45, 49, 52, 59, 61, 63, 70)
- Einrichtung: reload restored test chat "Avereth Live 20261210-202508Z-nt_p2_rogue_hud" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: schema 7, engine_owned_fact 2, quest_goal 12, quest_dependency 1, regard_evidence 7, guild_quest_detail 1, plan_evidence 3, anchor_first_contact 3, thread_change 14, thread_source 1, ambient 2, attack_commitment 1, regard_holder 1, world_rule 4, offer 3, regard_value 1, engine_booked 1, pc_inventory 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 2 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 2 mit Erzähltext, 0 leer, 0 ohne Antwort; 2 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 12/84 Erstantworten ungültig (14.3 %); 13 Zusatzanfragen; 1 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 79 | 3 | 1.4 s | 3.1 s | 15388 | 12800 | 124 | 54 | stop 79 | 0 |
| board | 5 | 2 | 7.0 s | 17.1 s | 3793 | 3072 | 1520 | 312 | stop 5 | 0 |
| narrator | 78 | 0 | 6.5 s | 12.5 s | 14096 | 6400 | 568 | 85 | stop 78 | 2 |
| extract | 76 | 0 | 5.5 s | 14.6 s | 12334 | 8960 | 750 | 425 | stop 76 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 35:05 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 11.5 s) | 0:30 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 27:27 min — Median 17.7 s, p90 34.8 s, max 64.8 s |
| 80 Züge, Spieler-Entscheidung | 3:30 min — Median 2.1 s, 14 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:26 min / 0:46 min / 10:18 min / 8:56 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 23.2 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 15:29 min, 80 Züge ≈ 30:58 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 20 | – | 64.8 s | 17.7 s |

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
