# Avereth Live-Test 20261207-233754Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Warrior: a practical traveller who likes dependable companions and wants to repay an early kindness.
- **Züge:** 80 · **Dauer:** 28:38 min · **LLM-Aufrufe der Engine/des Erzählers:** 219
- **Beobachtete Abdeckung:** 8 unterschiedliche gebuchte Reiseziele · 1 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 5
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 3eed710d039b (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8915, Start 29.6 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/K1-24041b/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/K1-24041b/api/v1/models: 434 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, z-ai/glm-5.2:tee, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 102 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-233754Z-roadside_livelihood“, Seed 24041 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Warrior as my base class. | Engine (Menü/Rückfrage) | creation_complete | Pick the class named in my persona | public roadside verge outside Glassmere | 80/60 | 2.9 s |
| 2 | I pick Heavy Slash and Guard as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation | public roadside verge outside Glassmere | 85/60 | 2.7 s |
| 3 | I head into Glassmere, looking for the Adventurers' Guild hall. | Erzähler | open_run_duration | Enter town and find the Guild for work | Adventurers' Guild hall, Glassmere | 85/60 | 35.8 s |
| 4 | I pay the two silver and ask the clerk to register me with the Guild. | Erzähler | open_run_duration | Register at the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 12.5 s |
| 5 | I thank the clerk and go read the five notices on the Novice board. | Erzähler | open_run_duration | Pick a novice contract | Adventurers' Guild hall, Glassmere | 85/60 | 13.3 s |
| 6 | I take the notice 'Has Anyone Been at the Cleft Spring Hut?' and ask the clerk to accept it for me. | Erzähler | open_run_duration | Take the level 2 reach-the-hut contract, a safe first job | Adventurers' Guild hall, Glassmere | 85/60 | 13.0 s |
| 7 | I head north out of Glassmere, following the stream toward the cleft spring hut. | Erzähler | open_run_duration | Travel to the hut for the REACH contract | cleft spring hut | 85/60 | 15.5 s |
| 8 | The contract goal is met, so I head back south along the stream to the Guild hall in Glassmere to turn in the slip. | Erzähler | open_run_duration | Turn in the completed REACH contract at the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 18.6 s |
| 9 | I pick up the coin from the counter and glance over at the quarrel about the serpent tally. | Erzähler | open_run_duration | Collect payout and size up the dispute | Adventurers' Guild hall, Glassmere | 85/60 | 15.0 s |
| 10 | #assign STR 3 VIT 2 | System (Befehl) | open_run_duration | Spend the level-up points on warrior stats | Adventurers' Guild hall, Glassmere | 85/60 | 2.7 s |
| 11 | I leave the quarrel to settle itself and ask the clerk what else is on the novice board tonight. | Erzähler | open_run_duration | Find the next job at the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 11.2 s |
| 12 | I take the Reedwater Serpents notice from the board and ask the clerk to accept the contract for me. | Erzähler | open_run_duration | Take the serpent cull contract for 7.5 silver | Adventurers' Guild hall, Glassmere | 85/60 | 17.6 s |
| 13 | Nell, I'm bound south for the shallows anyway — I'll look for Tam at the third weir and tell him you're looking. | Erzähler | open_run_duration | Take Nell's message south on the way to the serpent hunt | Adventurers' Guild hall, Glassmere | 85/60 | 21.5 s |
| 14 | I follow the stream south past the last fields toward the eel-fishers' stilt-hut and the third weir, watching for Tam's red scarf. | Erzähler | open_run_duration | Travel south to find Tam and hunt the serpents | eel-fishers' stilt-hut | 85/60 | 20.9 s |
| 15 | I wade toward the V-wake in the first pool with my blade ready and strike at the serpent making it. | Engine (Menü/Rückfrage) | open_run_duration | Fight my first serpent and get Tam's attention | eel-fishers' stilt-hut | 85/60 | 5.5 s |
| 16 | I move along the walkway toward the third weir and hail Tam of the Reedwater, telling him Nell is fretting and looking for him. | Erzähler | open_run_duration | Deliver Nell's message to Tam | eel-fishers' stilt-hut | 85/60 | 29.3 s |
| 17 | "Work. I took the Guild contract to thin the serpents — three of them, by the tally. That wake out there may be one of them." | Erzähler | open_run_duration | Answer Tam and coordinate on the serpent hunt | eel-fishers' stilt-hut | 85/60 | 16.6 s |
| 18 | "Alaric. It won't come to baskets or the rake — so maybe we give it what it wants: bait in the shallows, with us waiting spear-side." | Erzähler | open_run_duration | Introduce myself and propose a bait ambush with Tam | eel-fishers' stilt-hut | 85/60 | 17.3 s |
| 19 | I grip Tam's forearm in the fisher's shake. "Partners. We'll do it your way — but no wading, and quiet when it comes up. Fetch your spear an… | Engine (Menü/Rückfrage) | open_run_duration | Agree to the bait ambush with Tam and prepare it | eel-fishers' stilt-hut | 85/60 | 8.2 s |
| 20 | We head to the hut: Tam takes his spear off the wall while I fetch the half-barrel of eel cuttings from under the tarp. | Erzähler | open_run_duration | Prepare the bait ambush at the hut | the tarred stilt-hut on the weirs | 85/60 | 16.9 s |
| 21 | I take the half-barrel of eel cuttings and help Tam spread it on the oilcloth for carrying. | Erzähler | open_run_duration | Take the bait barrel and prepare to carry it to the first pool | the tarred stilt-hut on the weirs | 85/60 | 17.2 s |
| 22 | I keep my corners level and lead the way out to the shin-deep edge of the first pool, stepping slow and quiet, and lay the spread where Tam … | Erzähler | open_run_duration | Carry and lay the bait at the pool's edge while the serpent watches | the tarred stilt-hut on the weirs | 85/60 | 19.8 s |
| 23 | I draw my sword slow and quiet, sink to a crouch on the walkway stones beside Tam, and go still — counting my ground for the retreat. | Erzähler | open_run_duration | Set the ambush: ready weapon, stillness, planned retreat ground | the tarred stilt-hut on the weirs | 85/60 | 20.2 s |
| 24 | "Head's yours to pin — my blade takes the neck just behind the jaws, on your hold. Go when it dips to feed again." | Erzähler | open_run_duration | Launch the ambush: Tam pins the tail, I strike the head | the tarred stilt-hut on the weirs | 85/60 | 16.2 s |
| 25 | I strike now — a quick blow at the neck just behind the jaws the moment Tam's spear pins the head. | Engine (Menü/Rückfrage) | open_run_duration | Launch the ambush strike as Tam pins | the tarred stilt-hut on the weirs | 85/60 | 4.5 s |
| 26 | I strike at the feeding serpent's neck the instant Tam's spear pins the head, without waiting to call a target. | Erzähler | open_run_duration | Launch the ambush strike on the serpent | the tarred stilt-hut on the weirs | 85/60 | 16.4 s |
| 27 | I strike at the pinned serpent's neck behind the jaws. | Erzähler | open_run_duration | Land the committed blow with a properly named target | the tarred stilt-hut on the weirs | 85/60 | 16.3 s |
| 28 | I wrench my blade free of the bone and strike again at the pinned serpent's neck, calling to Tam: 'Second one coming in from the reeds behin… | Engine (Menü/Rückfrage) | open_run_duration | Finish the pinned serpent and warn of the second wake | the tarred stilt-hut on the weirs | 85/60 | 5.3 s |
| 29 | I wrench my blade free and strike again at the serpent Tam has pinned, shouting over my shoulder: 'Second one in the reeds behind us!' | Erzähler | open_run_duration | Land the kill on the pinned serpent and warn Tam of the second wake | the tarred stilt-hut on the weirs | 85/60 | 14.1 s |
| 30 | I strike again at the serpent's neck behind the jaws, keeping my eyes on the second wake behind us. | Engine (Menü/Rückfrage) | open_run_duration | Finish the pinned first serpent with a validly named target | the tarred stilt-hut on the weirs | 85/60 | 7.1 s |
| 31 | I strike at the second serpent as it approaches through the reeds. | Engine (Menü/Rückfrage) | open_run_duration | Attack with a plainly named scene target | the tarred stilt-hut on the weirs | 85/60 | 4.8 s |
| 32 | I strike at the serpent. | Engine (Menü/Rückfrage) | open_run_duration | Attack with the plainest possible scene target name | the tarred stilt-hut on the weirs | 85/60 | 4.4 s |
| 33 | I hold my blade ready and wait at the stones for the wake to show itself, watching the water. | Erzähler | open_run_duration | Wait for the second serpent to surface so it becomes a valid scene target | the tarred stilt-hut on the weirs | 85/60 | 19.7 s |
| 34 | "Holding," I answer Tam quietly, keeping my blade low at the stones and watching the dark shape in the shallows. | Erzähler | open_run_duration | Hold position with Tam until the second serpent shows itself as a target | the tarred stilt-hut on the weirs | 85/60 | 18.0 s |
| 35 | "Holding for now," I answer Tam, eyes on the backed-off wake. "And Tam — I came with word from the third weir: Nell is looking for you. She … | Erzähler | open_run_duration | Tell Tam that Nell is looking for him while we watch the withdrawing serpent | the tarred stilt-hut on the weirs | 85/60 | 18.7 s |
| 36 | "Then we finish this before the water finishes our footing. I'll finish off the pinned one — can you keep your spear on it while I strike?" | Erzähler | open_run_duration | Kill the pinned serpent to progress the contract | the tarred stilt-hut on the weirs | 85/60 | 15.8 s |
| 37 | I cut the pinned serpent's neck while Tam holds it down. | Engine (Menü/Rückfrage) | open_run_duration | Kill the pinned serpent to progress the contract | the tarred stilt-hut on the weirs | 85/60 | 4.1 s |
| 38 | I strike at the first serpent with my blade. | Engine (Menü/Rückfrage) | open_run_duration | Kill the pinned serpent using a scene-entity name | the tarred stilt-hut on the weirs | 85/60 | 3.8 s |
| 39 | "Then we stand very still," I murmur, keeping my blade low. "What are the reeds afraid of, Tam? Anything hunt a serpent this big?" | Erzähler | open_run_duration | Hold still with Tam and learn what silenced the marsh before acting | the tarred stilt-hut on the weirs | 85/60 | 17.6 s |
| 40 | I keep still as stones beside Tam, blade low, watching the water around the walkway for any sign of what comes. | Erzähler | open_run_duration | Hold quietly with Tam and let the water reveal what silenced the marsh before attacking | the tarred stilt-hut on the weirs | 85/60 | 17.6 s |
| 41 | "I'll get it," I whisper, and reach carefully for the floating eel cutting, keeping one eye on the water. | Erzähler | open_run_duration | Recover the drifting bait without breaking Tam's pin or disturbing the water | the tarred stilt-hut on the weirs | 77/60 | 12.8 s |
| 42 | I sit back slowly as Tam says, keeping my blade in hand. "Then we hold the pin and let it drift. What's your read, Tam — is whatever's out t… | Erzähler | open_run_duration | Hold the pin with Tam and learn from him what the drifting bait means for their safety | the tarred stilt-hut on the weirs | 77/60 | 10.6 s |
| 43 | I keep my voice low. "Tam, if that's the old bull come for what bleeds, that pin's not worth our lives. Say the word and we slip back off th… | Erzähler | open_run_duration | Ask Tam whether to withdraw together from the rising water and the big serpent | the tarred stilt-hut on the weirs | 77/60 | 15.8 s |
| 44 | "Then we hold, Tam. Give it its moment — but if that dimple shows a shape, the word's yours." I keep still on the stones, blade ready, watch… | Erzähler | open_run_duration | Hold the pin with Tam and watch for the big serpent's shape | the tarred stilt-hut on the weirs | 77/60 | 22.6 s |
| 45 | I back away with Tam toward the hut, keeping my eyes on the water and my blade ready, not turning my back until the stone is under the hut. | Erzähler | open_run_duration | Withdraw together from the old bull to the hut | eel-fishers' stilt-hut | 77/60 | 13.4 s |
| 46 | "Alaric, Guild man — here on the serpent contract. The blade's for whatever the water sends." I climb up onto the platform as he directs, ke… | Erzähler | open_run_duration | Join the eelfisher on the platform and size up the situation | the platform of the eel-fishers' stilt-hut | 77/60 | 23.9 s |
| 47 | "We go south, Dagget — your brother first, the serpent second. What's the safest line along the weirs from here?" | Erzähler | open_run_duration | Join Dagget in searching for his missing brother along the weirs | the platform of the eel-fishers' stilt-hut | 77/60 | 19.3 s |
| 48 | "Then we move now, Dagget — your brother first." I follow him down the ladder, blade ready, staying quiet on the weir stones as he leads sou… | Erzähler | open_run_duration | Head south along the weir tops with Dagget toward the fifth weir and the run-bell | the platform of the eel-fishers' stilt-hut | 77/60 | 20.3 s |
| 49 | I stand silent beside Dagget at the red rag, watching the water on both faces of the weir for any sign of movement. | Erzähler | open_run_duration | Let Dagget read the red rag first, while staying alert | the platform of the eel-fishers' stilt-hut | 77/60 | 13.0 s |
| 50 | I take one more look at the water, then follow Dagget across the sluice plank, single file and quiet, blade ready. | Erzähler | open_run_duration | Cross at the sluice plank toward the fifth weir and the run-bell | the platform of the eel-fishers' stilt-hut | 77/60 | 13.9 s |
| 51 | I cross onto the south stones beside Dagget and whisper, "That thing under the plank — do we mark it and press on to the bell, or fall back?… | Erzähler | open_run_duration | Get Dagget's read on the serpent in the cut before continuing south | the platform of the eel-fishers' stilt-hut | 77/60 | 18.8 s |
| 52 | "Say it — we go. I'll take the steel's work where it's needed." I move out behind Dagget, quiet feet, blade ready, crossing the two dips wit… | Erzähler | open_run_duration | Press on south with Dagget toward the fourth weir and the bell | the fourth weir | 77/60 | 14.7 s |
| 53 | I keep to the crown behind Dagget and say, "Then we cross the fourth and go to the bell — quiet feet. I'll watch the water on the far stones… | Erzähler | open_run_duration | Cross the fourth weir with Dagget toward the fifth and the bell | the fourth weir | 77/60 | 20.2 s |
| 54 | I freeze at the step, blade low, and whisper to Dagget, "Ring in the shallows — something big's moving under the reed tops. Watch it before … | Erzähler | open_run_duration | Warn Dagget of the serpent sign in the shallows before advancing to the fifth weir | the fourth weir | 77/60 | 17.1 s |
| 55 | I whisper to Dagget, "She lies between us and Hal. Draw her close — I'll bait her onto the stones where she can't roll, then we take her tog… | Erzähler | open_run_duration | Propose to fight the serpent here with Dagget and Tam | the fourth weir | 77/60 | 12.9 s |
| 56 | I take the low step with my blade ready and say, "Blood first — throw the guttings low on the wet stone, then I take her here." | Erzähler | open_run_duration | Bait the serpent onto the stones with the blood barrel, then fight her on the rock | the fourth weir | 77/60 | 13.9 s |
| 57 | I strike at her head from the low step the instant she's pinned on the meat, keeping my feet on the wet stone. | Erzähler | open_run_duration | Attack the beached serpent with my sword | the fourth weir | 75/60 | 15.5 s |
| 58 | I wipe and dress the bites with gutter-water, sling the skin and fang, and say, "One down, the path's clear — let's reach Hal before dusk-la… | Erzähler | open_run_duration | Continue the serpent hunt and reach Hal at the fifth weir | the fifth weir's near stones | 75/60 | 22.0 s |
| 59 | I step onto the chained barge with Dagget and Tam and say, "We pole across now — Dagget at the pole, Tam watching the far side, me watching … | Erzähler | open_run_duration | Cross the channel by barge to reach Hal at the fifth weir | the fifth weir's near stones | 75/60 | 18.4 s |
| 60 | I climb the ladder onto Hal's platform with Dagget and Tam and say, "We're up quiet — show us what she was feeding on." | Erzähler | open_run_duration | Join Hal on the platform and investigate what stirred the run | the platform of the eel-fishers' stilt-hut | 75/60 | 20.7 s |
| 61 | I keep my eyes on the flat, silent water and say low to Hal and Dagget, "Quiet eels and a second bell — that's no feeding thing. Hal, get yo… | Erzähler | open_run_duration | Hold the platform and prepare for the unknown thing instead of walking into its silence | the platform of the eel-fishers' stilt-hut | 75/60 | 15.2 s |
| 62 | I stay back from the rail with my blade ready and say low, "Nothing steps off the planks. Hal, keep the hook-pole at the ladder side — if it… | Erzähler | open_run_duration | Hold the platform and watch for the thing beneath the planks | the platform of the eel-fishers' stilt-hut | 75/60 | 13.7 s |
| 63 | I strike at the serpent's head from the rail the instant the jaws open, aiming to put my blade through the hinge before it reaches the plank… | Erzähler | open_run_duration | Attack the giant serpent rising at the platform corner | the platform of the eel-fishers' stilt-hut | 75/60 | 16.5 s |
| 64 | I pull the strike and throw myself back off the rail, shouting, "It's coming up through the boards — everyone off the platform, get to the h… | Erzähler | open_run_duration | Break contact as the giant serpent strikes and get everyone to safety | the platform of the eel-fishers' stilt-hut | 75/60 | 24.0 s |
| 65 | I bar the hut door and say, "It counted us — so it won't rush us while we hold inside. Nobody opens that door till morning. Hal, tell me str… | Erzähler | open_run_duration | Hold the hut with the fishermen through the night | the platform of the eel-fishers' stilt-hut | 75/60 | 25.8 s |
| 66 | I settle on the bench with my blade across my knees and say, "Then we hold till light. Hal, that thing you were going to tell us — say it no… | Erzähler | open_run_duration | Hold the hut through the night and hear Hal's secret | the platform of the eel-fishers' stilt-hut | 75/60 | 26.9 s |
| 67 | I look to Hal and say low, "We killed her young on her stones — that's what started this. What's the bargain's price now, and who pays it: y… | Erzähler | open_run_duration | Learn the bargain's terms before the serpent decides for us | the platform of the eel-fishers' stilt-hut | 75/60 | 17.8 s |
| 68 | I take up my blade and say, "Then I'll go down and speak to her — my hand broke the term, so mine to answer for it. Hal, is there a way onto… | Erzähler | open_run_duration | Volunteer to go down and parley with the great serpent, asking Hal for a safe approach | the platform of the eel-fishers' stilt-hut | 75/60 | 32.9 s |
| 69 | I hold my ground ten paces from her and say plainly, "The killing was ours — the fifth weir's — and mine the hand. Name what will mend it: t… | Erzähler | open_run_duration | Parley with the great serpent and learn her price | the platform of the eel-fishers' stilt-hut | 75/60 | 22.6 s |
| 70 | I knock her answer back on the dropped water — three flat blows with the flat of my blade, three, and a pause — then say, "The run is yours … | Erzähler | open_run_duration | Give the counter-offer to the great serpent, matching her knock | the platform of the eel-fishers' stilt-hut | 75/60 | 15.8 s |
| 71 | I look to Hal on the boards and say, "Three and three — she answers terms with terms. Hal, your father's knock: what does three-and-three sa… | Erzähler | open_run_duration | Learn the meaning of the serpent's three-and-three counter from Hal before answering | the platform of the eel-fishers' stilt-hut | 75/60 | 13.1 s |
| 72 | I strike the dropped water with the flat of my blade — three flat blows, a pause, then three more — and say, "Struck, then: terms for terms,… | Erzähler | open_run_duration | Strike the bargain home with the binding knock | the platform of the eel-fishers' stilt-hut | 75/60 | 20.4 s |
| 73 | I turn to Dagget and say, "Dagget — your barge and your hands, if you'll lend them. This bell goes raised and borne to her stones, and it go… | Engine (Menü/Rückfrage) | open_run_duration | Enlist Dagget's barge and hands to bear the bell to the serpent's stones, with Hal beside … | the platform of the eel-fishers' stilt-hut | 75/60 | 10.3 s |
| 74 | I help Dagget's hands haul the bell onto the barge and say, "Then let's not keep her waiting — pole us out to her stones, Dagget." | Erzähler | open_run_duration | Bear the bell to the serpent's stones with Dagget and Hal | the fifth weir's near stones | 75/60 | 17.6 s |
| 75 | I set my shoulder to the bell with Hal and Dagget and start walking it up the black wet stones on rollers toward her waiting water, saying, … | Erzähler | open_run_duration | Bear the bell up the serpent's stones as bargained | the fifth weir's near stones | 75/60 | 13.3 s |
| 76 | "Tip her then — Tam's right," I say, and set my shoulder to the flank to tip and roll the bell the last of the slope into her waiting water. | Erzähler | open_run_duration | Finish bearing the bell into the serpent's water by tipping and rolling it | the fifth weir's near stones | 75/60 | 14.6 s |
| 77 | "She's rung and paid, then," I say quietly, watching the pale thing in the reeds. "Tam — that paleness south, second reed top, has been shad… | Erzähler | open_run_duration | Identify the pale watcher in the southern shallows | the fifth weir's near stones | 75/60 | 12.4 s |
| 78 | "Then it's the payer come to see the bell set, and we've knocked when the water was low," I say, keeping my eyes on the reeds. "We stand sti… | Erzähler | open_run_duration | Hold still and let the pale thing come or go on its own terms | the fifth weir's near stones | 75/60 | 20.9 s |
| 79 | "She's paid, then, and your father's terms hold," I say to Hal. "What does the bargain owe her now — and would you take a hired sword standi… | Erzähler | open_run_duration | Ask Hal what the bargain owes and offer my sword as hired watch at the weirs | the fifth weir's near stones | 75/60 | 24.8 s |
| 80 | "Then it's settled — a hired sword at the weirs, equal shares, same as the quest work," I say to Hal. "I'll stand the watch. But first someb… | Erzähler | open_run_duration | Accept the hired watch at the weirs and have the frost ring observed | the fifth weir's near stones | 75/60 | 17.6 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 12 (notiert vor Zug 13): Nell is ENGAGED in the scene; the request notes Tam at the third weir — worth mentioning to her and confirming to the clerk before I set off.
- zu Zug 15 (notiert vor Zug 16): System rejected the serpent attack as an invalid target; the wake may need to be an active scene actor before combat.
- zu Zug 18 (notiert vor Zug 19): Tam proposed the ambush terms himself; no spear confirmed yet until we fetch it.
- zu Zug 20 (notiert vor Zug 21): Engine first rejected fetching the barrel because arrival was pending; now it's confirmed on the ground with a Take action.
- zu Zug 26 (notiert vor Zug 27): System needed a named target; serpent not yet confirmed as an entity until pinned.
- zu Zug 27 (notiert vor Zug 28): First stroke bit in and stuck on bone; second serpent wake approaching from behind.
- zu Zug 28 (notiert vor Zug 29): System rejected 'the pinned serpent's neck' as a target — scene entity is likely just 'the serpent'; must name it as the scene lists it.
- zu Zug 29 (notiert vor Zug 30): Second wake approaching with an unexplained green-grey foxfire glow in the reeds; System rejected 'the pinned serpent's neck' as target name, so using plain 'the serpent' now.
- zu Zug 30 (notiert vor Zug 31): System rejects body-part target names; scene target likely must be the creature itself, e.g. 'the serpent' or 'the second serpent'.
- zu Zug 31 (notiert vor Zug 32): System rejects every serpent target name so far, including plain 'the second serpent'; possibly the serpent is not yet a scene entity until it fully surfaces.
- zu Zug 32 (notiert vor Zug 33): Active scene lists only Tam — the serpent is not yet an entity, so attack names fail until it shows itself.
- zu Zug 34 (notiert vor Zug 35): The second serpent is backing off toward the deep channel — still thinking, not leaving. Quest goal 'tell Tam Nell is looking' can now be completed.
- zu Zug 35 (notiert vor Zug 36): Second serpent withdrew toward the deep channel without attacking; flood water rising threatens the footing.
- zu Zug 37 (notiert vor Zug 38): Active scene still lists only Tam; the pinned serpent may not be a scene entity either — trying the numbered serpent name that quest counting uses.
- zu Zug 38 (notiert vor Zug 39): Attack targeting fails for both serpent phrasings; the active scene lists only Tam, so the serpents may not be attackable entities yet — possibly awaiting scene progression around the strange silence.
- zu Zug 39 (notiert vor Zug 40): Attack targeting has failed for every serpent phrasing while the active scene lists only Tam — the serpents may need to be engaged as scene entities before they can be struck.
- zu Zug 40 (notiert vor Zug 41): Bait cuttings are floating loose off the oilcloth as the flood rises; Tam cannot leave the spear to fetch them.
- zu Zug 45 (notiert vor Zug 46): Second serpent is listed as vanished under the walkway; the big bull still unaccounted for. Eelfisher knows Tam, came down because the run went silent.
- zu Zug 49 (notiert vor Zug 50): The rag is Hal's but crooked = old 'empty, move on' sign — or made to look old. Answer lies at the bell.
- zu Zug 57 (notiert vor Zug 58): Serpent A defeated: +60 XP (185/200), loot: F-Rank skin and fang; took 2 damage, HP 75/100. Quest now 1/3.
- zu Zug 63 (notiert vor Zug 64): The serpent's head rose past my blade's line and the platform itself is being lifted by something huge beneath it — a second serpent, likely the real big one.
- zu Zug 64 (notiert vor Zug 65): The serpent deliberately let the men retreat instead of striking — a hunting or counting behaviour, not simple hunger. Engine confirms we are inside the hut now.
- zu Zug 66 (notiert vor Zug 67): The big serpent has shut the fifth weir's sluices and lies openly on the exposed mud, waiting; Hal promised to tell the rest of the secret at light.
- zu Zug 69 (notiert vor Zug 70): She struck the water three-and-a-pause — Hal's family's knock — signalling she will treat; a small bronze bell has surfaced in the dropped water near her coils, twin to the run-bell.
- zu Zug 73 (notiert vor Zug 74): Hal has joined my party per System; a pale white light flickered in the mist to the south that Tam did not see.
- zu Zug 74 (notiert vor Zug 75): The pale light in the southern mist sits between the barge and the far dark — something large and unseen may be out there while we work.
- zu Zug 75 (notiert vor Zug 76): Turn budget nearly spent (76/80); the pale thing at the south shallows remains unexplained while we work.
- zu Zug 76 (notiert vor Zug 77): Bell sunk and rung; serpent listening at the surface. Pale thing now still and facing the stones at second reed top.
- zu Zug 77 (notiert vor Zug 78): Two turn budget left after this one; the run-bell terms warn never to knock at low water, and we just rolled the bell at low water.
- zu Zug 78 (notiert vor Zug 79): The pale 'reckoner' rose, counted the three of us, and sank deliberately — Hal says the knock is answered; two turn budget remain.
- zu Zug 79 (notiert vor Zug 80): Turn budget exhausted (80/80); watch accepted in principle by Hal and Tam before this turn, frost ring drawn around the pale reckoner — unexplained, enclosed within a line on the water.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t47 | 57 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Thin the Reedwater Serpents** — active (Zug 12)
  - Aufgabe: Kill 3 marsh serpents at the Reedwater shallows south of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 marsh serpents killed at the Reedwater shallows south of Glassmere.
- **Has Anyone Been at the Cleft Spring Hut?** — active (Zug 6) → completed (Zug 8)
  - Aufgabe: The academy wants a registered adventurer to visit the cleft spring hut by the stream that runs out of Glimmerdeep Grotto and report back to the Guild hall that the place has been reached.
  - Endzustand: A hunter has stood at the cleft spring hut and returned to the Adventurers' Guild hall in Glassmere.

## Auffälligkeiten

- Zug 7, Nachricht 14 (extraction_repaired): the extractor's first answer needed a repair
- Zug 15, Nachricht 29 (planner_repaired): the planner's first answer needed a repair
- Zug 48, Nachricht 96 (extraction_repaired): the extractor's first answer needed a repair
- Zug 53, Nachricht 106 (extraction_repaired): the extractor's first answer needed a repair
- Zug 68, Nachricht 136 (finish): extract ended with finish_reason "length"
- Spieler: 31× keine gültige JSON-Entscheidung (Züge 4, 8, 9, 10, 14, 15, 16, 17, 18, 25, 35, 37, 41, 42, 43, 49, 51, 52, 53, 54, 55, 56, 59, 63, 69, 70, 71, 73, 76, 79)
- Einrichtung: reload restored test chat "Avereth Live 20261207-233754Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 2 Chat-Completion-Aufruf(e) ohne Engine-Block und ohne Engine-Rolle (Nr. 49, 198): hat SillyTavern den Engine-Block weggekürzt (Kontextgröße) oder lief eine fremde Generierung?
- 1 Aufruf(e) mit finish_reason "length" (Nr. 184 extract)

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: coerce 1, guild_canon_price 1, plan_evidence 1, schema 14, time_cap 1, guild_payout 1, quest 1, regard_holder 1, time_authority 4, population 16, creature_continuity 21, world_rule 2, party_decision 4, thread_change 16, plan_place 2, regard_evidence 9, standpoint_evidence 2, pc_inventory 1, engine_owned_combat 1, scene_context 2, knowledge_source 2, no_go 1, passage 1, engine_owned_fact 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 30/80 Erstantworten ungültig (37.5 %); 31 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 78 | 1 | 1.4 s | 3.1 s | 14551 | 12800 | 108 | 54 | stop 78 | 0 |
| board | 2 | 1 | 7.1 s | 8.6 s | 3812 | 3072 | 925 | 138 | stop 2 | 0 |
| narrator | 67 | 0 | 5.3 s | 7.9 s | 13460 | 8960 | 564 | 87 | stop 67 | 0 |
| extract | 70 | 3 | 6.1 s | 10.4 s | 16665 | 13568 | 907 | 487 | stop 69, length 1 | 0 |
| other | 2 | 0 | 2.2 s | 2.6 s | 328 | 0 | 66 | 38 | stop 2 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 28:38 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 29.6 s) | 1:03 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 21:14 min — Median 16.3 s, p90 23.9 s, max 35.8 s |
| 80 Züge, Spieler-Entscheidung | 2:59 min — Median 1.7 s, 31 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:16 min / 0:14 min / 6:29 min / 7:47 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 18.2 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 12:07 min, 80 Züge ≈ 24:13 min (ohne Einrichtung) |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (428 Dateien, Größe und Zeit): unverändert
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
