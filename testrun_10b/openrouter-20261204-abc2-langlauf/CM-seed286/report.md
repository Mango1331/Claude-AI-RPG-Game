# Avereth Live-Test 20261204-210604Z-travel_abc2

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** rogue (rogue.razor_cut, rogue.evasive_step) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** travel_abc2 („A / C-offen / C-modified — natural long play: getting around, places, people, dungeons“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8790, Temperatur 0.8), Stil: curious adventurer: likes to see new streets, buildings, roads and wild places, talks to the people he meets, takes up small jobs and leads that promise something interesting, goes back to places and people that were useful or friendly, keeps actions short and concrete
- **Züge:** 160 · **Dauer:** 58:49 min · **LLM-Aufrufe der Engine/des Erzählers:** 462
- **Beobachtete Abdeckung:** 23 unterschiedliche gebuchte Reiseziele · 3 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 32
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.285 |
| Git | bd870c47375f (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8125, Start 13.5 s |
| Browser | chrome 158.0.8127.36 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8790/r/CM-s286/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8790/r/CM-s286/api/v1/models: 438 Modell(e) (qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview:free, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, mistralai/devstral-2512, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, mistralai/mistral-saba, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, mistralai/mistral-large-2407, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, anthracite-org/magnum-v4-72b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, mistralai/mixtral-8x22b-instruct, mistralai/mistral-large, openai/gpt-3.5-turbo-0613, openai/gpt-3.5-turbo-16k, mancer/weaver, undi95/remm-slerp-l2-13b, gryphe/mythomax-l2-13b, openai/gpt-4, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.14 aus diesem Build (Profil verknüpft „Avereth World Lore v0.14“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261204-210604Z-travel_abc2“, Seed 286 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| open_run_duration | ja | ✔ | 160 | 320 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select base class Rogue in creation step 1 | public roadside verge outside Alderwatch | 80/60 | 2.9 s |
| 2 | I pick Razor Cut and Evasive Step. | Engine (Menü/Rückfrage) | creation_complete | Finish creation with chosen skills | public roadside verge outside Alderwatch | 80/60 | 2.7 s |
| 3 | I walk toward Alderwatch's gate and enter the town. | Erzähler | open_run_duration | Get into town and look around | Alderwatch | 80/60 | 9.0 s |
| 4 | I enter the Guild hall and look at the contract board. | Erzähler | open_run_duration | Find a starter job at the Guild | Adventurers' Guild hall, Alderwatch | 80/60 | 21.7 s |
| 5 | I take the feline predator contract at the Guildhall dovecote and accept it at the desk. | Erzähler | open_run_duration | Accept a starter-level contract | Adventurers' Guild hall, Alderwatch | 80/60 | 10.9 s |
| 6 | I place two silver on the counter and register at the measuring stone, then ask to accept the dovecote cat contract. | Erzähler | open_run_duration | Pay Guild registration, then take the contract | Adventurers' Guild hall, Alderwatch | 80/60 | 10.8 s |
| 7 | #bag | System (Befehl) | open_run_duration | Inspect the registration offer before paying | Adventurers' Guild hall, Alderwatch | 80/60 | 2.7 s |
| 8 | I write my name, Alaric, on the slip in my own hand. | Erzähler | open_run_duration | Complete step 1 of Guild registration | Adventurers' Guild hall, Alderwatch | 80/60 | 17.7 s |
| 9 | I lay my palm flat on the measuring stone, fingers together. | Erzähler | open_run_duration | Complete step 2 of Guild registration | Adventurers' Guild hall, Alderwatch | 80/60 | 16.3 s |
| 10 | "I'll take it as it stands. Stamp it, please." I also pick up the registration slip from the counter. | Erzähler | open_run_duration | Accept the dovecote cat contract and collect my registration slip | Adventurers' Guild hall, Alderwatch | 80/60 | 13.8 s |
| 11 | I pay the twenty copper for the stamp, then ask the clerk to stamp the dovecote contract under my name. | Erzähler | open_run_duration | Complete Guild membership and accept the contract | Adventurers' Guild hall, Alderwatch | 80/60 | 11.6 s |
| 12 | #quests | System (Befehl) | open_run_duration | Verify the dovecote contract is ACTIVE before travelling for it | Adventurers' Guild hall, Alderwatch | 80/60 | 2.7 s |
| 13 | I pin the tin plate on my chest and head out the Guild hall door toward the dovecote keeper's yard, asking a passerby for directions to the … | Erzähler | open_run_duration | Head out for the dovecote cat contract | Guildhall dovecote | 80/60 | 11.9 s |
| 14 | "I'll look the loft over while the light's good — show me what the beast has torn at." | Erzähler | open_run_duration | Inspect the loft before the night stakeout | Guildhall dovecote | 80/60 | 16.2 s |
| 15 | "Then I'll sit the yard with you come evening, under that shingle gap. Show me where you'll stand and where I should keep clear of your bow.… | Erzähler | open_run_duration | Agree to the dusk stakeout and plan positions with the keeper | Guildhall dovecote | 80/60 | 15.7 s |
| 16 | I stay still in the lean-to, gripping my dagger, and wait for the keeper's signal as the beast comes down. | Erzähler | open_run_duration | Hold position in the lean-to for the keeper's cue | Guildhall dovecote | 80/60 | 10.4 s |
| 17 | I nod once and tighten my grip on the dagger, ready to move if the beast comes out the door or up the roofline. | Erzähler | open_run_duration | Signal readiness to the keeper for the ambush | Guildhall dovecote | 80/60 | 12.4 s |
| 18 | I stay hidden behind the woodpile, dagger ready, watching what the keeper's arrow does to the beast. | Erzähler | open_run_duration | Stay in cover and observe the arrow's effect before moving | Guildhall dovecote | 80/60 | 12.5 s |
| 19 | I burst from behind the woodpile and drive my dagger at the beast's flank while it is occupied at the door. | Erzähler | open_run_duration | Attack the predator from cover | Guildhall dovecote | 80/60 | 12.2 s |
| 20 | I back slowly to the woodpile, keep my ground, and hold the beast's eyes while the keeper shoots from cover. | Erzähler | open_run_duration | Close to range safely is impossible at SHORT, so hold its attention and let the archer wor… | Guildhall dovecote | 80/60 | 9.9 s |
| 21 | I stay behind the woodpile and watch where the keeper's arrow lands on the beast. | Erzähler | open_run_duration | Observe the second arrow's effect before acting | Guildhall dovecote | 80/60 | 14.7 s |
| 22 | I stay behind the woodpile, dagger ready, and let the keeper loose his next arrow at the beast's chest. | Erzähler | open_run_duration | Hold cover and keep the archer shooting | Guildhall dovecote | 80/60 | 11.6 s |
| 23 | I whisper to the keeper that two cats are too many for one arrow each, and back with him toward the side door. | Erzähler | open_run_duration | Retreat with the keeper toward the side door before the beasts close in | Guildhall dovecote | 80/60 | 12.9 s |
| 24 | I slip through the side door with the keeper and pull it shut behind us. | Erzähler | open_run_duration | Get inside the dovecote away from both predators | Dovecote interior | 80/60 | 15.5 s |
| 25 | I whisper to the keeper to keep his one arrow aimed at the roof gap, while I move to the foot of the nearest ladder beneath it. | Erzähler | open_run_duration | Cover the cat's roof entry point from below | Dovecote interior | 80/60 | 15.7 s |
| 26 | I wait at the ladder foot for the stretch the keeper spoke of, and if the roof cat tenses to leap, I strike upward with my dagger at her rea… | Erzähler | open_run_duration | Set an ambush at the roof gap and strike on the cat's leap | Dovecote interior | 80/60 | 13.8 s |
| 27 | I twist clear of her landing and stab again at her flank while she's tangled from the fall. | Erzähler | open_run_duration | Press the fight against the fallen roof cat | Dovecote interior | 80/60 | 12.0 s |
| 28 | I hold dead still, dagger lowered, and don't take my eyes off the roof cat while the keeper keeps her lined up. | Erzähler | open_run_duration | Freeze and let the cat decide, avoid provoking her with the yard cat pounding the door | Dovecote interior | 80/60 | 11.7 s |
| 29 | I hold dead still, dagger lowered, letting the keeper take his shot if she turns her ribs to him. | Erzähler | open_run_duration | Stay frozen and let the keeper shoot the roof cat | Dovecote interior | 80/60 | 12.6 s |
| 30 | I dart behind the roof cat and stab my dagger into her hindquarter while she's turned on the keeper. | Erzähler | open_run_duration | Flank the wounded predator to protect the keeper | Dovecote interior | 67/60 | 11.6 s |
| 31 | I press in and thrust my dagger into her chest while she's choosing her target. | Erzähler | open_run_duration | Finish the wounded roof cat with a basic attack | Dovecote interior | 67/60 | 18.9 s |
| 32 | I back to the keeper by the ladder and whisper, "Is there another way out of here, or do we hold the door?" | Erzähler | open_run_duration | Plan with the keeper against the second cat | Dovecote interior | 67/60 | 13.4 s |
| 33 | I whisper, "Then hold the door, but not for long — I climb to the loft beams and cover you from up there. Keep your arrow on the crack until… | Erzähler | open_run_duration | Move to high ground on the loft beams with the keeper covering the door | Dovecote interior | 67/60 | 14.2 s |
| 34 | I watch both the crack and the gap, and whisper down, "If she stops pacing, loose — and I hold the gap until we know if it's just her." | Erzähler | open_run_duration | Hold position and cover while the standoff resolves | Dovecote interior | 67/60 | 11.5 s |
| 35 | I edge along the beam toward the roof gap and hold my dagger ready above it, in case it's a second predator coming over the roof while the f… | Erzähler | open_run_duration | Guard the roof gap while the keeper covers the door | Dovecote interior | 67/60 | 11.9 s |
| 36 | I whisper down, "She's circling to the back — keep the door in view, I'll watch the gap. Warn me if anything shows in the yard." | Erzähler | open_run_duration | Coordinate with keeper and keep guard at the roof gap while the predator circles the house | Dovecote interior | 67/60 | 12.6 s |
| 37 | I hold my place over the gap and tell the keeper, "It's on the ridge above — if it drops through, it comes to me. Keep your arrow on the doo… | Erzähler | open_run_duration | Hold position guarding the roof gap against Predator C | Dovecote interior | 67/60 | 12.5 s |
| 38 | I whisper, "Waiting suits me — the one above has had its chance and skipped it. Let's outlast them; I watch the gap, you watch the door, and… | Erzähler | open_run_duration | Hold the siege and coordinate with the keeper | Dovecote interior | 67/60 | 17.9 s |
| 39 | I shift along the beam to where I can see past the shingle hole and whisper down, "She's gone toward the back wall — can you cover that side… | Erzähler | open_run_duration | Coordinate coverage of the back wall while the predator circles | Dovecote interior | 67/60 | 11.9 s |
| 40 | I grip my dagger and watch the eaves' edge above the churn stand, ready to strike the moment she comes over. | Erzähler | open_run_duration | Guard the eaves route while the predator climbs | Dovecote interior | 67/60 | 12.8 s |
| 41 | I yell down, "She's on the churn and looking straight at me — take the shot through the crack if you can!" | Erzähler | open_run_duration | Call for the keeper to shoot Predator C before it leaps | Dovecote interior | 67/60 | 28.8 s |
| 42 | I keep my eyes on the eaves' edge and my dagger ready, whispering down, "She's choosing — if she comes over, she's mine. If she rounds on yo… | Erzähler | open_run_duration | Stay ready at the eaves and coordinate with the keeper for either approach | Dovecote interior | 67/60 | 12.3 s |
| 43 | I hold my breath and stay clear of the shingle hole, dagger ready — if the keeper's arrow misses or the ridge one drops through, she comes t… | Erzähler | open_run_duration | Hold ready while the keeper takes his shot at the door | Dovecote interior | 67/60 | 11.8 s |
| 44 | I brace by the beam and shout down, "Loose when you have it — I've got the roof!" | Erzähler |  | Let the keeper take his shot at the door while I cover the eaves | Dovecote interior | 67/60 | 10.9 s |
| 45 | I ready my dagger and stand clear of the shingle hole, calling down, "Come up quick — she's near the gap!" | Erzähler | open_run_duration | Keeper climbs to loft while I cover the shingle hole against the ridge predator | Dovecote interior | 67/60 | 17.9 s |
| 46 | I whisper, "I'll cover the shingle hole — you ease the ladder back down and check whether the yard's clear enough to slip out the front door… | Erzähler | open_run_duration | Cover the roof gap while the keeper readies an escape route | Dovecote interior | 67/60 | 12.4 s |
| 47 | I whisper, "We take the front door — quietly down the ladder and out before she drops through. Keep your knife hand free in case she's behin… | Erzähler | open_run_duration | Escape through the front door instead of fighting the roof predator | Dovecote dooryard | 67/60 | 18.2 s |
| 48 | I bolt through the open door, crouched low toward the corner of the house, dagger ready in case the wounded one is lying there. | Erzähler | open_run_duration | Escape the dovecote through the front, watching for the wounded predator at the corner | Dovecote dooryard | 67/60 | 14.9 s |
| 49 | "I say we follow the blood trail to the den — keep low and watch the treeline. But first, is that den under the rocks far from here?" | Erzähler | open_run_duration | Propose tracking the wounded predator with the keeper | Dovecote dooryard | 67/60 | 15.1 s |
| 50 | I glance up at the roof edge from the corner, trying to spot whether the second one is still up there before we cross open ground. | Erzähler | open_run_duration | Confirm whether the second predator is still on the roof | Dovecote dooryard | 67/60 | 9.7 s |
| 51 | "Through the yard and out her gap — I'd rather not show ourselves on the open front with her up there. Keep low, eyes on the rocks." | Erzähler | open_run_duration | Slip out through the back fence gap following the blood trail | Blood trail past the east fence gap | 67/60 | 15.7 s |
| 52 | I whisper thanks to the keeper, then follow the blood trail downhill toward the rocks, dagger drawn, watching the bracken ahead for her befo… | Erzähler | open_run_duration | Track the wounded predator to her den alone | Blood trail past the east fence gap | 67/60 | 12.4 s |
| 53 | I search the bracken edge and the den mouth one more time, then crouch by the last blood splash and listen for any breathing or scraping fro… | Erzähler | open_run_duration | Locate the wounded predator before approaching the den | Blood trail past the east fence gap | 67/60 | 13.0 s |
| 54 | I stay crouched at the last blood splash, dagger ready, and wait for her to come out of the den mouth. | Erzähler | open_run_duration | Ambush the wounded predator at the den entrance | Blood trail past the east fence gap | 67/60 | 14.1 s |
| 55 | I pick up a long stick, jab it into the den mouth to confirm she's dead, and if nothing stirs, I peer inside. | Erzähler | open_run_duration | Confirm the predator is dead and check the den | Blood trail past the east fence gap | 67/60 | 13.4 s |
| 56 | #quests | System (Befehl) | open_run_duration | Check whether the predator contract is already satisfied or needs proof | Blood trail past the east fence gap | 67/60 | 3.5 s |
| 57 | I probe the passage with the stick once more, driving it as deep as it will go, then mark the den mouth with a scratched X and head back to … | Erzähler | open_run_duration | Finish the den check and return to the keeper with the news | Guildhall dovecote | 67/60 | 36.4 s |
| 58 | I ask the keeper to keep an arrow ready while I climb to the loft and check the roof through the ragged gap for the second predator. | Erzähler | open_run_duration | Check the roof from the loft | Roof gap | 67/60 | 18.8 s |
| 59 | I lie flat at the roof gap and watch the ridge line and the slates on both sides until full dark, dagger within reach. | Erzähler | open_run_duration | Watch for the second predator from the roof | Roof gap | 67/60 | 12.3 s |
| 60 | I give up on the roof watch, climb back down through the gap to the loft and out of the dovecote, and tell the keeper nothing came before da… | Erzähler | open_run_duration | End the watch and rest at the dovecote | Dovecote dooryard | 67/60 | 13.7 s |
| 61 | I take the wool blanket, climb the ladder into the loft, and sleep there until morning. | Erzähler | open_run_duration | Sleep at the dovecote until morning to recover | Roof gap | 67/60 | 16.3 s |
| 62 | I climb back down through the gap into the loft, settle on the blanket, and sleep there until morning. | Erzähler | open_run_duration | Sleep at the dovecote to recover, from the loft this time | Dovecote interior | 67/60 | 18.1 s |
| 63 | I climb down from the loft ladder, come out of the dovecote, and go into the keeper's house for the bread and butter, thanking him for the n… | Erzähler | open_run_duration | End the night, eat breakfast with the keeper | Keeper's house | 67/60 | 19.6 s |
| 64 | I take the bread and butter and eat breakfast with the keeper, then ask what's under the grey slabs in his yard. | Erzähler | open_run_duration | Eat breakfast with the keeper and hear about the slabs | Keeper's house | 67/60 | 17.4 s |
| 65 | I finish my bread and say: "I'm minded. Tell me the terms and what's under those stones — is it a cellar I can open and fight her in?" | Erzähler | open_run_duration | Hear the keeper's offer about the denned female under the slabs | Keeper's house | 67/60 | 24.7 s |
| 66 | "Agreed — one silver when she's dead and seen. I'll take her at the hatch mouth. I lift the proud slab and stand ready. | Erzähler | open_run_duration | Accept the den hunt and open the hatch slab | Keeper's house | 67/60 | 17.7 s |
| 67 | I call down into the pit to provoke her up toward the hatch mouth, then stand ready to strike with my dagger as she climbs. | Erzähler | open_run_duration | Fight the denned feline at the hatch mouth | Keeper's house | 67/60 | 23.7 s |
| 68 | I strike with my dagger at her head or neck as she springs up through the hatch mouth. | Erzähler | open_run_duration | Fight the denned feline at the hatch mouth | Keeper's house | 67/60 | 10.5 s |
| 69 | I step in to close the distance and engage her, slashing at her neck as I move. | Erzähler | open_run_duration | Close to ENGAGED and attack the feline | Keeper's house | 53/60 | 24.7 s |
| 70 | I press in and use Razor Cut on her neck to finish her. | Erzähler | open_run_duration | Kill the wounded feline with Razor Cut | Keeper's house | 53/60 | 18.5 s |
| 71 | I follow the keeper inside to the water and the table, and tell him plainly of the two claw wounds on my thigh and shin before I sit. #assig… | Erzähler | open_run_duration | Spend the level's stat points and accept the keeper's care | Keeper's house | 53/60 | 55.6 s |
| 72 | I take the coin and whisper, "That big grey one is at the door — let's stay inside and keep the door barred until it moves off." | Erzähler | open_run_duration | Collect payment and shelter from the second feline | Keeper's house | 53/60 | 25.1 s |
| 73 | I settle back on the stool and drink the hot tea with the keeper, resting my leg as he suggests. | Engine (Menü/Rückfrage) | open_run_duration | Rest and recover before handling the hide and claws | Keeper's house | 53/60 | 5.1 s |
| 74 | I drink my tea and rest here for two hours before we deal with the hide and claws. | Erzähler | open_run_duration | Book the rest with a duration as the System asked | Keeper's house | 70/60 | 13.1 s |
| 75 | I take the gutting knife and start the skinning at the belly line as the keeper shows me, sitting while I work. | Erzähler | open_run_duration | Skin the feline and salvage hide and claws with the keeper | Keeper's house | 70/60 | 25.4 s |
| 76 | I wipe down the blade and say, "Half's fair — keep the hide as your tanning fee if you like, and split the claws." | Erzähler | open_run_duration | Agree the salvage split with the keeper | Keeper's house | 70/60 | 17.8 s |
| 77 | I take the big claw and two of the four, leaving him the other two, and say, "That sits right. Thanks, keeper. It's near morning — any word … | Erzähler | open_run_duration | Accept the claw split and ask about next steps in town | Keeper's house | 70/60 | 26.3 s |
| 78 | I ask the keeper, "What do I owe you for the loft for the night?" | Erzähler | open_run_duration | Get the loft price before sleeping | Keeper's house | 70/60 | 16.3 s |
| 79 | I climb up to the loft, wrap myself in the blanket, and sleep till the doves wake me. | Erzähler | open_run_duration | Sleep until morning in the keeper's loft | Loft | 70/60 | 16.4 s |
| 80 | I settle into the hay nest and sleep until morning. | Erzähler | open_run_duration | Sleep in the loft until the doves wake me | Loft | 85/60 | 14.6 s |
| 81 | I climb down the ladder and call up to the keeper, "Something blocked the roof gap light at dawn — I'm having a look at the shingles from th… | Erzähler | open_run_duration | Investigate the roof-gap shape before heading out | Roof route at the beam's end | 85/60 | 46.5 s |
| 82 | I peer out through the gap along the shingle slope, staying on the beams, looking for the cat or any tracks on the wet shingles. | Erzähler | open_run_duration | Search the roof route for the feline | Roof route at the beam's end | 85/60 | 25.9 s |
| 83 | I climb down into the dovecote and tell the keeper, "She's gone over the ridge — she'll not trouble your birds. I'll be off into town. Thank… | Erzähler | open_run_duration | Leave the dovecote and go to the Guild hall | Adventurers' Guild hall, Alderwatch | 85/60 | 57.1 s |
| 84 | I tell the clerk, "The keeper's cat trouble is settled — her mate's dead and the she-cat's gone over the ridge. I'll take him up on his offe… | Erzähler | open_run_duration | Settle the keeper lead at the Guild and check for new contracts | Adventurers' Guild hall, Alderwatch | 85/60 | 20.7 s |
| 85 | I head back to the dovecote and ask the keeper, "The Guild won't close the contract until your word reaches them — could you come up the hil… | Erzähler | open_run_duration | Get the keeper's confirmation to the Guild to close the dovecote contract | Guildhall dovecote | 85/60 | 18.5 s |
| 86 | "Gladly, I'll walk with you," I say, and tell him what I know of charm-cutters and broker pricing while we head up the hill to the Guild hal… | Erzähler | open_run_duration | Walk with the keeper to the Guild so he can confirm the contract | Adventurers' Guild hall, Alderwatch | 85/60 | 31.1 s |
| 87 | I wait while the clerk finishes the mark and ask, "Is the dovecote contract closed now, and is my six silver due?" | Erzähler | open_run_duration | Have the contract closed and collect payment | Adventurers' Guild hall, Alderwatch | 85/60 | 12.6 s |
| 88 | "I turn it in now — close the contract and hand over the pelt and claws for my six silver." | Erzähler | open_run_duration | Turn in the dovecote contract and collect payment | Adventurers' Guild hall, Alderwatch | 85/60 | 18.4 s |
| 89 | "I took the slip out of this hall myself yesterday — it should be in my pack." I dig through my pack for the stamped contract slip and lay i… | Erzähler | open_run_duration | Find and present the contract slip to complete the turn-in | Adventurers' Guild hall, Alderwatch | 85/60 | 20.1 s |
| 90 | I tell the sweeping boy, "The dovecote loft — look in the chaff between the wall and the ladder for a stamped paper with my name on it. Brin… | Erzähler | open_run_duration | Send the boy to fetch the lost slip — faster than a half-hour walk | Adventurers' Guild hall, Alderwatch | 85/60 | 17.6 s |
| 91 | I wait by the counter with the keeper and the clerk, watching the street for Tam's return. | Erzähler | open_run_duration | Wait for the boy to return with the slip | Adventurers' Guild hall, Alderwatch | 85/60 | 24.6 s |
| 92 | I count the six silver, pocket it, and flip Tam his promised copper. "Owed's owed." Then I tell the keeper, "The hide's more yours than mine… |  | open_run_duration | Pay Tam, take payment, settle the keeper's share offer | Adventurers' Guild hall, Alderwatch | 85/60 | 8.5 s |
| 93 | I count the six silver into my pocket and flip Tam the promised copper. | Erzähler | open_run_duration | Retry payment split into a simple action | Adventurers' Guild hall, Alderwatch | 85/60 | 13.6 s |
| 94 | I flip Tam the promised copper. |  | open_run_duration | Pay Tam the agreed copper for the errand | Adventurers' Guild hall, Alderwatch | 85/60 | 5.3 s |
| 95 | I put a copper coin in Tam's open palm. "There's your copper, Tam." | Erzähler | open_run_duration | Pay Tam the promised copper, rephrased | Adventurers' Guild hall, Alderwatch | 85/60 | 11.1 s |
| 96 | #pay dec.pay.t89.1 | System (Befehl) | open_run_duration | Settle Tam's copper through the recorded payment | Adventurers' Guild hall, Alderwatch | 85/60 | 3.6 s |
| 97 | "There's your copper, Tam — watch it land, clerk." I set the coin on the counter in front of him. |  | open_run_duration | Hand over Tam's copper openly so the clerk can see it | Adventurers' Guild hall, Alderwatch | 85/60 | 6.9 s |
| 98 | "Coin's paid and seen, clerk — it's done." I turn to the keeper: "Keep the whole hide, friend. Half the claws for my trouble, and you can sh… | Engine (Menü/Rückfrage) | open_run_duration | Close the copper matter and settle the hide/claw split with the keeper | Adventurers' Guild hall, Alderwatch | 85/60 | 5.7 s |
| 99 | Three claws for the keeper, and he keeps the whole hide. | Erzähler | open_run_duration | Answer the claw-count clarify | Adventurers' Guild hall, Alderwatch | 85/60 | 22.3 s |
| 100 | I gather my things and head out with the keeper toward Broker's row, pointing out the claw-cutter's bench shop on the way. | Erzähler | open_run_duration | Walk with the keeper to Broker's row as promised | Claw-cutter's bench shop | 85/60 | 14.0 s |
| 101 | I step inside with the keeper and ask the claw-cutter what he'd pay for three cat claws like ours. | Erzähler | open_run_duration | Sell the three claws at the cutter's bench | Claw-cutter's bench shop | 85/60 | 35.0 s |
| 102 | I lay the three claws on the bench. "Three sound ones, whole at the base — your nine copper the lot, and we have a sale." | Engine (Menü/Rückfrage) | open_run_duration | Sell the three claws for the named nine copper | Claw-cutter's bench shop | 85/60 | 5.8 s |
| 103 | Only my two claws — the keeper's sliver on the cloth can count as the third. | Erzähler | open_run_duration | Answer the clarify, then close the nine-copper sale | Claw-cutter's bench shop | 85/60 | 24.5 s |
| 104 | "Six copper for the lot then — my pair plus the keeper's third from his apron, cut at your bench. Agreed?" | Erzähler | open_run_duration | Close the six-copper sale of the claws | Claw-cutter's bench shop | 85/60 | 16.7 s |
| 105 | "Keep it then, old man — sell my pair for the four copper, and I'll walk with you up to the Guild after. That was our promise anyway." | Erzähler | open_run_duration | Let the keeper keep his claw, sell my two for four copper, then head to the Guild together | Claw-cutter's bench shop | 85/60 | 20.8 s |
| 106 | I take the four copper from the bench and head up to the Guild hall with the keeper, staying by him while he gives the clerk his word about … | Erzähler | open_run_duration | Collect the sale money and accompany the keeper to the Guild hall | Adventurers' Guild hall, Alderwatch | 85/60 | 23.8 s |
| 107 | I stay at the old keeper's side while he gives his word to the clerk, and let him answer for the dead feline predator. | Erzähler | open_run_duration | Accompany the keeper as he makes his statement to the clerk | Adventurers' Guild hall, Alderwatch | 85/60 | 18.0 s |
| 108 | "I'll take the four silver here, and well done, Tam, with that slip." | Erzähler | open_run_duration | Collect the 4 silver dovecote payout and thank Tam | Adventurers' Guild hall, Alderwatch | 85/60 | 20.2 s |
| 109 | "Much obliged, Master Brannoc — I'll remember that loft. And Tam, if you hear of anything under a floor, you know where to find me." Then I … | Erzähler | open_run_duration | Thank Tam and Brannoc, then check the Guild board for new contracts | Adventurers' Guild hall, Alderwatch | 85/60 | 21.4 s |
| 110 | "The miller's weight suits me. I'll take that paper, clerk." I accept the Miller's Reach contract from the board. | Erzähler | open_run_duration | Accept the Miller's Reach recovery contract | Adventurers' Guild hall, Alderwatch | 85/60 | 13.9 s |
| 111 | "Come along then, Tam — a guide under the floors beats a blind search." I take the slip and head out of the Guild hall onto the river road e… | Erzähler | open_run_duration | Accept Tam's offer and set out for Miller's Reach | Miller's Reach | 85/60 | 17.4 s |
| 112 | "Much obliged, missus. I'll start with the house and yard while the wheel turns, mind the wheel side." I search the mill house and yard for … | Erzähler | open_run_duration | Search the permitted areas for the weight | Miller's Reach | 85/60 | 28.7 s |
| 113 | I search the mill floor and scale shelf while the wheel turns, keeping well clear of the wheel side. | Erzähler | open_run_duration | Search the mill for the weight | Miller's Reach | 85/60 | 34.4 s |
| 114 | I take the brass weight and hand it to the miller's wife, saying the paper's settled and the mark's confirmed. | Erzähler | open_run_duration | Complete the recovery contract | Miller's Reach | 85/60 | 37.2 s |
| 115 | "Kind of you, missus — bread and butter suits me." I accept the meal with Tam, then take the weight and head back along the river road to th… | Erzähler | open_run_duration | Eat, then return to the Guild hall to turn in the READY quest | Adventurers' Guild hall, Alderwatch | 85/60 | 40.0 s |
| 116 | #assign WIL 2 VIT 2 DEX 1 | System (Befehl) | open_run_duration | Spend the five level-up points | Adventurers' Guild hall, Alderwatch | 85/60 | 4.2 s |
| 117 | #assign WIL 2 VIT 2 AGI 1 | System (Befehl) | open_run_duration | Spend the five level-up points, AGI instead of the invalid DEX | Adventurers' Guild hall, Alderwatch | 85/60 | 4.4 s |
| 118 | "Aye, let me see the board for another contract before the evening rush." I browse the Guild contract board. | Erzähler | open_run_duration | Look for the next contract | Adventurers' Guild hall, Alderwatch | 85/60 | 13.3 s |
| 119 | "The dovecote paper, please — one feline predator sounds like my pace right now." I accept The Dovecote Prowler at the desk. | Erzähler | open_run_duration | Take the level-1 dovecote quest | Adventurers' Guild hall, Alderwatch | 85/60 | 13.1 s |
| 120 | I take the slip and head to the dovecote by the Guildhall stables to hunt the feline prowler. | Erzähler | open_run_duration | Travel to the quest target | Guildhall dovecote | 85/63 | 13.7 s |
| 121 | I climb the ladder to the loft with my blade drawn, hunting the prowler. | Erzähler | open_run_duration | Hunt the dovecote feline predator | Dovecote interior | 85/64 | 20.8 s |
| 122 | I attack the feline predator with my blade as she leaps at me. | Erzähler | open_run_duration | Fight the dovecote prowler | Dovecote interior | 72/64 | 11.9 s |
| 123 | I finish her with Razor Cut before she can gather again. | Erzähler | open_run_duration | Kill the wounded predator with the stronger attack | Dovecote interior | 72/64 | 14.3 s |
| 124 | "Dead as the doves she wanted! Skin and claws are mine — come check the loft if you like." I climb down and head back into the Guildhall to … | Erzähler | open_run_duration | Report the kill and turn in the dovecote contract at the Guild | Guildhall dovecote | 72/65 | 24.1 s |
| 125 | I step inside the Guildhall front doors and go to the desk clerk to turn in The Dovecote Prowler. | Erzähler | open_run_duration | Turn in the completed quest at the Guild hall | Guildhall dovecote | 72/65 | 19.6 s |
| 126 | I tell Brannoc I'll take that bed for the night and settle in at the dovecote. | Erzähler | open_run_duration | Sleep at Brannoc's offered bed to recover overnight | Guildhall dovecote | 72/65 | 45.4 s |
| 127 | I lie down on the straw pallet in the dovecote loft and sleep until morning. | Erzähler | open_run_duration | Sleep at Brannoc's offered bed to recover overnight | Guildhall dovecote | 100/68 | 15.6 s |
| 128 | I climb down the ladder and tell Brannoc I'll have that porridge before I set out — the payout waits in Alderwatch, three days' walk, so I'm… | Erzähler | open_run_duration | Eat with Brannoc, then depart for Alderwatch to turn in the contract | Dovecote dooryard | 100/68 | 19.9 s |
| 129 | I thank Brannoc, take the wax-cloth packet, and set out from the dovecote on the road toward Colder's Vale and Alderwatch. | Erzähler | open_run_duration | Depart for Alderwatch to turn in the contract | Ford on the river road | 100/68 | 39.1 s |
| 130 | I bed down in the long grass at the field edge with the wool blanket and eat the last of the bread, then sleep until morning. | Erzähler | open_run_duration | Camp overnight on the road to recover and continue toward Colder's Vale | Ford on the river road | 100/68 | 16.0 s |
| 131 | I walk on along the river road, past the second stone bridge, heading for Colder's Vale. | Erzähler | open_run_duration | Continue toward the ferry crossing | Fallen alder on the river road | 100/68 | 18.2 s |
| 132 | I climb over the fallen alder at the crown end, using the root-plate for footing where I can. | Erzähler | open_run_duration | Cross the windfall and continue toward Colder's Vale | Fallen alder on the river road | 100/68 | 18.0 s |
| 133 | I walk on down the road past the fallen alder, heading for the ferry landing at Colder's Vale. | Erzähler | open_run_duration | Continue to the ferry crossing | Colder's Vale | 100/68 | 17.7 s |
| 134 | I ask the ferryman whether he's Oddric, and mention Brannoc at the dovecote sent me about a brass weight. | Erzähler | open_run_duration | Find Oddric and follow up the brass weight lead | Colder's Vale | 100/68 | 24.5 s |
| 135 | I dig out one copper for the crossing, pay the rope, and board the ferry to the Alderwatch side. | Erzähler | open_run_duration | Cross the river toward Alderwatch to turn in the contract | Alderwatch road by the ferry path | 100/68 | 23.7 s |
| 136 | I walk north along the Alderwatch road toward the town, following the farrier Odder lead. | Erzähler | open_run_duration | Travel toward Alderwatch to follow the farrier lead | Alderwatch road by the ferry path | 100/68 | 18.7 s |
| 137 | I walk over to the smithy with the ODDER sign and greet the farrier, asking if he's Odder and mentioning Brannoc at the dovecote sent me abo… | Erzähler | open_run_duration | Follow the brass weight lead at Odder's smithy | Alderwatch road by the ferry path | 100/68 | 19.5 s |
| 138 | I toss them one copper. "There's your toll. I'm for Alderwatch, nothing more." And I walk on up the road past them. | Erzähler | open_run_duration | Pay the demanded toll to pass the bandits without a fight | Alderwatch | 100/68 | 34.2 s |
| 139 | I walk up to the smithy with the ODDER sign and greet the farrier: "Are you Odder? Brannoc at the dovecote sent me about a brass weight." | Erzähler | open_run_duration | Follow the brass weight lead at Odder's smithy | Alderwatch | 100/68 | 46.9 s |
| 140 | "It's the weight itself I'm after, no shodding. You said Miller's Reach — three days up the road? Which way do I take from here?" | Erzähler | open_run_duration | Get directions to Miller's Reach from Odder | Alderwatch | 100/68 | 20.0 s |
| 141 | "That's the whole errand. Tell you what, though — I'll pass your word to the ferryman on the way out. Which road out of Alderwatch is the ea… | Erzähler | open_run_duration | Get directions to Miller's Reach | Alderwatch | 100/68 | 19.9 s |
| 142 | I head to the market to buy some road provisions for the three-day towpath journey to Miller's Reach. | Erzähler | open_run_duration | Buy provisions before leaving for Miller's Reach | Alderwatch market square | 100/68 | 15.5 s |
| 143 | I pick up the bone button by the well, then step into the general store and ask the shopkeeper what he has for road provisions — hard biscui… | Erzähler | open_run_duration | Take the button and buy road provisions | general store | 100/68 | 24.5 s |
| 144 | "Let's say the cod instead of the herrings — two pounds of biscuit, a cod side, and the thumb-and-two-fingers of cheese, wrapped separate. T… | Erzähler | open_run_duration | Buy three days of road provisions with cod version | general store | 100/68 | 17.1 s |
| 145 | With the parcels strung over my shoulder, I look for an inn near the river gate and ask the price of a bed for the night, since I mean to st… | Erzähler | open_run_duration | Find lodging before tomorrow's departure | Inn at the river gate (the coiled towrope sign) | 100/68 | 20.9 s |
| 146 | "I'll take the cot at four copper, and a bowl of stew with bread for a copper more." | Engine (Menü/Rückfrage) | open_run_duration | Buy lodging and supper at the river gate inn | Inn at the river gate (the coiled towrope sign) | 100/68 | 7.6 s |
| 147 | I buy the cot for 4 copper and take the stew supper for 1 copper more — five copper altogether. | Engine (Menü/Rückfrage) | open_run_duration | Confirm lodging and supper purchase | Inn at the river gate (the coiled towrope sign) | 100/68 | 7.7 s |
| 148 | I buy the cot for 4 copper and a stew supper with bread for 1 copper from the innkeeper — five copper total. After supper I settle on the co… | Engine (Menü/Rückfrage) | open_run_duration | Buy cot and supper from the innkeeper | Inn at the river gate (the coiled towrope sign) | 100/68 | 10.8 s |
| 149 | I buy a cot for the night and a stew supper with bread from the innkeeper, for a total of five copper. | Engine (Menü/Rückfrage) | open_run_duration | Buy cot and supper with explicit total price | Inn at the river gate (the coiled towrope sign) | 100/68 | 7.4 s |
| 150 | The cot at four copper and the stew supper at one copper — five copper total, as agreed with the innkeeper. | Engine (Menü/Rückfrage) | open_run_duration | Confirm cot and supper purchase at the innkeeper | Inn at the river gate (the coiled towrope sign) | 100/68 | 7.9 s |
| 151 | #pay offer.t290.8 | System (Befehl) | open_run_duration | Accept the clarified cot plus supper offer | Inn at the river gate (the coiled towrope sign) | 100/68 | 4.5 s |
| 152 | I tell the innkeeper I'll take the cot plus stew supper as before, five copper, and pay him on the spot. | Engine (Menü/Rückfrage) | open_run_duration | Retry cot and supper purchase before the card lapses further | Inn at the river gate (the coiled towrope sign) | 100/68 | 8.3 s |
| 153 | I set the cot aside and just order one pint from the innkeeper, paying whatever he asks for it. | Erzähler | open_run_duration | Drop the stuck cot purchase after two failed tries and make a simple purchase instead | Inn at the river gate (the coiled towrope sign) | 100/68 | 31.3 s |
| 154 | I raise the pint to the landlady and ask her if Odder's debt counts — a pint was owed to him, so does one I pay here settle it? | Erzähler | open_run_duration | Settle Odder's pint debt through the innkeeper | Inn at the river gate (the coiled towrope sign) | 100/68 | 14.2 s |
| 155 | I drink the pint, then thank the landlady and head out the door toward the river to find the ferryman and pass on Odder's greeting. | Erzähler | open_run_duration | Finish the drink and deliver Odder's word to the ferryman | Ferry landing at the river gate | 100/68 | 23.7 s |
| 156 | I tell the ferryman the greeting's delivered, and ask if he knows anything about a missing brass weight along the verges. | Erzähler | open_run_duration | Ask the ferryman about the brass weight | Ferry landing at the river gate | 100/68 | 15.9 s |
| 157 | I tell him that's the whole of my asking, thank him, and set off along the towpath downstream to keep looking for the verges where the weigh… | Erzähler | open_run_duration | Continue the search along the towpath | Riverside camp under the old oak | 100/68 | 17.5 s |
| 158 | I settle in at the camp under the old oak, light a small fire in the fire-ring, and sleep there until morning. | Erzähler | open_run_duration | Camp overnight at the riverside camp | Riverside camp under the old oak | 100/68 | 16.8 s |
| 159 | I stay low by the embers and listen for any step coming toward the camp. | Erzähler | open_run_duration | Investigate the night visitor cautiously without exposing myself | Riverside camp under the old oak | 100/68 | 16.4 s |
| 160 | I lie back down by the embers and sleep until morning. | Erzähler | open_run_duration | Rest out the night at the camp | Riverside camp under the old oak | 100/68 | 17.0 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 2 (notiert vor Zug 3): Creation complete: Rogue with Razor Cut and Evasive Step, 5 silver, starter gear equipped.
- zu Zug 4 (notiert vor Zug 5): Board has five Novice contracts; the dovecote cat (L1, 3 Silver) suits me best.
- zu Zug 6 (notiert vor Zug 7): Registration is a multi-step purchase; clerk asked for name and palm at the stone.
- zu Zug 7 (notiert vor Zug 8): Registration is a multi-step mechanic; step 1 is writing my name, then a palm on the stone.
- zu Zug 9 (notiert vor Zug 10): Registration completed; HUD still shows the slip lying on the ground, so I take it explicitly.
- zu Zug 10 (notiert vor Zug 11): Registration fee alone (2 silver) did not make me a member; a separate 20-copper stamp fee is required before any contract can be accepted.
- zu Zug 15 (notiert vor Zug 16): HUD shows time 10:33 morning while narration describes full dark — contradiction noted.
- zu Zug 16 (notiert vor Zug 17): Time still reads morning 10:48 while narration says full dark — same HUD/narration contradiction as last turn.
- zu Zug 17 (notiert vor Zug 18): HUD still reads morning 10:48 while narration says full dark — same time contradiction continues.
- zu Zug 19 (notiert vor Zug 20): Combat refused: beast at SHORT, dagger only ENGAGED; clear refusal message. HUD time still reads morning 10:50 while narration describes half-moon dark — contradiction persists.
- zu Zug 20 (notiert vor Zug 21): HUD still reads morning 10:50 while narration is half-moon dark — same ongoing time contradiction.
- zu Zug 21 (notiert vor Zug 22): HUD still says Day 1 morning 10:50 while narration is half-moon dark — same contradiction. Beast noted at MEDIUM after I backed off; it has since closed to a short dash again.
- zu Zug 22 (notiert vor Zug 23): HUD still says Day 1 10:50 morning while narration is half-moon dark; second predator B now on the roof at SHORT.
- zu Zug 23 (notiert vor Zug 24): HUD now even shows the roof cat's climb as a 'sign' while narration still gives half-moon dark; time contradiction continues.
- zu Zug 25 (notiert vor Zug 26): HUD time now 10:52 but still says morning while narration is half-moon dark — contradiction continues. Engine earlier warned 'a step back is not a completed escape'.
- zu Zug 26 (notiert vor Zug 27): HUD says 11:12 morning while narration keeps half-moon dark — time contradiction continues. My dagger strike and the keeper's missed arrow have not been resolved by the System yet.
- zu Zug 27 (notiert vor Zug 28): Time contradiction continues: HUD says Day 1 morning while narration keeps half-moon dark. Engine ruled my dagger strikes had no combat context — the fight isn't confirmed by the System.
- zu Zug 29 (notiert vor Zug 30): HUD shows Feline Predator A as ENGAGED, so combat may now be valid. Time contradiction (11:12 morning vs half-moon dark) continues; yard cat splitting the door through the grain.
- zu Zug 31 (notiert vor Zug 32): Roof cat A defeated: +60 XP, pelt/claws/fang loot. Time contradiction continues (HUD 11:12 morning vs half-moon dark narration).
- zu Zug 50 (notiert vor Zug 51): Roof check failed to confirm; second predator's location unknown.
- zu Zug 51 (notiert vor Zug 52): Keeper stayed behind at the fence; now alone on the trail. Roof predator's whereabouts still unknown.
- zu Zug 53 (notiert vor Zug 54): Confirmed by listening: she is inside the den with the keeper's arrow in her, hind leg not taking weight.
- zu Zug 55 (notiert vor Zug 56): Den death not visually confirmed; she may be dead inside or deeper in the passage.
- zu Zug 58 (notiert vor Zug 59): Refusal explained as 'arrival pending' — narration moved me onto the roof anyway; HUD now confirms Roof gap. Keeper has no arrows left.
- zu Zug 59 (notiert vor Zug 60): Narration moved me onto the roof despite 'arrival pending' refusal; HUD confirms Roof gap, keeper has no arrows. Den death still unconfirmed.
- zu Zug 61 (notiert vor Zug 62): HUD still shows Roof gap at 22:30 despite narration of climbing down and morning arriving; previous sleep was refused as 'arrival pending', so I retry from the loft location.
- zu Zug 62 (notiert vor Zug 63): Second sleep-refusal ('arrival pending') though narration twice played out the night to morning; HUD still stuck at 22:45 Roof gap. Acting on the narrated morning now.
- zu Zug 63 (notiert vor Zug 64): HUD again stuck in the past: Day 1, 23:10 Keeper's house, while the narration has played through the night to morning twice. Continuing on the narrated morning.
- zu Zug 64 (notiert vor Zug 65): HUD still frozen at Day 1, 23:10 Keeper's house though narration has played the whole night to morning.
- zu Zug 68 (notiert vor Zug 69): HUD frozen at Day 1 23:10 while narration runs a morning fight; engine refused the strike because she is SHORT and I have no movement — closing range now.
- zu Zug 70 (notiert vor Zug 71): HUD still frozen at Day 1 23:10 'Keeper's house' though the fight happened in morning light; level 2 and 5 free points gained, loot in pouch.
- zu Zug 71 (notiert vor Zug 72): HUD still frozen at Day 1 23:20 despite the morning narration; a second large feline has appeared in the yard.
- zu Zug 72 (notiert vor Zug 73): HUD still frozen at Day 1 23:20 'Keeper's house' while narration runs a morning scene; grey feline left the yard.
- zu Zug 73 (notiert vor Zug 74): HUD still frozen at Day 1 23:20 'Keeper's house' while narration runs a grey-morning scene.
- zu Zug 74 (notiert vor Zug 75): HUD has caught up to Day 2, 01:20 — the frozen clock issue is resolved.
- zu Zug 82 (notiert vor Zug 83): Roof search succeeded: cat left over the ridge, no return. Keeper request likely resolved; heading to town.
- zu Zug 83 (notiert vor Zug 84): Cat tracks crossed the road toward town, an hour old — noted. Guild board is bare of new contracts.
- zu Zug 86 (notiert vor Zug 87): Engine said NOT ARRIVED last turn though we were already in the Guild hall — partial processing of the combined action.
- zu Zug 92 (notiert vor Zug 93): Planner failed on the long combined message; retrying in smaller steps.
- zu Zug 93 (notiert vor Zug 94): Planner failed on the long combined message twice; splitting into small single actions.
- zu Zug 94 (notiert vor Zug 95): Planner failed twice on 'flip a copper' wording; trying explicit handover phrasing.
- zu Zug 97 (notiert vor Zug 98): The copper was settled via #pay; the clerk wanted the payment done 'clean' but the pay card confirmed it, so the handover narration is settled. Planner failed twice on counter-placement wording; dropping it since payment is recorded as PAID.
- zu Zug 104 (notiert vor Zug 105): Sale keeps slipping because the third claw isn't mine to sell; the two-copper pair-only bid is a confirmed offer I can accept.
- zu Zug 105 (notiert vor Zug 106): Narration claims the sale closed and we climbed to the Guild, but the HUD still shows me at the claw-cutter's shop at 12:23 with no coin recorded — so I repeat the move and will trust the next System result.
- zu Zug 106 (notiert vor Zug 107): Contradiction resolved by the newest result: the claws were never sold and I hold no coin, despite the earlier narration — yet the HUD confirms we did reach the Guild hall with the keeper.
- zu Zug 108 (notiert vor Zug 109): Four silver actually received this time and confirmed by narration; Brannoc offered free lodging at the dovecote as a recurring friendly location.
- zu Zug 111 (notiert vor Zug 112): Contract confirmed ACTIVE; the part for reaching is done and the partial payout would be 30 cp, but I'll try the recovery first. Tam went pink and stuck to his 'edge of town' promise.
- zu Zug 115 (notiert vor Zug 116): Level 3 confirmed, 8 Silver 9 Copper on hand; guild turn-in went smoothly at the desk.
- zu Zug 116 (notiert vor Zug 117): #assign with DEX was rejected as unknown stat; Free Stat Points read 10 despite the level-up note saying 5.
- zu Zug 117 (notiert vor Zug 118): 5 free Stat Points remain after assigning 5 of the 10; engine-level discrepancy but assignments succeeded.
- zu Zug 122 (notiert vor Zug 123): Combat panel shows her at 9 HP; Razor Cut 24–29 damage should end it. Note the panel lists some defenses in German.
- zu Zug 123 (notiert vor Zug 124): Quest HUD already shows 1/1 defeated. Engine offered a new skill, Keen Riposte, which I have not decided on yet — declining for now to keep actions simple.
- zu Zug 124 (notiert vor Zug 125): Engine refused turn-in as 'not at a Guild hall' while narration described me already at the front desk — location mismatch; HUD still says dovecote.
- zu Zug 125 (notiert vor Zug 126): Turn-in refused twice as 'not at a Guild hall': clerk says this is the Valedorn Crown Guildhall, contracts pay at the branch in Alderwatch — three days' walk back. HUD location shows dovecote despite narration placing me at the desk.
- zu Zug 126 (notiert vor Zug 127): Sleep still not actually performed; engine last said 'NOT ARRIVED — loft' though narration put me there.
- zu Zug 128 (notiert vor Zug 129): Sleep and recovery confirmed (HP/MP/STA full); got road food from Brannoc plus a lead: ferryman Oddric at Colder's Vale. Turn-in at the Alderwatch branch still pending.
- zu Zug 134 (notiert vor Zug 135): Brass weight lead dead here: Oddric knows neither Brannoc nor the weight, suggests a farrier named Odder at Alderwatch. Ferry is 1 cp a foot.
- zu Zug 135 (notiert vor Zug 136): Oddric confirmed the brass weight lead points to farrier Odder in Alderwatch, not him. Ferry crossed for 1 cp; now on the Alderwatch road.
- zu Zug 136 (notiert vor Zug 137): Contradiction: the engine said NOT ARRIVED and the HUD still shows the ferry path with Oddric present, but the narration put me inside Alderwatch at the smithy.
- zu Zug 137 (notiert vor Zug 138): Engine said NOT ARRIVED at Alderwatch while earlier narration put me there; this turn the HUD agrees I'm still on the road. Oddric is listed as present in the HUD despite the ferry having left.
- zu Zug 138 (notiert vor Zug 139): Now genuinely arrived in Alderwatch per HUD; the earlier smithy scene was premature narration, and the bandit fork happened after it but before the real arrival.
- zu Zug 139 (notiert vor Zug 140): Odder knows of a wandering brass weight only as ferryman's talk tied to Miller's Reach; Brannoc connection seems mistaken.
- zu Zug 141 (notiert vor Zug 142): Odder gave clear directions: towpath past the fulling rows, river on the right. Departure planned for morning given the late hour.
- zu Zug 143 (notiert vor Zug 144): Engine said no binding total was named and to ask for the exact total; confirming the twelve-copper cod version now.
- zu Zug 147 (notiert vor Zug 148): System keeps asking for a clarified trade statement; naming the innkeeper explicitly now.
- zu Zug 148 (notiert vor Zug 149): System keeps rejecting purchase phrasing; third attempt with explicit total — if it refuses again I'll drop the cot and just move on.
- zu Zug 150 (notiert vor Zug 151): System keeps re-asking for purchase confirmation; it now offered a specific option id, so I'm paying that card.
- zu Zug 151 (notiert vor Zug 152): The payment card offer.t290.8 lapsed unpaid; nothing changed hands despite the clarify loop resolving it. Will drop the purchase if it refuses again.
- zu Zug 152 (notiert vor Zug 153): The cot+supper purchase looped through clarify/offer ids three times without any card materializing; dropping it per plan.
- zu Zug 153 (notiert vor Zug 154): The pint purchase finally went through cleanly at 3 cp, booked after the reply. The cot is marked not binding — price not confirmed — so it stays unbought.
- zu Zug 154 (notiert vor Zug 155): Landlady confirmed pints don't settle Odder's debt — must be paid at his anvil in person.
- zu Zug 156 (notiert vor Zug 157): Tam confirmed no one has asked him about the brass weight — the trail may not lead by the river at all. Odder's debt is confirmed payable in person at his anvil, not at the inn.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t28 | 30 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t66 | 69 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t110 | 122 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Cull the road wolves of the East Verge** — expired (Zug 109)
  - Aufgabe: Kill 4 wolves at East Verge common. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 wolves killed at East Verge common.
- **Cull the tuskers of the Charcoalers' Road** — expired (Zug 109)
  - Aufgabe: Kill 2 boars at Charcoalers' Road kilns. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 boars killed at Charcoalers' Road kilns.
- **Secure Old Crown Catacombs, level 1** — expired (Zug 109), Dungeon loc.old_crown_catacombs Ebene 1
  - Aufgabe: Clear level 1 of Old Crown Catacombs. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Old Crown Catacombs is clear.
- **Cull one feline predator at Guildhall dovecote** — expired (Zug 109)
  - Aufgabe: Kill 1 feline predator at Guildhall dovecote. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 feline predator killed at Guildhall dovecote.
- **Recover the ferry-warden's tally horn from the drowned skiff** — expired (Zug 109)
  - Aufgabe: Recover the tally horn from the drowned skiff at Miller's Reach and bring it back to the Guild.
  - Endzustand: The tally horn is recovered from Miller's Reach and returned to the Guild.
- **The Dovecote Prowler** — active (Zug 119)
  - Aufgabe: Kill 1 feline predator at Guildhall dovecote. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 feline predator killed at Guildhall dovecote.
- **The Miller's brass wool-scale weight** — active (Zug 110) → completed (Zug 115)
  - Aufgabe: Recover the miller's brass wool-scale weight, lost at Miller's Reach, and bring it back to the Guild hall.
  - Endzustand: The miller's brass wool-scale weight is recovered from Miller's Reach and returned to the Guild hall.

## Auffälligkeiten

- Zug 11, Nachricht 21 (planner_repaired): the planner's first answer needed a repair
- Zug 20, Nachricht 39 (planner_repaired): the planner's first answer needed a repair
- Zug 30, Nachricht 59 (planner_repaired): the planner's first answer needed a repair
- Zug 35, Nachricht 70 (extraction_repaired): the extractor's first answer needed a repair
- Zug 48, Nachricht 96 (extraction_repaired): the extractor's first answer needed a repair
- Zug 55, Nachricht 110 (extraction_repaired): the extractor's first answer needed a repair
- Zug 57, Nachricht 114 (extraction_repaired): the extractor's first answer needed a repair
- Zug 59, Nachricht 117 (planner_repaired): the planner's first answer needed a repair
- Zug 67, Nachricht 133 (planner_repaired): the planner's first answer needed a repair
- Zug 71, Nachricht 142 (extraction_repaired): the extractor's first answer needed a repair
- Zug 77, Nachricht 153 (planner_repaired): the planner's first answer needed a repair
- Zug 81, Nachricht 162 (extraction_repaired): the extractor's first answer needed a repair
- Zug 83, Nachricht 165 (planner_repaired): the planner's first answer needed a repair
- Zug 86, Nachricht 171 (planner_repaired): the planner's first answer needed a repair
- Zug 92, Nachricht 183 (planner_failed): the planner failed: pay seq 2: the money "a copper" is no single amount in his message (money_not_found); quote his exact coin words, or null when he names none
- Zug 92, Nachricht 183 (planner_repaired): the planner's first answer needed a repair
- Zug 93, Nachricht 185 (planner_repaired): the planner's first answer needed a repair
- Zug 94, Nachricht 187 (planner_failed): the planner failed: pay seq 1: the money "a copper" is no single amount in his message (money_not_found); quote his exact coin words, or null when he names none
- Zug 94, Nachricht 187 (planner_repaired): the planner's first answer needed a repair
- Zug 97, Nachricht 193 (planner_failed): the planner failed: pay seq 1: the money "a copper" is no single amount in his message (money_not_found); quote his exact coin words, or null when he names none
- Zug 97, Nachricht 193 (planner_repaired): the planner's first answer needed a repair
- Zug 121, Nachricht 242 (extraction_repaired): the extractor's first answer needed a repair
- Zug 130, Nachricht 259 (planner_repaired): the planner's first answer needed a repair
- Zug 135, Nachricht 269 (planner_repaired): the planner's first answer needed a repair
- Zug 135, Nachricht 270 (extraction_repaired): the extractor's first answer needed a repair
- Zug 146, Nachricht 291 (planner_repaired): the planner's first answer needed a repair
- Zug 147, Nachricht 293 (planner_repaired): the planner's first answer needed a repair
- Zug 148, Nachricht 295 (planner_repaired): the planner's first answer needed a repair
- Zug 149, Nachricht 297 (planner_repaired): the planner's first answer needed a repair
- Zug 150, Nachricht 299 (planner_repaired): the planner's first answer needed a repair
- Zug 152, Nachricht 303 (planner_repaired): the planner's first answer needed a repair
- Zug 153, Nachricht 306 (extraction_repaired): the extractor's first answer needed a repair
- Runner-Hinweis (dem Spieler nicht gezeigt): Rename ChatRenaming chat…
- Spieler: 30× keine gültige JSON-Entscheidung (Züge 14, 18, 19, 23, 29, 32, 37, 39, 40, 41, 43, 45, 46, 48, 54, 57, 58, 85, 91, 102, 104, 108, 126, 133, 134, 143, 156, 159, 160)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 9, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon_price 1, engine_owned_detail 1, schema 18, engine_owned_fact 5, time_authority 8, thread_change 35, envelope 1, anchor_first_contact 3, attack_commitment 3, world_rule 7, quest 4, standpoint_evidence 5, regard_evidence 10, thread_source 4, entity_fact 1, npc_continuity 14, quest_dependency 7, pulse 1, regard_mood 1, coin_evidence 2, engine_recovery 1, time_cap 1, offer 4, anchor_absent 2, ambient 2, scene_context 9, knowledge_source 2, regard_value 2, anchor_scope 4, no_go 2, anchor_value 1, pc_inventory 3, regard_holder 1, guild_branch 1, guild_canon 1, travel_time 2, passage 1, arrival_evidence 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 29/160 Erstantworten ungültig (18.1 %); 30 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 171 | 20 | 1.0 s | 2.1 s | 14387 | 12544 | 115 | 40 | stop 171 | 0 |
| narrator | 139 | 0 | 4.2 s | 6.5 s | 12714 | 8960 | 525 | 111 | stop 139 | 0 |
| extract | 148 | 9 | 5.2 s | 15.7 s | 16033 | 13696 | 530 | 235 | stop 148 | 0 |
| board | 3 | 1 | 7.2 s | 7.8 s | 3662 | 3328 | 1561 | 300 | stop 3 | 0 |
| forge | 1 | 0 | 1.0 s | 1.0 s | 399 | 0 | 66 | 0 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 58:49 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 13.5 s) | 0:28 min |
| 160 Züge, Spiel (Senden bis HUD nach der Extraktion) | 46:09 min — Median 15.7 s, p90 28.7 s, max 57.1 s |
| 160 Züge, Spieler-Entscheidung | 3:32 min — Median 1.1 s, 30 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 3:44 min / 0:20 min / 11:56 min / 19:16 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 18.6 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 12:25 min, 80 Züge ≈ 24:51 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 83 | – | 57.1 s | 15.7 s |
| Spiel | 71 | – | 55.6 s | 15.7 s |
| Provider extract | 83 | 247 | 44.0 s | 5.2 s |
| Provider extract | 71 | 209 | 41.3 s | 5.2 s |
| Provider extract | 126 | 365 | 32.5 s | 5.2 s |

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
