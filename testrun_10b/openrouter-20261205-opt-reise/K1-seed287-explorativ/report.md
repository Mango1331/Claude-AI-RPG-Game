# Avereth Live-Test 20261205-001505Z-travel_abc2

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** rogue (rogue.razor_cut, rogue.evasive_step) · Regelstand 2 (Warrior, Mage, Rogue)
- **Ziel-Dungeon:** Old Crown Catacombs, Ebene 1 (Vertrag quest.clear_old_crown_catacombs_level_1)
- **Leitfaden:** travel_abc2 („A / C-offen / C-modified — natural long play: getting around, places, people, dungeons“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8791, Temperatur 0.8), Stil: curious adventurer: likes to see new streets, buildings, roads and wild places, talks to the people he meets, takes up small jobs and leads that promise something interesting, goes back to places and people that were useful or friendly, keeps actions short and concrete
- **Züge:** 160 · **Dauer:** 51:24 min · **LLM-Aufrufe der Engine/des Erzählers:** 464
- **Beobachtete Abdeckung:** 34 unterschiedliche gebuchte Reiseziele · 3 Kämpfe · 1 Verkäufe (2 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 33
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.285 |
| Git | 53b5b8c5cc38 (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8123, Start 16.0 s |
| Browser | chrome 158.0.8127.36 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8791/r/K-s287/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8791/r/K-s287/api/v1/models: 438 Modell(e) (qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview:free, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, mistralai/devstral-2512, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, mistralai/mistral-saba, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, mistralai/mistral-large-2407, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, anthracite-org/magnum-v4-72b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, mistralai/mixtral-8x22b-instruct, mistralai/mistral-large, openai/gpt-3.5-turbo-0613, openai/gpt-3.5-turbo-16k, mancer/weaver, undi95/remm-slerp-l2-13b, gryphe/mythomax-l2-13b, openai/gpt-4, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.14 aus diesem Build (Profil verknüpft „Avereth World Lore v0.14“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261205-001505Z-travel_abc2“, Seed 287 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| open_run_duration | ja | ✔ | 160 | 320 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose the Rogue base class. | Engine (Menü/Rückfrage) | creation_complete | Start character creation as Rogue | public roadside verge outside Alderwatch | 80/60 | 3.0 s |
| 2 | I pick Razor Cut and Evasive Step. | Engine (Menü/Rückfrage) | creation_complete | Finish creation | public roadside verge outside Alderwatch | 80/60 | 2.7 s |
| 3 | I walk into Alderwatch and look for a market or someone to talk to. | Erzähler | open_run_duration | Enter town and explore | Alderwatch market square | 80/60 | 14.9 s |
| 4 | Just looking for now. But I'll be hunting outside the walls soon — where would I sell wolf pelts, and where's the Guild hall from here? | Erzähler | open_run_duration | Talk to the merchant, ask about selling loot and Guild directions | Alderwatch market square | 80/60 | 13.6 s |
| 5 | I thank the old man and head for the Guild hall: one street north, one west. | Erzähler | open_run_duration | Find the Guild hall and look at contracts | Adventurers' Guild hall, Alderwatch | 80/60 | 9.1 s |
| 6 | I step inside and look for the contract board. | Erzähler | open_run_duration | Find the Guild contract board | Adventurers' Guild hall, Alderwatch | 80/60 | 17.3 s |
| 7 | I take the feral dog cull contract from the board and accept it at the clerk's counter. | Erzähler | open_run_duration | Sign a beginner contract | Adventurers' Guild hall, Alderwatch | 80/60 | 13.9 s |
| 8 | I put the slip back on the board and tell the clerk: "I'll register." I hand her two silver and sign the book. | Erzähler | open_run_duration | Register with the Guild for 2 silver | Adventurers' Guild hall, Alderwatch | 80/60 | 9.6 s |
| 9 | I turn back to the board and take the feral dog cull slip to the clerk to have it stamped and made active. | Erzähler | open_run_duration | Accept the feral dog contract now that I'm registered | Adventurers' Guild hall, Alderwatch | 80/60 | 9.6 s |
| 10 | I thank the clerk and head out of the Guild hall toward the west-facing gate, past the market lorry ground. | Erzähler | open_run_duration | Travel toward the feral dog verge | market lorry ground | 80/60 | 12.9 s |
| 11 | "Out," I say to the warden. "I'm after the feral dog that's been worrying the market stallholders — which way's the verge?" | Erzähler | open_run_duration | Ask the gate warden for directions to the verge and leave through the west gate | market lorry ground | 80/60 | 7.6 s |
| 12 | I thank the warden and walk out through the western arch, taking the right, low road along the verge toward the hedge, watching the long gra… | Erzähler | open_run_duration | Travel along the verge to hunt the feral dog | public roadside verge outside Alderwatch | 80/60 | 15.9 s |
| 13 | "Show me the trampled patch and where it went this morning," I tell the boy, then move down the verge along the ditch side, dagger out, watc… | Erzähler | open_run_duration | Get the boy's lead and hunt the dog along the ditch | public roadside verge outside Alderwatch | 80/60 | 20.3 s |
| 14 | I cross to the dark gap in the hedge roots where the ditch runs under, dagger out, and peer and sniff along the ditch mouth for the dog or f… | Erzähler | open_run_duration | Search the ditch gap under the hedge where the boy says the dog dens | hedge-root gap at the ditch mouth | 80/60 | 15.5 s |
| 15 | I call back to the boy to stay at the fork and keep clear, then take stance at the gap mouth and thrust my dagger at the dog if it comes at … | Engine (Menü/Rückfrage) | open_run_duration | Fight the feral dog at the ditch mouth, boy safe behind | hedge-root gap at the ditch mouth | 80/60 | 5.0 s |
| 16 | I step four paces into the gap and thrust my dagger at the big grey-brown dog in the hollow, keeping between it and the mouth. | Engine (Menü/Rückfrage) | open_run_duration | Engage the feral dog inside the ditch gap so it becomes a valid combat target | hedge-root gap at the ditch mouth | 80/60 | 22.8 s |
| 17 | Basic Attack — I thrust my dagger at the feral dog in the hollow. | Engine (Menü/Rückfrage) | open_run_duration | Engage the feral dog with Basic Attack as the System requested | hedge-root gap at the ditch mouth | 80/60 | 4.5 s |
| 18 | I step back out of the gap and look around the ditch mouth and the nettles for any sight of the dog. | Erzähler | open_run_duration | Check whether the dog is actually here | public roadside verge outside Alderwatch | 80/60 | 19.1 s |
| 19 | I follow the verge toward the cart road where the dog went, keeping low and watching the ruts. | Erzähler | open_run_duration | Chase the dog toward the cart road | roadside verge outside Alderwatch | 80/60 | 13.1 s |
| 20 | I creep along the hedge cover toward the dog, dagger ready, and attack it from behind when I get close enough. | Engine (Menü/Rückfrage) | open_run_duration | Close in on the now-targetable feral dog and ambush it | roadside verge outside Alderwatch | 80/60 | 6.0 s |
| 21 | I creep closer along the hedge cover toward the dog. | Erzähler | open_run_duration | Close in while it hasn't marked me, then strike next turn | roadside verge outside Alderwatch | 80/60 | 8.2 s |
| 22 | I rush the last few feet and drive my dagger into the dog's flank from behind. | Erzähler | open_run_duration | Ambush the unaware feral dog before it can mark me | roadside verge outside Alderwatch | 80/60 | 9.5 s |
| 23 | 'Good scouting, that. Which way to Costerman, and is the Guild hall in Alderwatch where I turn this in?' I ask the boy, skinning knife ready… | Erzähler | open_run_duration | Ask the boy where Costerman is and confirm turn-in location | roadside verge outside Alderwatch | 80/60 | 14.9 s |
| 24 | I head up the low road toward Alderwatch and, once inside the walls, enter the big stone Guild hall by the market with the crossed swords to… | Erzähler | open_run_duration | Travel to the Guild hall and turn in the quest | Adventurers' Guild hall, Alderwatch | 80/60 | 9.6 s |
| 25 | #assign VIT 2 DEX 3 | System (Befehl) | open_run_duration | Spend free stat points | Adventurers' Guild hall, Alderwatch | 80/60 | 2.8 s |
| 26 | #assign VIT 2 AGI 3 | System (Befehl) | open_run_duration | Spend free stat points with correct stat names | Adventurers' Guild hall, Alderwatch | 80/60 | 3.0 s |
| 27 | I walk over to the board and read the posted contracts. | Erzähler | open_run_duration | Find a new Guild contract | Adventurers' Guild hall, Alderwatch | 80/60 | 11.3 s |
| 28 | I take the ledger contract slip and accept it, then head out the Guild hall to search the roadside verge for it. | Erzähler | open_run_duration | Take the easy nearby quest and search for the ledger | public roadside verge outside Alderwatch | 80/60 | 12.1 s |
| 29 | I walk the verge toward the fork, checking the ditch-side grass and cart-ruts, then peer into the dark gap in the hedge roots where the ditc… | Erzähler | open_run_duration | Search the verge and ditch gap for the ledger | hedge-root gap at the ditch mouth | 80/60 | 10.5 s |
| 30 | I squeeze into the hedge-root gap and crawl along the ditch tunnel past the bend, looking for the ledger. | Erzähler | open_run_duration | Search the ditch tunnel for the ledger | ditch tunnel past the bend | 80/60 | 15.8 s |
| 31 | I search the widened hollow and the wallow silt for the brass-bound ledger, keeping an ear out for whatever made that print. | Erzähler | open_run_duration | Search the tunnel hollow for the ledger | ditch tunnel past the bend | 80/60 | 9.5 s |
| 32 | I crawl on through the narrowed tunnel toward the daylight gap, checking the wet stones and silt along the way for the ledger. | Erzähler | open_run_duration | Continue searching the tunnel toward the second opening for the ledger | grassy run at the ditch mouth | 80/60 | 10.2 s |
| 33 | I wade over to the willow pool and search the shallows under it for anything brass or leather. | Erzähler | open_run_duration | Continue the ledger search at the willow pool | grassy run at the ditch mouth | 80/60 | 7.5 s |
| 34 | I follow the grassy run down to the plank footbridge and search the bank and planks nearby for the ledger. | Erzähler | open_run_duration | Continue the ledger search at the footbridge | plank footbridge at the ditch | 80/60 | 7.8 s |
| 35 | I walk onto the plank footbridge and search the planks and rail for the ledger. | Erzähler | open_run_duration | Search the footbridge planks for the ledger | plank footbridge at the ditch | 80/60 | 8.0 s |
| 36 | I climb the cart track through the hedge gap toward the low road and search the grassy verge alongside it for the ledger. | Erzähler | open_run_duration | Search the roadside verge, the quest's stated search location | grassy run at the ditch mouth | 80/60 | 13.3 s |
| 37 | I walk up the cart track to the low road and search the public verge along it for the ledger. | Erzähler | open_run_duration | Search the roadside verge — the quest's stated search location | public roadside verge outside Alderwatch | 80/60 | 7.4 s |
| 38 | I search the public verge now, kneeling and working my hands through the long grass along the ditch-side edge. | Erzähler | open_run_duration | Perform the ledger search on the verge now that arrival is done | public roadside verge outside Alderwatch | 80/60 | 8.9 s |
| 39 | I follow the hedge line to the dark gap where the ditch runs under the roots and look into it for the dog's den. | Erzähler | open_run_duration | Follow the feral dog lead to the den under the hedge | hedge-root gap at the ditch mouth | 80/60 | 8.4 s |
| 40 | I lean and peer into the dark tunnel under the roots, looking for the dog's den or the ledger. | Erzähler | open_run_duration | Search the den gap for the ledger | hedge-root gap at the ditch mouth | 80/60 | 8.8 s |
| 41 | I reach into the tunnel mouth and take the brass-bound tally ledger. | Erzähler | open_run_duration | Recover the quest ledger | hedge-root gap at the ditch mouth | 80/60 | 14.0 s |
| 42 | I walk back up the low road to the arch and make for the Guild hall to turn in the ledger. | Erzähler | open_run_duration | Turn in the recovered ledger at the Guild hall | Adventurers' Guild hall, Alderwatch | 80/60 | 13.0 s |
| 43 | "Show me the board, please — what fresh work is on it for a novice?" | Erzähler | open_run_duration | Look at the fresh contracts on the Guild board | Adventurers' Guild hall, Alderwatch | 80/60 | 7.3 s |
| 44 | "The catacombs job, please — stamp me onto that one." | Erzähler | open_run_duration | Accept the Old Crown Catacombs Level 1 clearing contract | Adventurers' Guild hall, Alderwatch | 80/60 | 7.0 s |
| 45 | "I, Alaric, take the contract to clear Old Crown Catacombs, level 1. Say it plain and stamp it." | Erzähler | open_run_duration | Accept the catacombs contract on the record | Adventurers' Guild hall, Alderwatch | 80/60 | 9.3 s |
| 46 | I take the stamped slip and tuck it away. "Thanks — is there a cheap bed nearby for the night?" | Erzähler | open_run_duration | Ask the clerk about lodging | Adventurers' Guild hall, Alderwatch | 80/60 | 10.2 s |
| 47 | "Thanks — I'll find my straw. The Dripping Eave it is, before nine bells. And the chandler's first for candles." | Erzähler | open_run_duration | Buy candles at the chandler's, then get lodging at the Dripping Eave | the chandler's shop | 80/60 | 12.5 s |
| 48 | "Bundle and flint, then — three copper." I count out the coins and take the tapers and flint. |  | open_run_duration | Buy candles and flint for 3 cp | the chandler's shop | 80/60 | 12.9 s |
| 49 | "I'll take the tallow bundle and a flint, three copper all told." I pay and take them. | Erzähler | open_run_duration | Buy candles and flint for 3 cp | the chandler's shop | 80/60 | 14.2 s |
| 50 | "One copper for the flint and striker, done." I pay the copper and take the flint. | Engine (Menü/Rückfrage) | open_run_duration | Buy the flint and striker for 1 cp | the chandler's shop | 80/60 | 8.3 s |
| 51 | I buy the flint and steel striker from the chandler for one copper, as he offered. | Erzähler | open_run_duration | Complete the flint purchase with a clarified offer | the chandler's shop | 80/60 | 10.1 s |
| 52 | I head out and follow Cordwainer's Row to the Dripping Eave, looking for the door with the candle-carved lintel. | Erzähler | open_run_duration | Travel to the Dripping Eave for lodging | the Dripping Eave | 80/60 | 8.3 s |
| 53 | I go inside the Dripping Eave and ask about a room for the night. | Erzähler | open_run_duration | Get lodging at the Dripping Eave | the Dripping Eave | 80/60 | 9.7 s |
| 54 | "Two copper for the bed, and I'll take the bread and a beer too. I'll pay five copper all told." | Erzähler | open_run_duration | Pay for lodging, food, and a beer | the Dripping Eave | 80/60 | 13.2 s |
| 55 | "Bread with dripping and the beer for two copper, then — that's two copper all told." I pay and take them. | Erzähler | open_run_duration | Complete the unpaid bread and beer purchase at the innkeeper's corrected price | the Dripping Eave | 80/60 | 15.9 s |
| 56 | "Three copper for the bread and beer, done." I pay and take them. | Erzähler | open_run_duration | Buy bread and beer at her corrected price | the Dripping Eave | 80/60 | 8.0 s |
| 57 | I eat the bread and drink the beer by the fire, then head up the back stair and sleep until morning. | Erzähler | open_run_duration | Recover overnight at the Dripping Eave | back stair room | 95/60 | 16.9 s |
| 58 | I come down the back stair, take a bowl of the porridge for a copper and ask the landwife what day work gossip she has. | Erzähler | open_run_duration | Breakfast and hear leads at the Dripping Eave | the Dripping Eave | 95/60 | 27.5 s |
| 59 | "One copper for the porridge and bread, done." I pay, eat, then head to the Guild hall to check the Old Crown catacombs posting. | Erzähler |  | Breakfast properly and check the catacombs contract | Adventurers' Guild hall, Alderwatch | 95/60 | 12.4 s |
| 60 | "Asking after the road. I'm set on the catacombs clear today — anything I should know about the way or the first level before I go?" | Erzähler | open_run_duration | Get details before heading to the catacombs | Adventurers' Guild hall, Alderwatch | 95/60 | 12.6 s |
| 61 | I thank the clerk and head out the west gate onto the low road along the river, watching for the boundary stone with the temple's mark where… | Erzähler | open_run_duration | Travel toward the Old Crown catacombs | Old Crown Catacombs | 95/60 | 20.3 s |
| 62 | I greet the warden and the labourer and mention I'm the Guild man for the cull, then say I'm going down level one and ask if they've seen an… | Erzähler | open_run_duration | Talk to wardens before entering | Old Crown Catacombs | 95/60 | 17.1 s |
| 63 | I enter the dungeon, minding the warden's warning about the cracked third step. | Erzähler | open_run_duration | Enter catacombs level 1 | part 1 of level 1 | 95/60 | 16.4 s |
| 64 | I move carefully down the corridor past the broken alcove, keeping an eye on the ochre hand sigil and the darkened stretch ahead. | Erzähler | open_run_duration | Explore level 1 toward the cull targets | part 2 of level 1 | 95/60 | 12.3 s |
| 65 | I draw my dagger and strike at Restless Skeleton A, keeping the doorway at my back. | Erzähler | open_run_duration | Fight the two skeletons at the gallery doorway | part 2 of level 1 | 95/60 | 10.6 s |
| 66 | I step forward into the gallery to engage Restless Skeleton A and strike with my dagger. | Engine (Menü/Rückfrage) | open_run_duration | Close to melee range and attack the lead skeleton | part 2 of level 1 | 95/60 | 4.7 s |
| 67 | Basic Attack. I step forward to engage Restless Skeleton A and strike it with my dagger. | Erzähler | open_run_duration | Clarify skill choice and attack skeleton A | part 2 of level 1 | 78/60 | 10.3 s |
| 68 | Razor Cut at Restless Skeleton A. | Erzähler | open_run_duration | Finish the wounded skeleton with the stronger attack | part 2 of level 1 | 71/60 | 9.4 s |
| 69 | Razor Cut at Restless Skeleton B. | Erzähler | open_run_duration | Finish the last skeleton | part 2 of level 1 | 64/60 | 8.9 s |
| 70 | Basic Attack on Restless Skeleton B to finish it. | Erzähler | open_run_duration | Finish the last skeleton with a basic attack | part 2 of level 1 | 64/60 | 9.2 s |
| 71 | I spend the stat points on my fighting edge, then take the rusted knife. #assign STR 3 VIT 2 | Erzähler | open_run_duration | Assign level-up stats and grab the dropped knife before pressing on | part 2 of level 1 | 64/60 | 10.7 s |
| 72 | I press on along the corridor toward the ochre hand sigil, watching the dust for more bare-foot tracks as I go. | Erzähler | open_run_duration | Explore deeper into the catacombs | part 3 of level 1 | 64/60 | 13.8 s |
| 73 | I pick up the iron box and open the lid to see what's inside. | Erzähler | open_run_duration | Loot the hidden iron box | part 3 of level 1 | 64/60 | 13.2 s |
| 74 | I take the clay lamp and the oilcloth from the altar, then head for the rubble-choked doorway on the far side. | Erzähler | open_run_duration | Loot altar and continue deeper | part 3 of level 1 | 64/60 | 13.1 s |
| 75 | I pick up the fused candle stubs and the child's whistle, then climb over the rubble-choked doorway to the far side. | Erzähler | open_run_duration | Loot remaining items and push past the rubble | part 3 of level 1 | 64/60 | 9.8 s |
| 76 | I dig the child's whistle out from under the slab's edge, then step back from the pile and try the rubble climb again, testing each slab bef… | Erzähler | open_run_duration | Retrieve the whistle and clear the loose blocks before a safer second climb attempt | part 3 of level 1 | 64/60 | 14.0 s |
| 77 | I pick up the child's clay whistle from the ground, then advance down the passage toward the distant scraping sound. | Erzähler | open_run_duration | Loot the whistle and continue deeper into the catacombs | part 4 of level 1 | 64/60 | 11.8 s |
| 78 | I back away from the gallery as quietly as I can and retreat through the passage toward the rubble doorway in part 3. | Erzähler | open_run_duration | Step away from a MEDIUM guardian too strong to fight, regroup in part 3 | part 3 of level 1 | 64/60 | 10.1 s |
| 79 | I head back through part 2 and climb the stair up out of the catacombs. | Erzähler | open_run_duration | Leave the dungeon to regroup above | Old Crown Catacombs | 64/60 | 12.8 s |
| 80 | "There's a tall armored skeleton standing guard in a gallery deeper down — too strong for me. I'm leaving for now," I say to the warden. | Erzähler | open_run_duration | Report the warden's findings to the temple warden and leave | Old Crown Catacombs | 64/60 | 14.5 s |
| 81 | "I'll ride with you to the village — and I killed the feral dog this morning that's been plaguing the costerman; worth telling him too." | Erzähler | open_run_duration | Accept the ride to the village and mention the dog lead | the coster's village | 64/60 | 22.0 s |
| 82 | I step into the tavern and look for the costerman. "Your spring's ended — I killed the feral dog this morning." | Erzähler | open_run_duration | Report the dog's death to the costerman | the village green by the market frame | 64/60 | 19.8 s |
| 83 | I step between the two men with my palms open. "Easy — this can be counted same as it was counted before. Minded to settle it over a drink r… | Erzähler | open_run_duration | Defuse the quarrel, then reach the costerman | the village green by the market frame | 64/60 | 15.6 s |
| 84 | "Mine, then — one round for the pair of you, and the stakes can start over fair at the sawmill tomorrow." I fish out a coin for the first ro… | Erzähler | open_run_duration | Buy the peace-making round and reach the costerman | the Dripping Eave | 64/60 | 40.5 s |
| 85 | "One round for the pair of them — bitter for the sawdust man, small beer for the coster, on my coin. What's the total for exactly that?" I t… | Erzähler | open_run_duration | Buy the promised round and report the dog to the costerman | the Dripping Eave | 64/60 | 25.0 s |
| 86 | "Pour yourself the small beer on me — a copper, if that's your price. Then walk the rail with me and see what's dead. | Erzähler | open_run_duration | Buy Cole's small beer at a named price and lead him to the dead dog | the fish rail near end | 64/60 | 36.5 s |
| 87 | I lead him to the feral dog's carcass lying by the rail and let him see it for himself. | Erzähler | open_run_duration | Show Cole the dead gray devil | the fish rail near end | 64/60 | 21.7 s |
| 88 | "The small beer while I stay, then — and point me at whatever morning work you'd give a handy hand, since I like knowing a place." | Erzähler | open_run_duration | Name the reckoning: rail's small beer plus a day's work offer | the fish rail near end | 64/60 | 15.4 s |
| 89 | "Show me where it came up the bank, then — a devil's trail's worth knowing. And I'll see you at first light for the straps." | Erzähler | open_run_duration | Ask Cole to show the devil's trail and confirm the morning work | gorse bank above the fish rail | 64/60 | 22.6 s |
| 90 | I shake Cole's hand and follow the trail up through the gorse channel toward the blackthorn to see where it leads. | Erzähler | open_run_duration | Explore the devil's trail past the bank | gray devil's den under the blackthorn | 64/60 | 18.3 s |
| 91 | I follow the inland trail a little way over the hilltop to see what it leads toward, then turn back toward the smokehouse yard before the li… | Erzähler | open_run_duration | Explore the devil's trail inland, then head back toward Cole's yard | Costerman's hut and smoke-houses | 64/60 | 15.5 s |
| 92 | "A small beer on Cole's reckoning, when you're free to pour it," I say to the flour woman, and wait out of her way. | Erzähler | open_run_duration | Claim Cole's promised free small beer at the smokehouse | Costerman's hut and smoke-houses | 64/60 | 14.9 s |
| 93 | I take the mug and settle on the bench to drink, and ask her about the Old Crown Catacombs — what the village makes of them. | Erzähler | open_run_duration | Drink the beer and ask about the Catacombs | Costerman's hut and smoke-houses | 64/60 | 12.8 s |
| 94 | I finish the mug, thank her, and linger by the bench until the duck-and-cover rings, then head for the Eave for supper. | Erzähler | open_run_duration | Wait for supper time and go eat at the Eave | Costerman's hut and smoke-houses | 64/60 | 14.2 s |
| 95 | I leave the smoke-house and walk to the Dripping Eave; when I arrive, I pay the copper for the bowl and take supper there. |  | open_run_duration | Reach the Eave and eat supper | Costerman's hut and smoke-houses | 64/60 | 10.4 s |
| 96 | I take the stool she pointed at, hand her the copper for the bowl, and eat my supper with some of the burnt bread. |  | open_run_duration | Get supper at the Eave | Costerman's hut and smoke-houses | 64/60 | 9.1 s |
| 97 | I take the stool she pointed at and hand her a copper for the bowl of supper. | Erzähler | open_run_duration | Get supper at the Eave, rephrased after two planner failures | Costerman's hut and smoke-houses | 64/60 | 14.3 s |
| 98 | #pay dec.pay.t86.2 | System (Befehl) | open_run_duration | Pay for the bowl of supper | Costerman's hut and smoke-houses | 64/60 | 4.0 s |
| 99 | I eat the fish-and-onions supper with the burnt bread. | Erzähler | open_run_duration | Eat the paid-for supper | Costerman's hut and smoke-houses | 64/60 | 20.9 s |
| 100 | I tell the woman I'd like a bed under a roof tonight, and ask what the loft costs. | Erzähler |  | Secure lodging before the rain fills the loft | Costerman's hut and smoke-houses | 64/60 | 10.6 s |
| 101 | I take the loft for the night and pay her two coppers. | Erzähler | open_run_duration | Secure the loft bed before it fills | Costerman's hut and smoke-houses | 64/60 | 11.0 s |
| 102 | I climb the ladder into the loft over the smoke-room, take the dry side of the tick, and sleep until morning. | Erzähler | open_run_duration | Sleep in the paid loft despite the HUD discrepancy | loft over the smoke-room | 64/60 | 19.9 s |
| 103 | I sleep in the loft tick until morning. | Erzähler | open_run_duration | Complete the pending sleep until the engine confirms morning | loft over the smoke-room | 100/60 | 14.1 s |
| 104 | I climb down, buy the porridge and fish for a copper, and eat it while I look out at the torn-up trail toward the ditch mouth. | Erzähler | open_run_duration | Breakfast and check the morning lead | Costerman's hut and smoke-houses | 100/60 | 23.0 s |
| 105 | I follow the flattened grass to the hedge-root gap and look for fresh sign at the ditch mouth. | Erzähler | open_run_duration | Track the big night visitor | hedge-root gap at the ditch mouth | 100/60 | 18.5 s |
| 106 | I take the wet tally ledger from the ditch mud. | Erzähler | open_run_duration | Recover the lost ledger for the tally-book reward | hedge-root gap at the ditch mouth | 100/60 | 15.1 s |
| 107 | I carry the wet tally ledger over to the costerman and hand it back to him. | Erzähler | open_run_duration | Return the recovered ledger to its owner | hedge-root gap at the ditch mouth | 100/60 | 37.3 s |
| 108 | "Cole — I'll take the coin for the kill. And I've found its den: that root tunnel at the ditch mouth. Want me to go after it?" | Erzähler | open_run_duration | Name the reward and offer to hunt the ditch beast | hedge-root gap at the ditch mouth | 100/60 | 20.3 s |
| 109 | I shake on it. "Fifteen, with ears or head. I'll go in the root tunnel now — stand clear of the mouth." | Erzähler | open_run_duration | Accept the hunt offer and head into the ditch beast's den | gray devil's den under the blackthorn | 100/60 | 25.6 s |
| 110 | I draw my dagger, crouch, and wade into the root tunnel through the shin-deep black water. | Erzähler | open_run_duration | Enter the ditch beast's den | root tunnel under the blackthorn bank | 100/60 | 20.6 s |
| 111 | I freeze at the wallow and listen toward the bend — then feel along the tunnel wall for the crack of light where the roots thin, ready to sl… | Erzähler |  | Scout the beast from cover before choosing to press on | root tunnel under the blackthorn bank | 100/60 | 18.2 s |
| 112 | I climb up through the dead root's crack onto the flat grass on Cole's side, dagger ready — better to meet the beast in daylight than in its… | Erzähler | open_run_duration | Exit the tunnel to fight the beast on open ground | gray devil's den under the blackthorn | 100/60 | 15.7 s |
| 113 | I back off a few paces from the den mouth, stand on the open grass with my dagger up, and wait for the beast to come out. | Erzähler | open_run_duration | Face the beast in daylight | gray devil's den under the blackthorn | 100/60 | 18.5 s |
| 114 | I circle left along the bank to keep open ground between us, and jab at its nearest foreleg when it lunges — one hit, then give ground. | Erzähler | open_run_duration | Open the fight with quick hit-and-run strikes | gray devil's den under the blackthorn | 100/60 | 15.4 s |
| 115 | I charge in at the gray devil, closing the last strides to come inside dagger range. | Erzähler | open_run_duration | Close to ENGAGED so the dagger can reach it | gray devil's den under the blackthorn | 100/60 | 11.1 s |
| 116 | I strike at its near foreleg with my dagger. | Erzähler | open_run_duration | Attack the beast now at ENGAGED range | gray devil's den under the blackthorn | 91/60 | 11.6 s |
| 117 | I twist aside with an Evasive Step and drive the dagger up into its throat as it lunges over me. | Engine (Menü/Rückfrage) | open_run_duration | Evade the biting lunge and counterattack | gray devil's den under the blackthorn | 91/60 | 6.7 s |
| 118 | I use Evasive Step to slip out of the lunge, then Razor Cut into its throat. | Engine (Menü/Rückfrage) | open_run_duration | Clarified attack: evade plus Razor Cut | gray devil's den under the blackthorn | 91/60 | 6.1 s |
| 119 | I drive a Razor Cut into its throat as it lunges over me. | Erzähler | open_run_duration | Attack with Razor Cut, staying ENGAGED | gray devil's den under the blackthorn | 82/60 | 13.5 s |
| 120 | I finish it: a Basic Attack thrust into the wound at its throat. | Erzähler | open_run_duration | Kill the wounded Gray Devil | gray devil's den under the blackthorn | 73/60 | 14.1 s |
| 121 | I finish it — another Basic Attack thrust into the throat wound. | Erzähler | open_run_duration | Kill the Gray Devil at 4 HP | gray devil's den under the blackthorn | 73/60 | 13.4 s |
| 122 | I cut off both of the gray devil's ears as proof, then drag the carcass toward the coster's rail so Cole can see what's dead. | Erzähler | open_run_duration | Collect proof and show Cole the kill to claim the reckoning | the fish rail near end | 73/60 | 20.2 s |
| 123 | "The small beer, then — say until morning. And if you'll still have it, a hand at the rail while I'm here. You were right to have doubts; th… | Erzähler | open_run_duration | Accept Cole's reckoning as beer plus helping hands | the fish rail near end | 73/60 | 15.3 s |
| 124 | "Cole — that den's not empty. Fresh bedding was pressed against the far side of the wallow, and something big was breathing past the bend. T… | Erzähler | open_run_duration | Tell Cole about the sign of another creature in the den and ask about it | the fish rail near end | 73/60 | 16.4 s |
| 125 | "I'll sit with you at the Eave come supper, Cole. But first I want another look at that den — if the second one's gone off to feed, I'd like… | Erzähler | open_run_duration | Rest at the rail, then scout the den for the second creature's sign | the fish rail near end | 73/60 | 19.2 s |
| 126 | I follow the squeeze past the bend a little way, careful, looking for the second beast's trail or a bigger chamber — ready to back out fast … | Erzähler | open_run_duration | Scout deeper toward the second creature | fork past the squeeze in the root tunnel | 73/60 | 16.9 s |
| 127 | I edge a few paces down the right-hand run along the wall, dagger up, then stop and listen — ready to back out fast if anything comes. | Erzähler | open_run_duration | Scout cautiously down the used run and back out | main run going right and down | 73/60 | 21.3 s |
| 128 | I pocket the broken sickle, then back out of the tunnel the way I came — that thing is far bigger than anything I came here to fight. | Erzähler | open_run_duration | Retreat from the den with the found sickle | gorse bank above the fish rail | 73/60 | 19.0 s |
| 129 | I climb down the bank to the fish rail and look for Cole. | Erzähler | open_run_duration | Return to Cole and report the second creature | the fish rail near end | 73/60 | 27.9 s |
| 130 | I'll take the fifteen copper now, Cole. And for the second beast — I'd send for a proper hunter from town; that thing's beyond me. Somebody'… | Erzähler | open_run_duration | Collect payment for the gray devil, recommend a hunter for the big creature, return the fo… | the fish rail near end | 73/60 | 27.4 s |
| 131 | I go with Cole into the hut by the smoke-house and take the fifteen copper he counts out. | Erzähler | open_run_duration | Collect the promised fifteen copper at the costerman's hut | Costerman's hut by the smoke-house | 73/60 | 15.1 s |
| 132 | I sweep the fifteen copper into my palm. | Erzähler | open_run_duration | Take the counted-out payment | Costerman's hut by the smoke-house | 73/60 | 19.1 s |
| 133 | "Then say when it is, Cole — pour me that small beer now, and I'll sit a bit. And when you write to Bucho's boy, mention me for the story sh… | Erzähler | open_run_duration | Take Cole up on his beer offer and share the tale lead | Costerman's hut by the smoke-house | 73/60 | 22.4 s |
| 134 | I take the tankard, sit on the bench, and drink. "Good beer, Cole. You've earned a long story out of this one." | Erzähler | open_run_duration | Drink the beer and settle in | Costerman's hut by the smoke-house | 73/60 | 14.7 s |
| 135 | I set down the tankard and start at the dog throw. "Dusklight, the whole ditch in shadow — I judged the throw by feel more than sight. It bi… | Erzähler | open_run_duration | Tell Cole the story of the dog throw | Costerman's hut by the smoke-house | 73/60 | 15.4 s |
| 136 | I finish the tankard, then say, "The bed of it — a rotten stick-hive, bones of rats and a red eel-skin, nothing more. I'll take the tankard … | Erzähler | open_run_duration | Wrap up the visit, ask the way to the Dripping Eave, plan the evening return | Costerman's hut by the smoke-house | 73/60 | 19.4 s |
| 137 | I pick up the poured tankard, thank Cole for the seat by the fire, and set out for the Dripping Eave — out the gate, down the cartway past t… | Erzähler | open_run_duration | Take the beer and head for the Dripping Eave | supper at the Dripping Eave | 73/60 | 17.1 s |
| 138 | I claim the corner seat by the fire and tell the server, "Both, if you'll be patient — supper now, and I'll have the tale to tell when the r… | Erzähler | open_run_duration | Take the teller's seat, order supper | supper at the Dripping Eave | 73/60 | 12.5 s |
| 139 | "The pot, then — eel-and-barley, two copper. I'll take it here in the teller's seat and save the tale for when the room fills." | Erzähler | open_run_duration | Order the cheap pot supper at the named price | supper at the Dripping Eave | 73/60 | 11.2 s |
| 140 | I eat the supper in the warm settle, then when the room begins to fill, I catch the server's eye and say, "This pot's better than the tale w… | Erzähler | open_run_duration | Eat, then tell the promised tale as the second sitting fills | supper at the Dripping Eave | 73/60 | 18.3 s |
| 141 | I eat the smoked eel now the tale's done, then call over to the room, "If someone fed that dog, the feeding stops the night after next — tha… | Erzähler | open_run_duration | Finish supper, seed the mystery and sell the fangs in the room | supper at the Dripping Eave | 73/60 | 15.0 s |
| 142 | "Two copper for the fangs," I call across to the smokehouse hand. "Come and look at them first." | Erzähler |  | Name a fang price and invite inspection | supper at the Dripping Eave | 73/60 | 14.6 s |
| 143 | I lean over to Tam and ask, "The red eel came out of a barrel — the trestle-house buys theirs off the river carts on Thursday. Anyone out th… | Erzähler | open_run_duration | Question Tam about the trestle-house eel lead | supper at the Dripping Eave | 73/60 | 13.2 s |
| 144 | I push a copper across the table to Tam. "The mill man — where does he drink, and when's the next cart Thursday?" | Erzähler | open_run_duration | Buy one more lead from Tam about the mill man and Thursday carts | supper at the Dripping Eave | 73/60 | 16.7 s |
| 145 | #pay dec.pay.t130.1 | System (Befehl) | open_run_duration | Pay Tam the agreed copper for the mill man lead | supper at the Dripping Eave | 73/60 | 4.7 s |
| 146 | I finish my drink and head out to the Bridge Ends to find the mill man before the lamp's lit. | Erzähler | open_run_duration | Follow the mill man lead at the Bridge Ends | the Bridge Ends | 73/60 | 18.7 s |
| 147 | I sit down across from the mill man. "Evening. Mind if I buy you a pint, friend?" | Erzähler | open_run_duration | Approach the mill man at the Bridge Ends | the Bridge Ends | 73/60 | 14.0 s |
| 148 | "The pint's for a word about the Thursday eel carts," I say. "Who buys them off the river, and who takes delivery?" | Erzähler | open_run_duration | Ask the mill man about Thursday eel carts | the Bridge Ends | 73/60 | 17.2 s |
| 149 | "One sharper question then: does that ditch run past Hartle's yard too, or only the smokehouse? And who'd know the cart's hour down to the m… | Erzähler | open_run_duration | Ask the mill man a sharper question about the ditch and cart timing | the Bridge Ends | 73/60 | 16.0 s |
| 150 | I pay the boy for both pints and head out the door toward Hartle's yard to see what the shouting is about. | Erzähler | open_run_duration | Wrap up the mill man conversation and investigate the commotion at Hartle's yard | Hartle's yard | 73/60 | 18.9 s |
| 151 | I hold out the red eel-skin. "Third eel of mine, third bite of that ditch — this one they dropped. Somebody's feeding your thief, Cole. Who … | Erzähler | open_run_duration | Show Cole the eel-skin and ask the key question | Hartle's yard | 73/60 | 21.2 s |
| 152 | I ask the gate at large: "So who does the path see every Thursday, plain out — the carter, the cook's girl, who else walks it regular?" | Erzähler | open_run_duration | Ask the crowd who regularly walks the ditch path on Thursdays | Hartle's yard | 73/60 | 25.4 s |
| 153 | "Then the plain out is Tam — and the way to be sure is to catch him at it. Cole, let me sit the walk Thursday evening and watch who feeds th… | Erzähler | open_run_duration | Propose staking out the ditch path to catch the feeder | Hartle's yard | 73/60 | 19.1 s |
| 154 | "Then I'll come to the Eave with you now and tell it plain over the fire — and you can show me that spot behind the second trestle on the wa… | Erzähler | open_run_duration | Accept the Eave invitation and settle the watch-spot plan | the Dripping Eave | 73/60 | 21.2 s |
| 155 | I take the teller's seat and tell the room the plain truth: the den beast was eel-fed, the ledger's wet from the ditch, and Tam's the one th… | Erzähler | open_run_duration | Tell the tale plainly at the Eave | the Dripping Eave | 73/60 | 28.2 s |
| 156 | I raise the small beer to Cole and ask him to send his boy tomorrow to show me the trestle spot myself, since I'd rather see it by daylight … | Erzähler | open_run_duration | Settle the watch arrangement and enjoy the fire | the Dripping Eave | 73/60 | 17.4 s |
| 157 | I finish the beer, thank Cole and Ren, and ask the serving woman if the Eave has a bed for the night — I'll want to be fresh for first light… | Erzähler | open_run_duration | Get lodging at the Eave and rest before the morning trestle walk | the Dripping Eave | 73/60 | 21.3 s |
| 158 | "Yes to both — the bed at two and the fish at two, four coppers the lot," and I pay her if I have it. |  | open_run_duration | Buy supper and lodging at the Eave | the Dripping Eave | 73/60 | 8.9 s |
| 159 | "I'll take the bed at two coppers and the fish supper at two — four coppers the lot," I tell the serving woman and pay her. |  | open_run_duration | Buy supper and lodging at the Eave | the Dripping Eave | 73/60 | 12.6 s |
| 160 | "The bed and the fish supper both, four coppers the lot — here's the coin," and I hand her four coppers. | Erzähler | open_run_duration | Buy supper and lodging at the Eave | the Dripping Eave | 73/60 | 28.6 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 9 (notiert vor Zug 10): Contract accepted properly after registration: dog cull is now active (0/1).
- zu Zug 10 (notiert vor Zug 11): Contract is active and travel to the verge is under way; clerk confirmed reward is paid at the Guild hall.
- zu Zug 15 (notiert vor Zug 16): Attack failed because the feral dog was not yet a targetable actor; narrator shows it four paces inside the gap. Trying to engage it in place.
- zu Zug 17 (notiert vor Zug 18): System twice says no targetable actor in the scene — the dog may not be present despite the den sign.
- zu Zug 18 (notiert vor Zug 19): System said arrival pending while narrator described the search — the movement was accepted only after the reply.
- zu Zug 25 (notiert vor Zug 26): Stat is AGI, not DEX.
- zu Zug 28 (notiert vor Zug 29): Turn-in confirmed ACTIVE before travel; refusals here are cleanly worded and let me continue.
- zu Zug 29 (notiert vor Zug 30): Refusals here use 'arrival pending' but narration still advances the search each time, so I continue from the described spot.
- zu Zug 30 (notiert vor Zug 31): Ledger still not found; fresh clawed print suggests a large creature dens past the bend.
- zu Zug 35 (notiert vor Zug 36): The quest target says 'public roadside verge outside Alderwatch' — the ditch, pool and bridge searches were failures; following the cart track up to the low road verge now.
- zu Zug 36 (notiert vor Zug 37): Two 'arrival pending' refusals show arrival and search must be split; HUD places me at the grassy run at the ditch mouth, not on the road yet.
- zu Zug 37 (notiert vor Zug 38): Arrival and search are separate steps here; the second refusal was resolved by arriving in its own turn.
- zu Zug 38 (notiert vor Zug 39): Verge search failed 50% vs 6 PER; the ledger may be at the dog's den instead. Heading to the dark root-gap by the ditch.
- zu Zug 42 (notiert vor Zug 43): Quest turned in: +55 cp, wallet 120 cp, XP 190/200. Clerk offered the board with fresh paper.
- zu Zug 45 (notiert vor Zug 46): Engine refused the contract accept as 'already active', but the quest panel shows it ACTIVE — noting the mismatch and treating it as accepted.
- zu Zug 59 (notiert vor Zug 60): The porridge purchase failed again on the coin rule — the copper stayed in my pouch and I left without breakfast. Same innkeeper misunderstanding twice; dropping it per instructions.
- zu Zug 61 (notiert vor Zug 62): Watched on the road by something that vanished at a look — no other trace yet. HUD confirms arrival at the dungeon entrance as narrated.
- zu Zug 66 (notiert vor Zug 67): System required naming the skill for the dagger strike; nothing was rolled last turn.
- zu Zug 70 (notiert vor Zug 71): Clean combat end with explicit loot and a real LEVEL UP panel; no oddities this turn.
- zu Zug 76 (notiert vor Zug 77): Engine rule: a take in a combined action with a movement gets refused as 'shut in'; after the climb succeeded, the whistle now shows as on the ground here and is takeable.
- zu Zug 88 (notiert vor Zug 89): Cole named himself and owes free small beer while I stay; rail work offered for morning.
- zu Zug 93 (notiert vor Zug 94): She named the Catacombs as under the ruined chapel over the west fields; leads also note a feral dog at the smokehouse and Cole's debt.
- zu Zug 94 (notiert vor Zug 95): Narrator put me inside the Eave but the engine said NOT ARRIVED — travelling explicitly now.
- zu Zug 99 (notiert vor Zug 100): HUD still says Costerman's hut while I've been at the Eave all along; lead says Cole's buying tonight.
- zu Zug 101 (notiert vor Zug 102): Engine says 'not arrived — at Costerman's hut' even after the purchase and narration placed me on the loft ladder; HUD location hasn't moved off Costerman's hut.
- zu Zug 102 (notiert vor Zug 103): Engine keeps flagging 'arrival pending' even though the narration already had me in the loft; HUD clock is stuck at Day 2, 17:06 while the narrator says I woke to grey light.
- zu Zug 103 (notiert vor Zug 104): Recovery confirmed (HP/STA full), HUD now agrees I'm at the loft; the 'arrival pending' confusion seems resolved.
- zu Zug 109 (notiert vor Zug 110): Quest panel still shows the new hunt as informal — Cole's fifteen-copper promise appears only in narration/debt notes, not as an active quest.
- zu Zug 110 (notiert vor Zug 111): HUD shows only the informal debt/promise with Cole; the fifteen-copper hunt is still not an active quest. Cole and the boy were left at the yard, but the HUD 'Present' lists nobody — consistent, since they're back up the yard.
- zu Zug 118 (notiert vor Zug 119): Evasive Step would move me out of ENGAGED, so I dropped it and just use Razor Cut.
- zu Zug 123 (notiert vor Zug 124): Work with Cole is done and the beer debt is being honored; the den showed signs of another large occupant, worth mentioning before leaving.
- zu Zug 141 (notiert vor Zug 142): Server tied the feeding date to Thursday eel carts — a lead, not confirmed.
- zu Zug 149 (notiert vor Zug 150): Mill man confirmed the ditch runs past Hartle's back wall to the smokehouse end; the carter himself or the cook's girl would know the cart's exact hour. New commotion at Hartle's yard could be connected to the eel mystery.
- zu Zug 154 (notiert vor Zug 155): Cole corrected the watch date: cart Thursday is two days past the day after tomorrow, not the next one.
- zu Zug 159 (notiert vor Zug 160): Two purchase attempts failed on engine parsing; rephrasing as a plain payment.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t18 | 22 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t58 | 67 | 2 | – | nein | 2 | gewonnen, 180 XP |
| enc.t104 | 116 | 1 | – | nein | 1 | gewonnen, 90 XP |

## Quests

- **Cull the Feral Dog at the Alderwatch Roadside Verge** — active (Zug 9) → completed (Zug 24), READY
  - Aufgabe: Kill 1 feral dog at roadside verge outside Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 feral dog killed at roadside verge outside Alderwatch.
- **Clear Old Crown Catacombs, Level 1** — active (Zug 44), Dungeon loc.old_crown_catacombs Ebene 1
  - Aufgabe: Clear level 1 of Old Crown Catacombs. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Old Crown Catacombs is clear.
- **The Striped Awning's Lost Tally Ledger** — active (Zug 28) → completed (Zug 42)
  - Aufgabe: The agent's brass-bound tally ledger was dropped on the public roadside verge outside Alderwatch; find it there and bring it back to the Guild hall.
  - Endzustand: The brass-bound tally ledger is recovered from the roadside verge and returned to the Guild hall.

## Auffälligkeiten

- Zug 14, Nachricht 28 (extraction_repaired): the extractor's first answer needed a repair
- Zug 16, Nachricht 31 (planner_repaired): the planner's first answer needed a repair
- Zug 20, Nachricht 39 (planner_repaired): the planner's first answer needed a repair
- Zug 35, Nachricht 69 (planner_repaired): the planner's first answer needed a repair
- Zug 48, Nachricht 95 (planner_failed): the planner failed: commands[1] (buy): quote "flint another copper" is not in the message (copy his exact words); buy seq 2: the price words "flint another copper" carry no single amount in his message (quote_not_found);
- Zug 48, Nachricht 95 (planner_repaired): the planner's first answer needed a repair
- Zug 49, Nachricht 97 (planner_repaired): the planner's first answer needed a repair
- Zug 50, Nachricht 99 (planner_repaired): the planner's first answer needed a repair
- Zug 51, Nachricht 101 (planner_repaired): the planner's first answer needed a repair
- Zug 54, Nachricht 107 (planner_repaired): the planner's first answer needed a repair
- Zug 55, Nachricht 109 (planner_repaired): the planner's first answer needed a repair
- Zug 57, Nachricht 113 (planner_repaired): the planner's first answer needed a repair
- Zug 57, Nachricht 114 (extraction_repaired): the extractor's first answer needed a repair
- Zug 58, Nachricht 116 (extraction_repaired): the extractor's first answer needed a repair
- Zug 71, Nachricht 141 (stat_words): the player spent Stat Points in words, not with #assign; nothing was assigned (for review: did the story tell them as done?)
- Zug 72, Nachricht 144 (extraction_repaired): the extractor's first answer needed a repair
- Zug 77, Nachricht 154 (extraction_repaired): the extractor's first answer needed a repair
- Zug 83, Nachricht 166 (extraction_repaired): the extractor's first answer needed a repair
- Zug 86, Nachricht 171 (planner_repaired): the planner's first answer needed a repair
- Zug 86, Nachricht 172 (extraction_repaired): the extractor's first answer needed a repair
- Zug 95, Nachricht 189 (planner_failed): the planner failed: pay seq 2: the money "the copper" continues in his words; quote the complete amount he hands over, or null when he names no complete amount
- Zug 95, Nachricht 189 (planner_repaired): the planner's first answer needed a repair
- Zug 96, Nachricht 191 (planner_failed): the planner failed: pay seq 1: the money "the copper" continues in his words; quote the complete amount he hands over, or null when he names no complete amount
- Zug 96, Nachricht 191 (planner_repaired): the planner's first answer needed a repair
- Zug 108, Nachricht 216 (extraction_repaired): the extractor's first answer needed a repair
- Zug 128, Nachricht 256 (extraction_repaired): the extractor's first answer needed a repair
- Zug 137, Nachricht 274 (extraction_repaired): the extractor's first answer needed a repair
- Zug 144, Nachricht 287 (planner_repaired): the planner's first answer needed a repair
- Zug 158, Nachricht 315 (planner_failed): the planner failed: buy seq 2: the price words "the fish at two" are not a complete amount; quote exactly his one price, or set price_evidence to null
- Zug 158, Nachricht 315 (planner_repaired): the planner's first answer needed a repair
- Zug 159, Nachricht 317 (planner_failed): the planner failed: buy seq 2: the price words "the fish supper at two" are not a complete amount; quote exactly his one price, or set price_evidence to null
- Zug 159, Nachricht 317 (planner_repaired): the planner's first answer needed a repair
- Zug 160, Nachricht 319 (planner_repaired): the planner's first answer needed a repair
- Runner-Hinweis (dem Spieler nicht gezeigt): Rename ChatRenaming chat…
- Spieler: 46× keine gültige JSON-Entscheidung (Züge 4, 6, 8, 10, 13, 23, 24, 25, 32, 34, 39, 42, 46, 47, 48, 49, 55, 59, 61, 64, 66, 74, 75, 76, 78, 79, 86, 87, 90, 91, 92, 106, 108, 112, 127, 128, 130, 131, 143, 147, 149, 150, 152, 153, 155, 159)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 5, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon 1, engine_owned_fact 3, engine_owned_memory 1, population 1, creature_continuity 1, thread_source 1, thread_change 16, knowledge_source 4, guild_payout 1, schema 12, quest_dependency 1, ambient 1, offer 6, time_cap 1, dungeon_way 1, world_rule 10, pc_inventory 5, standpoint_evidence 5, no_go 5, scene_context 15, dungeon_sight 1, regard_evidence 10, entity_fact 1, anchor_first_contact 1, time_authority 4, npc_continuity 8, engine_owned_combat 1, promise_evidence 1, coin_evidence 1, plan_evidence 4, object 1, anchor_scope 3, plan_place 1, anchor_value 2.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 46/160 Erstantworten ungültig (28.8 %); 46 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 171 | 17 | 1.5 s | 4.4 s | 14804 | 12736 | 124 | 50 | stop 171 | 0 |
| narrator | 141 | 0 | 3.0 s | 4.6 s | 13097 | 8960 | 473 | 67 | stop 141 | 0 |
| extract | 151 | 10 | 3.2 s | 8.3 s | 16669 | 13568 | 582 | 238 | stop 151 | 0 |
| board | 1 | 0 | 6.0 s | 6.0 s | 3510 | 0 | 2073 | 462 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 51:24 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 16.0 s) | 0:34 min |
| 160 Züge, Spiel (Senden bis HUD nach der Extraktion) | 38:46 min — Median 14.0 s, p90 22.0 s, max 40.5 s |
| 160 Züge, Spieler-Entscheidung | 2:51 min — Median 1.0 s, 46 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 6:25 min / 0:06 min / 9:16 min / 11:42 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 15.6 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 10:24 min, 80 Züge ≈ 20:48 min (ohne Einrichtung) |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (371 Dateien, Größe und Zeit): unverändert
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
