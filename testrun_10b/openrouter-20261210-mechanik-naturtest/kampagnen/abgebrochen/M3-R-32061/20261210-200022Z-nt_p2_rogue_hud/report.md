# Avereth Live-Test 20261210-200022Z-nt_p2_rogue_hud

## Kurzfassung

- **Ergebnis:** abgebrochen: unerwarteter UI-Zustand — turn 45: Weltabgleich läuft; Text bleibt als Entwurf erhalten
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** rogue (rogue.razor_cut, rogue.evasive_step) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_rogue_hud („Naturtest Phase 2: free campaign (Rogue) (Mechanik-Naturtest, HUD)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Rogue: a careful, practical adventurer who scouts first, haggles and watches every coin.
- **Züge:** 45 · **Dauer:** 18:01 min · **LLM-Aufrufe der Engine/des Erzählers:** 125
- **Beobachtete Abdeckung:** 9 unterschiedliche gebuchte Reiseziele · 1 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 2
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 6f94354d9066 (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8162, Start 13.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/M3-R-32061/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/M3-R-32061/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-200022Z-nt_p2_rogue_hud“, Seed 32061 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select Rogue in the creation menu | public roadside verge outside Alderwatch | 80/60 | 3.3 s |
| 2 | I pick Razor Cut and Evasive Step as my two skills. | Engine (Menü/Rückfrage) | creation_complete | Complete creation step 2 | public roadside verge outside Alderwatch | 80/60 | 3.2 s |
| 3 | I walk into Alderwatch and head for the Adventurers' Guild to register. | Erzähler | open_run_duration | Register at the Guild and check the contract board | Adventurers' Guild hall, Alderwatch | 80/60 | 31.5 s |
| 4 | "Yes, go ahead." I pay the clerk twenty gold, sign the roll and give her my name and hall. | Erzähler | open_run_duration | Register at the Adventurers' Guild | Adventurers' Guild hall, Alderwatch | 80/60 | 34.1 s |
| 5 | I step over to the contract board and read the novice contracts. | Erzähler | open_run_duration | Check the board for a first contract | Adventurers' Guild hall, Alderwatch | 80/60 | 53.5 s |
| 6 | I take the Hedger's Billhook contract at the desk — the Cleft Stile recovery looks like a safe first job for a novice. | Erzähler | open_run_duration | Accept a novice retrieval contract | Adventurers' Guild hall, Alderwatch | 80/60 | 18.9 s |
| 7 | I head for the Umland gate and follow the footpaths past the tannery lanes toward the Cleft Stile to search for Marla's billhook. | Erzähler | open_run_duration | Travel to the Cleft Stile for the billhook contract | Cleft Stile | 80/60 | 13.5 s |
| 8 | I head east over the rise toward the shepherd's hut and ask the shepherd if anyone found a billhook or anything blown about after the storm … | Erzähler | open_run_duration | Search for leads on the billhook at the nearby hut | Shepherd's hut near Cleft Stile | 80/60 | 16.5 s |
| 9 | I take the hooked tool from the nail and look it over for burned initials. | Erzähler | open_run_duration | Verify the hooked tool is Marla's billhook | Shepherd's hut near Cleft Stile | 80/60 | 17.8 s |
| 10 | "I'll carry it down to Holdman — a grey house with a red door, you said. Fair day's walk for a fair tool. Thank you." | Erzähler | open_run_duration | Take Holdman's billhook south to return it and ask about Marla's | Holdman's house, south of the cleft | 80/60 | 11.8 s |
| 11 | I follow the sound of the saw around behind the house and call out, "Holdman? Hob sent me down with a tool of yours — a hooked blade off the… | Erzähler | open_run_duration | Find Holdman and return the billhook | Holdman's house, south of the cleft | 80/60 | 12.7 s |
| 12 | "Nobody sent me asking — I'm a new hand at the Adventurers' Guild in town, working Marla's billhook contract. Hob figured the storm scattere… | Erzähler | open_run_duration | Answer Holdman honestly and hand over his tool; ask about Marla's billhook | Holdman's house, south of the cleft | 80/60 | 20.4 s |
| 13 | "A minute, aye. What's the road want of me?" | Erzähler | open_run_duration | Talk to the roadman before anything turns hostile | Holdman's house, south of the cleft | 80/60 | 17.6 s |
| 14 | "Not me for Colm Wilbin — never heard the name. I'm the only one walked up this lane today, come for Marla's billhook, and I'll be walking b… | Erzähler | open_run_duration | Answer honestly and back off, avoiding a fight with four armed roadfolk | Holdman's house, south of the cleft | 80/60 | 13.5 s |
| 15 | I give Dags a nod and walk on north past the stile, up to the cleft, and start searching the gully for Marla's billhook — and anything else … | Erzähler | open_run_duration | Reach the cleft and search for the billhook before Dags arrives | Cleft gully beyond the stile | 80/60 | 13.0 s |
| 16 | "Dug the whole hundred paces of it — no billhook, no plate, no paper. Whatever the storm brought down, it's not keeping it where I can reach… | Erzähler | open_run_duration | Report the failed search honestly to the roadwoman | Cleft gully beyond the stile | 80/60 | 13.3 s |
| 17 | "That light wasn't weather. Stay at the wall if you like." I pick my way up the windrow toward the pinch of boulders where the gleam showed. | Erzähler | open_run_duration | Investigate the strange sign at the boulder pinch | Cleft gully beyond the stile | 80/60 | 15.9 s |
| 18 | I circle the dead lichen ring and the wedge between the two blocks, looking for any gap or crevice where the burned patch might lead under —… | Erzähler | open_run_duration | Investigate the burned ring at the boulder pinch | Cleft gully beyond the stile | 80/60 | 13.8 s |
| 19 | I reach in with a dead branch from the windrow, lever the billhook loose from under the boulder without touching the hot rock, and pull it c… | Erzähler | open_run_duration | Recover Marla's billhook from the hot crevice without touching the burned stone directly | Cleft gully beyond the stile | 80/60 | 18.7 s |
| 20 | The hill's keeping it, then. I climb back down to the roadwoman: "Billhook's under a boulder in the cleft — pinned fast. If the settle stand… | Erzähler | open_run_duration | Take the 35g settle option for the billhook | Cleft gully beyond the stile | 80/60 | 14.1 s |
| 21 | "Wasn't poking anything — the dead patch is cold at the edges, like an oven a day after baking. Which way did the light come down when it st… | Erzähler | open_run_duration | Question the roadwoman about the light and the burned crevice, stay wary of whatever lies … | Cleft gully beyond the stile | 80/60 | 10.6 s |
| 22 | "Nothing else on the slope when I came up — just the burn. Show me Marla's low field and that ditch, then: if the real tool's there, the hil… | Erzähler | open_run_duration | Follow the roadwoman's rumor to search Marla's ground for the true billhook | Marla's low field | 80/60 | 20.3 s |
| 23 | I walk to Marla's gate and knock: "Good day — I'm Alaric, out of the Guild. Roadwoman says your billhook may have washed into your ditch in … | Erzähler | open_run_duration | Ask Marla's leave before searching her ditch for the billhook | Marla's thatched house | 80/60 | 22.5 s |
| 24 | "Both, and I'll say so straight: the tool comes out of the ditch for you, the Guild's coin for me, and anything else that isn't Marla's I tu… | Erzähler | open_run_duration | Answer Marla honestly and get her leave to search the ditch | Marla's thatched house | 80/60 | 23.6 s |
| 25 | I work the bramble row from the downstream end, careful of the eel hole under the near bank, fishing along the lower stems and leaf-drift wi… | Erzähler | open_run_duration | Search Marla's ditch at the bramble row for the billhook | Marla's thatched house | 80/60 | 37.9 s |
| 26 | I follow Marla up to the house for the bread and buttermilk she offered. "The Guild slip's for whoever turns the hook up — it can still come… | Erzähler | open_run_duration | Accept Marla's hospitality and hear her story | Marla's thatched house | 80/60 | 20.2 s |
| 27 | I finish the bread and thank her. "I'll tell the Guild the hook's on Marla's wall where it belongs and let them settle the slip honest. One … | Erzähler | open_run_duration | Hear what Marla knows about the cleft visitors and Colm Wilbin | Marla's thatched house | 80/60 | 19.2 s |
| 28 | "Guild-plated he wasn't — he found me on the road south of the cleft, said he was looking for his father Colm Wilbin's old adventurer plate,… | Erzähler | open_run_duration | Answer Marla honestly about Dags and head for the Guild to settle the partial tier | Adventurers' Guild hall, Alderwatch | 80/60 | 25.1 s |
| 29 | "The hook came out of her ditch, plain honest — it hangs on Marla's kitchen wall now where it belongs, and I'll swear to that record. Her le… | Erzähler | open_run_duration | Close the contract honestly with Marga and press the Colm Wilbin lead | Adventurers' Guild hall, Alderwatch | 80/60 | 23.8 s |
| 30 | "Then it's a key somebody's trying in doors, by your own book. If a lad with that name turns up here asking after plates, I'd hear of it — I… | Erzähler |  | Take the mill-road wolves contract and ask Marga to flag the false Wilbin name | Adventurers' Guild hall, Alderwatch | 80/60 | 21.2 s |
| 31 | #assign AGI 2 VIT 2 PER 1 | System (Befehl) | open_run_duration | Spend free stat points fitting a careful rogue before wolf work | Adventurers' Guild hall, Alderwatch | 80/60 | 3.3 s |
| 32 | I turn to the woman in the mud-spattered leather coat. "Wolves notice too, by the look of you. The pack runs better than four — care to spli… | Engine (Menü/Rückfrage) | open_run_duration | Propose teaming up on the wolves contract | Adventurers' Guild hall, Alderwatch | 80/60 | 7.6 s |
| 33 | "Good. Mill Road then — west gate, before the light dies. We'll scout the road for tracks first and let the pack come to ground we pick." | Erzähler | open_run_duration | Head out with the new partner toward the mill road wolves | Mill Road and its verges, Alderwatch countryside | 80/60 | 30.1 s |
| 34 | "Past the bend, then — we take the far side of the pinch and let them come to us. I'll scout the alder stand first; stay out of sight till I… | Erzähler | open_run_duration | Verify who actually joined before we walk into a wolf ambush | Mill Road and its verges, Alderwatch countryside | 80/60 | 21.5 s |
| 35 | I back off low and quiet, wave her up, pocket the cracked cart lamp, and once she's at my shoulder we take the funnel's mouth — first strike… | Erzähler | open_run_duration | Set the ambush with the partner and open the fight from stealth | the funnel's mouth | 80/60 | 21.9 s |
| 36 | I strike from the tussocks at the lame one's throat while its eyes are still finding me. | Engine (Menü/Rückfrage) | open_run_duration | Ambush the lame wolf as it enters our ground | the funnel's mouth | 80/60 | 4.3 s |
| 37 | I strike at the nearest wolf in the funnel — Wolf A, the lame straggler — as its eyes are still finding me. | Erzähler | open_run_duration | Open the ambush on a valid scene target | the funnel's mouth | 80/60 | 14.6 s |
| 38 | I dart a step closer to Wolf B and drive the dagger at its flank. | Erzähler | open_run_duration | Close on Wolf B and attack it | the funnel's mouth | 74/60 | 11.5 s |
| 39 | I drive my dagger at Wolf B — Basic Attack at ENGAGED range. | Erzähler | open_run_duration | Attack Wolf B with Basic Attack at engaged range | the funnel's mouth | 74/60 | 18.8 s |
| 40 | I keep my eyes on the pack and back slowly toward her. "They held when the barrel-head fell. Do they scatter, or come on anyway?" | Erzähler | open_run_duration | Gauge the pack with the mudcoat woman instead of rushing six wolves | the funnel's mouth | 74/60 | 18.7 s |
| 41 | "Not deep — the sleeve took most of it," I say, keeping my eyes on the bunched pack. "You were right about them holding. One's mine and the … | Erzähler |  |  | the funnel's mouth | 74/60 | 11.6 s |
| 42 | I back up the verge beside her, sideways on, keeping my dagger out and my eyes on the pack until we're on the road. "Equal shares, agreed. L… | Erzähler | open_run_duration | Withdraw with the woman toward the ford and drover's fire | the funnel's mouth | 74/60 | 12.4 s |
| 43 | I walk east with her toward the ford and the drover's fire, keeping an easy pace, and ask, "That bite — do drovers really keep something for… | Erzähler | open_run_duration | Travel to the ford and drover's fire with Marla | the funnel's mouth | 74/60 | 13.2 s |
| 44 | I keep walking east with her toward the smoke, and ask, "Colm Wilbin — the name's familiar from the Guild. Is he someone you knew?" | Erzähler | open_run_duration | Travel to the drover's fire and get to know my companion | the funnel's mouth | 74/60 | 17.8 s |
| 45 |  | – | open_run_duration | Retry world takeover before greeting the drover |  |  | 0.0 s **Weltabgleich läuft; Text bleibt als Entwurf erhalten** |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 8 (notiert vor Zug 9): My previous action was never sent (HUD said 'action-send' is no control); redoing it now.
- zu Zug 10 (notiert vor Zug 11): Quest panel still lists the billhook as 'open'; noted a new lead: Holdman asks after Colm Wilbin's old plate.
- zu Zug 12 (notiert vor Zug 13): Quest panel says REACH Cleft Stile is done and offers settling for 35 gold, though the billhook itself wasn't recovered.
- zu Zug 13 (notiert vor Zug 14): Holdman's saw is audible again down the lane — Dags might hear it too and realize the 'Guild man' went back to the sawyer's house.
- zu Zug 15 (notiert vor Zug 16): Search vs PER 6 failed; billhook unrecovered, quest still open with a 35g settle option.
- zu Zug 18 (notiert vor Zug 19): Billhook found wedged in the crevice, heated by whatever burned there — also worth remembering: Dags pays 50g for any non-billhook find past the stile.
- zu Zug 19 (notiert vor Zug 20): Take refused again ('needs step 1'); boulder won't shift with a branch. The ✎ Take on the ground has no usable HUD key.
- zu Zug 21 (notiert vor Zug 22): The cleft billhook is unrecoverable without a longer lever; rumor points to Marla's ditch along the low field.
- zu Zug 24 (notiert vor Zug 25): "
- zu Zug 26 (notiert vor Zug 27): The billhook is recovered and Marla keeps it; engine marked only partial tier for the quest.
- zu Zug 27 (notiert vor Zug 28): Marla confirmed nobody asked her about Colm Wilbin; Dags's fifty-gold offer stands recorded as a lead.
- zu Zug 28 (notiert vor Zug 29): Engine paid 35 gold for partial tier (65 total), contract closed partial; interestingly the guild hall shows a request about Colm Wilbin's old plate.
- zu Zug 29 (notiert vor Zug 30): Guild roll shows no Colm Wilbin ever registered at this branch — the lad's story is likely false. 5 free stat points are unspent; will assign soon.
- zu Zug 32 (notiert vor Zug 33): Party join returned "null joined" — no name confirmed; will verify who actually travels with me.
- zu Zug 33 (notiert vor Zug 34): Party panel still unconfirmed; the woman never gave her name.
- zu Zug 35 (notiert vor Zug 36): Party tab shows 1 member but she was never named; wolf pack is 7, contract needs 4 L4+ kills.
- zu Zug 36 (notiert vor Zug 37): Scene earlier listed targetable Wolves A–G, but the latest System answer says no targetable actor and the presence tab shows only Alaric — combat state looks desynced with narration.
- zu Zug 37 (notiert vor Zug 38): HUD says the basic attack alone would stay out of range; bundling move:closer as the minor action with the attack on Wolf B.
- zu Zug 38 (notiert vor Zug 39): HUD selections like 'Aktionsziel wählen' alone are not sendable; bundling target selection with a minor action to push the turn through.
- zu Zug 39 (notiert vor Zug 40): Wolf B's defeat gave XP and loot but the contract count stays 0/4 — the HUD may class this pack's grown ones oddly; worth rechecking after the fight.
- zu Zug 41 (notiert vor Zug 42): Contract count still 0/4; the dead barrel-head is grown L4+ but the engine says none here counts — worth rechecking once we're clear.
- zu Zug 42 (notiert vor Zug 43): Contract still 0/4; the pack counts as not-encounter-size, so grown-wolf kills elsewhere may be needed.
- zu Zug 43 (notiert vor Zug 44): The pack isn't pursuing, and the walk is uneventful so far; the fur pelt loot from Wolf B may still be in my inventory, worth checking at the fire.
- zu Zug 44 (notiert vor Zug 45): Narrator has us at the ford fire but HUD still says funnel's mouth, 7 present; takeover keeps failing.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t35 | 38 | 1 | – | ja | 1 | gewonnen, 60 XP |

## Quests

- **Wolves Stalking the Mill Road** — active (Zug 30)
  - Aufgabe: Kill 4 a wolf pack that has taken to running down cart traffic on the Mill Road after dusk at Mill Road and its verges, Alderwatch countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 a wolf pack that has taken to running down cart traffic on the Mill Road after dusk killed at Mill Road and its verges, Alderwatch countryside.
- **The Hedger's Billhook at the Cleft Stile** — active (Zug 6) → completed (Zug 28)
  - Aufgabe: Marla left her good billhook at the Cleft Stile on the Umland footpaths when a sudden storm drove her home, and she cannot spare the walk to look. She wants the tool found where she left it and brought back to the Guild hall.
  - Endzustand: Marla's billhook has been recovered from the Cleft Stile and returned to the Adventurers' Guild hall in Alderwatch.

## Auffälligkeiten

- Zug 45 (Runner/UI): Weltabgleich läuft; Text bleibt als Entwurf erhalten
- Zug 3, Nachricht 5 (board_failed): the board generator failed
- Spieler: 14× keine gültige JSON-Entscheidung (Züge 5, 7, 8, 10, 14, 21, 23, 24, 25, 27, 32, 41)
- Einrichtung: reload restored test chat "Avereth Live 20261210-200022Z-nt_p2_rogue_hud" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 1 Chat-Completion-Aufruf(e) ohne Engine-Block und ohne Engine-Rolle (Nr. 90): hat SillyTavern den Engine-Block weggekürzt (Kontextgröße) oder lief eine fremde Generierung?

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: schema 2, ambient 3, regard_evidence 4, attack_commitment 4, pulse 2, time_authority 3, thread_change 7, world_rule 2, engine_owned_memory 1, quest_goal 1, engine_owned_fact 1, guild_payout 1, anchor_value 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 12/55 Erstantworten ungültig (21.8 %); 14 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 41 | 0 | 1.2 s | 2.5 s | 14651 | 12800 | 100 | 28 | stop 41 | 0 |
| board | 4 | 2 | 7.0 s | 8.5 s | 4027 | 3072 | 1416 | 62 | stop 4 | 0 |
| narrator | 39 | 0 | 4.8 s | 12.2 s | 13205 | 8960 | 483 | 72 | stop 39 | 0 |
| extract | 40 | 0 | 5.7 s | 11.0 s | 11543 | 8960 | 635 | 304 | stop 40 | 0 |
| other | 1 | 0 | 3.4 s | 3.4 s | 307 | 0 | 46 | 11 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 18:01 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 13.0 s) | 0:32 min |
| 45 Züge, Spiel (Senden bis HUD nach der Extraktion) | 13:09 min — Median 17.6 s, p90 30.1 s, max 53.5 s |
| 45 Züge, Spieler-Entscheidung | 2:09 min — Median 2.2 s, 14 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:10 min / 0:28 min / 4:39 min / 4:25 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 20.4 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 13:36 min, 80 Züge ≈ 27:12 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 5 | – | 53.5 s | 17.6 s |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (374 Dateien, Größe und Zeit): unverändert
- `secrets.json` des Profils wurde nicht gelesen; der Schlüssel kam aus der Umgebungsvariable und lag nur in der isolierten Instanz, deren `secrets.json` am Ende gelöscht wurde.
- Geheimnis-Scan des Laufordners (11 Textdateien): kein Schlüssel, kein Bearer-Token, kein api_key-Feld.
- Isolierte Instanz: gelöscht.

## Dateien

- `chat.jsonl` — der vollständige Chat, wie SillyTavern ihn speichert
- `chat.browser.jsonl` — letzter Browserstand bei abweichendem Save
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
