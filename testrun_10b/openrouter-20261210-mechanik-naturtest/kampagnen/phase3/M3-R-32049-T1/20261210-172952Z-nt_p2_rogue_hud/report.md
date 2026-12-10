# Avereth Live-Test 20261210-172952Z-nt_p2_rogue_hud

## Kurzfassung

- **Ergebnis:** abgebrochen: unerwarteter UI-Zustand — turn 39: 4 HUD looks in one turn without playing it
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** rogue (rogue.razor_cut, rogue.piercing_thrust) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_rogue_hud („Naturtest Phase 2: free campaign (Rogue) (Mechanik-Naturtest, HUD)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Rogue: a careful, practical adventurer who scouts first, haggles and watches every coin.
- **Züge:** 39 · **Dauer:** 20:24 min · **LLM-Aufrufe der Engine/des Erzählers:** 100
- **Beobachtete Abdeckung:** 7 unterschiedliche gebuchte Reiseziele · 0 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 7
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 407ccc8cd3b3 (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8163, Start 12.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/M3-R-32049-T1/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/M3-R-32049-T1/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-172952Z-nt_p2_rogue_hud“, Seed 32049 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my base class. | Engine (Menü/Rückfrage) | creation_complete | Pick Rogue class in the creation menu | public roadside verge outside Ashbridge | 80/60 | 2.9 s |
| 2 | I choose Razor Cut and Piercing Thrust as my two Rogue skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation | public roadside verge outside Ashbridge | 80/60 | 2.7 s |
| 3 | Creation is done, so I walk into Ashbridge and head to the Adventurers' Guild to register as a new adventurer. | Erzähler | open_run_duration | Enter town and register at the Guild | Adventurers' Guild hall, Ashbridge | 80/60 | 24.4 s |
| 4 | "Twenty gold works." I hand her the coin to complete the registration. | Erzähler | open_run_duration | Pay registration fee at the Guild | Adventurers' Guild hall, Ashbridge | 80/60 | 12.5 s |
| 5 | "No questions." I thank her and walk over to the board to read the Novice contracts on the bottom rows. | Erzähler | open_run_duration | Register done; browse Novice contracts on the Guild board | Adventurers' Guild hall, Ashbridge | 80/60 | 9.6 s |
| 6 | I take the serpent contract from the board — culling one serpent at the old quarry track east of Ashbridge. | Erzähler | open_run_duration | Accept a suitable Novice hunt contract | Adventurers' Guild hall, Ashbridge | 80/60 | 21.3 s |
| 7 | I follow the clerk's directions and knock at the steward's office to ask if he can countersign my registration now. | Erzähler | open_run_duration | Get steward's countersignature so I can accept the serpent contract | the steward's office | 80/60 | 13.4 s |
| 8 | "Thank you, steward." I return to the clerk's counter and ask her to stamp the serpent contract now that I'm on the rolls. | Erzähler | open_run_duration | Retry accepting the serpent contract after countersignature | the steward's office | 80/60 | 14.7 s |
| 9 | I have the fifty gold. "Then here's the fee — take my payment and enter my name in the master roll." |  | open_run_duration | Pay the 50-gold entry fee to get the steward's countersign | the steward's office | 80/60 | 6.5 s |
| 10 | I count out fifty gold and pay the steward the standard entry fee, asking him to enter my name in the master roll and countersign it. | Erzähler | open_run_duration | Pay the 50-gold entry fee (rephrased after planner failure) | the steward's office | 80/60 | 11.7 s |
| 11 | I count fifty gold coins into the steward's outstretched palm and wait for him to write my name in the master roll. | Erzähler | open_run_duration | Pay the 50-gold entry fee to get the master roll countersign | the steward's office | 80/60 | 11.6 s |
| 12 | "Thank you, steward." I return to the clerk's counter and ask her to stamp my serpent contract now that the countersign is done. | Erzähler | open_run_duration | Get the serpent contract accepted at the clerk's counter | the steward's office | 80/60 | 12.2 s |
| 13 | I step back to the steward's open door and ask him to send the day's roll over to the clerk's counter now, since the runner hasn't come by. | Erzähler | open_run_duration | Get the roll carried to the counter so the serpent contract can be stamped | the steward's office | 80/60 | 10.9 s |
| 14 | I take the slip from Hollis with my thanks and carry it back to the clerk's counter. "Hollis sent the day's roll early — on account of a man… | Erzähler | open_run_duration | Get the clerk to stamp the serpent contract against Hollis's slip | the steward's office | 80/60 | 83.5 s |
| 15 | #quest Culling the Serpent | System (Befehl) | open_run_duration | Verify the serpent contract is actually ACTIVE before travelling | the steward's office | 80/60 | 2.7 s |
| 16 | #quests | System (Befehl) | open_run_duration | Check the quest panel for the serpent contract's recorded name and status | the steward's office | 80/60 | 2.7 s |
| 17 | Since the roll still isn't on the clerk's ledger, I go to the board behind her and book the serpent contract properly: "Put me down for the … | Erzähler | open_run_duration | Get the serpent contract actually accepted as a quest | the steward's office | 80/60 | 15.3 s |
| 18 | I thank the clerk and head down the passage to the second door with the burned disc on the lintel, asking the token-man there to make me a c… | Erzähler | open_run_duration | Obtain the Guild token so the clerk can book me | the steward's office | 80/60 | 10.7 s |
| 19 | One gold for the token — I'll need to earn that first. I check what I'm carrying that might sell. | Erzähler | open_run_duration | Check inventory for sellables to raise 1 gold | the steward's office | 80/60 | 14.5 s |
| 20 | I tell him my name and take the deal. "Alaric. Cut the disc, and I'll bring you the gold before I take it anywhere — I owe you one gold." | Erzähler | open_run_duration | Have the copper token cut now, paying the gold later as agreed | the steward's office | 80/60 | 11.7 s |
| 21 | "Back by noon with your gold," I tell him, and head out to the market square to see what I can sell or earn — I check my inventory first. | Erzähler | open_run_duration | Find a way to earn 1 gold for the token | market square of Ashbridge | 80/60 | 90.8 s |
| 22 | I walk over to the two men unloading the grain cart and ask if they'll take another pair of hands for an hour or two — I need a coin or two … | Erzähler | open_run_duration | Earn coin honestly as a laborer | market square of Ashbridge | 80/60 | 15.0 s |
| 23 | I say yes and take the lifting end of a sack — "Empty by the bell, done." | Erzähler | open_run_duration | Accept the grain-cart work for half a gold | market square of Ashbridge | 80/60 | 19.3 s |
| 24 | I pocket the porter's gold with thanks — "Half back when I've got it to spare" — and head up to the token-maker's passage to pay him the gol… | Erzähler | open_run_duration | Pay the token-maker the 1 gold owed | Token-maker's passage behind the Guild hall | 80/60 | 34.7 s |
| 25 | I leave the passage — the token will wait on Garrick. Back in the square, I find the water-bearer and ask if she still needs a pair of hands… | Erzähler | open_run_duration | Earn the gold for the token since Oddric holds my share and Garrick is away | market square of Ashbridge | 80/60 | 12.0 s |
| 26 | "Yes, done. Show me how you want the yoke carried," and I start the afternoon water round with her. | Erzähler | open_run_duration | Take the water-bearer's offer: the full afternoon round for four gold, done by the evening… | market square of Ashbridge | 80/60 | 114.8 s |
| 27 | "Good luck with the kettles," I say, and get back under the yoke — "forty pails, let's see the last of them." | Erzähler | open_run_duration | Finish the water round for the four gold | market square of Ashbridge | 80/60 | 18.4 s |
| 28 | I take the four coins from Senna's palm — "Done to the last kettle, and fair owed. I'll look you up, Senna." | Erzähler | open_run_duration | Book Senna's wage payment | market square of Ashbridge | 80/60 | 13.0 s |
| 29 | #pay dec.pay.t25.r1 | System (Befehl) | open_run_duration | Book Senna's wage payment | market square of Ashbridge | 80/60 | 3.4 s |
| 30 |  | System (Befehl) | open_run_duration | Book Senna's wage payment via the HUD pay button | market square of Ashbridge | 80/60 | 3.3 s |
| 31 | I look around the market square for the big porter — I owe him half a gold back and I can spare it now. | Erzähler | open_run_duration | Settle the porter debt in person | market square of Ashbridge | 80/60 | 12.8 s |
| 32 | The porter's nowhere in the square — I'll try the well and ask for Senna about tomorrow's water-carrying work. | Erzähler | open_run_duration | Follow up on Senna's work offer | the neighborhood well behind the smithy row | 80/60 | 15.6 s |
| 33 | "Alaric. And yes — I'll take the yoke with you tomorrow at the fourth bell, four gold if we see the last pail together. But tell me, Senna —… | Erzähler | open_run_duration | Introduce myself and take Senna's yoke work for tomorrow | the neighborhood well behind the smithy row | 80/60 | 21.7 s |
| 34 | I head back into the market square as the evening comes on and look for a cheap supper and a dry room for the night at an inn or boarding-ho… | Erzähler | open_run_duration | Supper and lodging before tomorrow's yoke work | market square of Ashbridge | 80/60 | 18.0 s |
| 35 | I ask the boarding-house keeper: 'Stew and bread and the room for the night — what's the total, exactly?' | Erzähler | open_run_duration | Get a binding supper+room total from the keeper | market square of Ashbridge | 80/60 | 13.1 s |
| 36 | I shake my head. "Two gold the whole of it — I can't pay that tonight. Keep the supper; I'll come back when I've coin to spare." I step out … | Erzähler | open_run_duration | Decline the 2-gold total and look for cheaper supper/sleep options | the soup-house in Ashbridge | 80/60 | 88.2 s |
| 37 | "Yes — sink till the last pot's scrubbed, for the bowl, the bread and the kitchen corner." I roll up my sleeves and start on the greasy pots… | Erzähler | open_run_duration | Accept the cook's trade: two hours of scrubbing for supper and a hearth-corner sleep | the soup-house in Ashbridge | 80/60 | 12.9 s |
| 38 | I eat the soup, then settle into the kitchen corner with the blanket and sleep until the sixth bell. | Erzähler | open_run_duration | Sleep the night at the soup-house before Senna's yoke work | the soup-house in Ashbridge | 80/60 | 14.8 s |
| 39 | I stay under the blanket in the kitchen corner and rest until daybreak (06:00). | – | open_run_duration | Rest via the rest panel until dawn to advance engine time toward Senna's fourth-bell yoke … |  |  | – **4 HUD looks in one turn without playing it** |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 2 (notiert vor Zug 3): Creation complete: Rogue with Razor Cut and Piercing Thrust, 50 gold on hand.
- zu Zug 3 (notiert vor Zug 4): My earlier wolf-pelt note no longer fits; Alaric carries no recorded pelts yet.
- zu Zug 4 (notiert vor Zug 5): Registration paid and plate received per narration; no System panel confirmed the register entry yet.
- zu Zug 8 (notiert vor Zug 9): The steward says the countersign wants the standard 50-gold fee, though the clerk's ledger already recorded me as paid in full and the HUD still shows 50 gold. I'll pay as asked and check the System confirmation afterwards.
- zu Zug 11 (notiert vor Zug 12): I'm broke: the 50-gold fee took all my coin despite the ledger saying I'd already paid.
- zu Zug 12 (notiert vor Zug 13): The clerk refuses because the counter's ledger copy hasn't been updated yet; the runner carries the list between the office and the hall.
- zu Zug 14 (notiert vor Zug 15): Clerk's stamping narrated but prior quest.accept was refused as 'not a Guild member'; contract acceptance unconfirmed.
- zu Zug 15 (notiert vor Zug 16): Engine result says the clerk's stamping overreach wasn't applied; the stamp itself was confirmed as ITEM/service but quest acceptance still unconfirmed — contract may need explicit booking.
- zu Zug 16 (notiert vor Zug 17): Narrator claims the stamp is done, but the engine says quest acceptance is unapplied and the roll hasn't reached the counter; I'll book via the board instead.
- zu Zug 17 (notiert vor Zug 18): The refusal named the missing condition: not a Guild member without a token, not the ledger roll.
- zu Zug 20 (notiert vor Zug 21): Token-maker confirmed the disc is cut and I owe him 1 gold; 0 gold on hand.
- zu Zug 23 (notiert vor Zug 24): HUD still shows 0 gold and the engine reported an incomplete world takeover; confirming the coin at the token-maker's.
- zu Zug 24 (notiert vor Zug 25): Engine refused the token payment — Garrick is out all morning; token is cut but unpaid, and Oddric holds the wage gold.
- zu Zug 25 (notiert vor Zug 26): Gold still shows 0 — Oddric holds my wage share; the token waits on Garrick's return.
- zu Zug 26 (notiert vor Zug 27): HUD still shows the morning goals and Oddric's request despite the cart being gone — stale.
- zu Zug 29 (notiert vor Zug 30): System refused the #pay because Senna has left the square, though the narration showed the coins handed over; the HUD still offers the same pay button.
- zu Zug 30 (notiert vor Zug 31): The #pay for Senna's four gold is refused twice because she has left, though narration showed the coins in hand; wallet may still show 0 until booked. Moving on to the porter debt.
- zu Zug 31 (notiert vor Zug 32): Wallet still shows 0 gold despite the four coins narrated into my pouch; the Senna payment remains unbookable while she's away.
- zu Zug 32 (notiert vor Zug 33): Wallet still reads 0 gold; the fourth coin remains unbooked.
- zu Zug 33 (notiert vor Zug 34): Wallet still shows 0 gold though narration gave me four coins; the Senna wage stays unbookable until tomorrow's shared last pail.
- zu Zug 34 (notiert vor Zug 35): Wallet still shows 0 gold; the narrated coins were never booked. Engine wants an explicit total price before any purchase.
- zu Zug 35 (notiert vor Zug 36): Wallet confirmed 0 gold; the four narrated coins from Senna were never booked, so I truly can't pay tonight.
- zu Zug 37 (notiert vor Zug 38): Engine refused my acceptance for lack of coin, but the narrator played the trade out in full — soup, two hours' pot-washing and the hearth-corner sleep all happened as agreed in kind.
- zu Zug 38 (notiert vor Zug 39): Engine time still Day 1, 19:10; the pots-trade remains booked as refused despite narration, so the supper was never paid — I'll need food in the morning.

## Kämpfe

Kein Kampf.

## Quests

Keine angenommen.


## Auffälligkeiten

- Zug 39 (Runner/UI): 4 HUD looks in one turn without playing it
- Zug 4, Nachricht 7 (planner_repaired): the planner's first answer needed a repair
- Zug 9, Nachricht 17 (planner_failed): the planner failed: pay seq 1: the money "the fifty gold" is no single amount in his message (money_not_found); quote his exact coin words, or null when he names none
- Zug 9, Nachricht 17 (planner_repaired): the planner's first answer needed a repair
- Zug 11, Nachricht 21 (planner_repaired): the planner's first answer needed a repair
- Zug 20, Nachricht 39 (planner_repaired): the planner's first answer needed a repair
- Zug 24, Nachricht 47 (planner_repaired): the planner's first answer needed a repair
- Spieler: 3× keine gültige JSON-Entscheidung (Züge 7, 11, 26)
- Einrichtung: reload restored test chat "Avereth Live 20261210-172952Z-nt_p2_rogue_hud" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon_price 1, schema 4, regard_evidence 5, offer 2, world_rule 3, promise_evidence 2, engine_booked 1, thread_change 3, knowledge_source 1, time_authority 1, regard_holder 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 3/45 Erstantworten ungültig (6.7 %); 3 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 37 | 5 | 1.7 s | 4.3 s | 14290 | 12800 | 142 | 44 | stop 37 | 0 |
| board | 1 | 0 | 6.5 s | 6.5 s | 3341 | 3328 | 1741 | 504 | stop 1 | 0 |
| narrator | 31 | 0 | 6.1 s | 15.3 s | 12808 | 448 | 544 | 119 | stop 31 | 0 |
| extract | 31 | 0 | 3.2 s | 7.5 s | 10952 | 8960 | 530 | 213 | stop 31 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 20:24 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 12.5 s) | 0:31 min |
| 39 Züge, Spiel (Senden bis HUD nach der Extraktion) | 13:37 min — Median 13.1 s, p90 83.5 s, max 114.8 s |
| 39 Züge, Spieler-Entscheidung | 4:35 min — Median 1.6 s, 3 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:59 min / 0:07 min / 5:04 min / 3:35 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 28.0 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 18:40 min, 80 Züge ≈ 37:21 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spieler | 8 | – | 75.5 s | 1.6 s |
| Spieler | 31 | – | 63.2 s | 1.6 s |
| Spieler | 1 | – | 53.9 s | 1.6 s |
| Spiel | 26 | – | 114.8 s | 13.1 s |
| Spiel | 21 | – | 90.8 s | 13.1 s |
| Spiel | 36 | – | 88.2 s | 13.1 s |
| Provider plan | 26 | 68 | 89.2 s | 1.7 s |
| Provider narrator | 21 | 53 | 62.0 s | 6.1 s |
| Provider narrator | 36 | 93 | 32.4 s | 6.1 s |
| Provider extract | 14 | 38 | 64.1 s | 3.2 s |
| Provider extract | 36 | 94 | 49.8 s | 3.2 s |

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
