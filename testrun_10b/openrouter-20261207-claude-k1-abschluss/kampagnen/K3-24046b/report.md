# Avereth Live-Test 20261208-002830Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** **unvollständig**: nicht alle Pflicht-Etappen von der Engine nachgewiesen — the player reported done; 1/2 required reached; open: open_run_duration
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** rogue (rogue.razor_cut, rogue.evasive_step) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Rogue: a resourceful scout who remembers names, keeps a budget and prefers to see the ground before committing.
- **Züge:** 79 · **Dauer:** 27:21 min · **LLM-Aufrufe der Engine/des Erzählers:** 217
- **Beobachtete Abdeckung:** 12 unterschiedliche gebuchte Reiseziele · 4 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 8
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | ac67d8aa3677 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8926, Start 15.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/K3-24046b/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/K3-24046b/api/v1/models: 434 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, z-ai/glm-5.2:tee, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 41 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261208-002830Z-roadside_livelihood“, Seed 24046 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select base class | public roadside verge outside Glassmere | 80/60 | 2.9 s |
| 2 | I choose Razor Cut and Evasive Step as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation | public roadside verge outside Glassmere | 80/60 | 2.7 s |
| 3 | I walk along the road toward the nearby town of Glassmere, keeping an eye out for travelers or a notice board. | Erzähler | creation_complete | Enter town and find work leads | Glassmere | 80/60 | 14.7 s |
| 4 | I read the fresh notices on the board before joining the gate queue. | Erzähler | open_run_duration | Find work leads on the notice board | Glassmere | 80/60 | 31.6 s |
| 5 | "Morning. Adventurer, here for Guild work and lodging," I say, and pay the gate toll if asked. | Erzähler | open_run_duration | Enter Glassmere and head to the Guild hall | Glassmere | 80/60 | 22.8 s |
| 6 | I push through the oak door into the Guild hall and look for the contract board. | Erzähler | open_run_duration | Enter the Guild hall and check the contract board | Adventurers' Guild hall, Glassmere | 80/60 | 55.6 s |
| 7 | I register with the clerk, then check the contract details for the plumb line errand and accept it. | Erzähler | open_run_duration | Register and take a safe first contract | Adventurers' Guild hall, Glassmere | 80/60 | 12.2 s |
| 8 | #status | System (Befehl) | open_run_duration | Check funds before paying the two silver registration fee | Adventurers' Guild hall, Glassmere | 80/60 | 2.8 s |
| 9 | I pay the two silver registration fee and sign my name in the ledger. | Erzähler | open_run_duration | Pay the fee to complete Guild registration | Adventurers' Guild hall, Glassmere | 80/60 | 14.2 s |
| 10 | Now that I'm registered, I take the plumb line errand slip from the Novice board and accept the contract. | Erzähler | open_run_duration | Accept the plumb line errand now that registration is complete | Adventurers' Guild hall, Glassmere | 80/60 | 27.2 s |
| 11 | I head out the Southgate and follow the stream path toward the old crossing ford, asking locals the way when I get there. | Erzähler | open_run_duration | Travel to the ford for the plumb line contract | Adventurers' Guild hall, Glassmere | 80/60 | 18.5 s |
| 12 | I walk the scoured downstream bank, searching the silt and flood debris along the waterline for the brass plumb line. | Erzähler | open_run_duration | Search the ford bank for the plumb line | Adventurers' Guild hall, Glassmere | 80/60 | 27.8 s |
| 13 | I travel out the Southgate along the stream path to the old crossing ford, and once there I search the outside of the bends in the first thr… | Erzähler | open_run_duration | Reach the ford and search for the plumb line per the crew man's lead | the old crossing ford on the Glassmere stream | 80/60 | 14.5 s |
| 14 | I walk the outside of the first bends downstream along the near bank, probing the combed silt and flattened sedge for the heavy brass plumb … | Erzähler | open_run_duration | Recover the plumb line at the ford | the old crossing ford on the Glassmere stream | 80/60 | 13.4 s |
| 15 | I wade the shallow gravel bed by the stepping stones and search along the iron staple and its chain-ring for the missing plumb line. | Erzähler | open_run_duration | Search the ford shallows after the bank search failed | the old crossing ford on the Glassmere stream | 80/60 | 20.9 s |
| 16 | I take the brass plumb line and head back along the stream path toward Glassmere, meaning to turn the contract in at the Guild hall. | Erzähler | open_run_duration | Recover the plumb line and return to turn in the contract | Adventurers' Guild hall, Glassmere | 80/60 | 16.0 s |
| 17 | #assign PER 2 DEX 2 WIL 1 | System (Befehl) | open_run_duration | Spend the 5 free stat points on scouting-relevant stats | Adventurers' Guild hall, Glassmere | 80/60 | 2.7 s |
| 18 | #assign PER 2 AGI 2 WIL 1 | System (Befehl) | open_run_duration | Spend the 5 free stat points with correct stat names | Adventurers' Guild hall, Glassmere | 80/60 | 2.7 s |
| 19 | I look over the Novice board for a new contract that pays better than digging or lens work, and check what the clerk has posted. | Erzähler | open_run_duration | Find a next worthwhile job at the Guild board | Adventurers' Guild hall, Glassmere | 80/60 | 18.9 s |
| 20 | I take the boar contract from the board and accept it with the clerk, asking if there's anything in it about the orchard's layout or where t… | Erzähler | open_run_duration | Accept the two-kill boar contract as a level-appropriate next job | Adventurers' Guild hall, Glassmere | 80/60 | 14.5 s |
| 21 | I ask to see the contract details for the boar job before heading out. | Erzähler | open_run_duration | Read the boar contract details before travelling | Adventurers' Guild hall, Glassmere | 80/60 | 9.2 s |
| 22 | I head out on the south track to Dossan Mehre's orchard and, when I arrive at the north gate, ask for Dossan and where the boars have been b… | Erzähler | open_run_duration | Travel to the orchard and scout with the keeper before hunting | the orchard rows and hedge line south of Glassmere | 80/63 | 19.9 s |
| 23 | I'll take that water, then move up the water-side rows in daylight, keeping an eye out for the boars in the hedge shade as I go. | Erzähler | open_run_duration | Accept water and scout toward the boars along the rows, not the ditch | the water-side pear rows | 80/64 | 27.2 s |
| 24 | I strike at Wild Boar A the moment it commits to the charge, aiming for the neck as it comes between the trunks. | Engine (Menü/Rückfrage) | open_run_duration | Fight the closer old boar on my chosen ground | the water-side pear rows | 80/64 | 4.1 s |
| 25 | Razor Cut, aimed at Wild Boar A's neck as it charges between the trunks. | Erzähler | open_run_duration | Fight the charging boar with my learned skill | the water-side pear rows | 80/64 | 10.0 s |
| 26 | Razor Cut at Wild Boar A's neck now that it's engaged. | Erzähler | open_run_duration | Fight the charging boar with Razor Cut at engaged range | the water-side pear rows | 63/64 | 9.0 s |
| 27 | Razor Cut again at Wild Boar A's neck as it comes on. | Erzähler | open_run_duration | Keep on the offensive — finish the boar at engaged range | the water-side pear rows | 47/64 | 17.1 s |
| 28 | Razor Cut again at Wild Boar A's neck to finish it. | Erzähler | open_run_duration | Finish the wounded boar before the second one closes | the water-side pear rows | 47/64 | 15.1 s |
| 29 | #assign WIL 2 VIT 2 DEX 1 | System (Befehl) | open_run_duration | Spend level-up points on toughness and staying power | the water-side pear rows | 47/64 | 2.8 s |
| 30 | #assign WIL 2 VIT 2 AGI 1 | System (Befehl) | open_run_duration | Spend level-up points on the correct stat list | the water-side pear rows | 47/64 | 3.0 s |
| 31 | I move up the row carefully, keeping to the hedge side, and follow the direction the young boar went toward the orchard's end. | Erzähler | open_run_duration | Track the departing second boar before deciding to press on or leave | the water-side pear rows | 47/64 | 13.6 s |
| 32 | I scout the thorn tunnel and the edge of the slope cautiously, looking for the young boar's trail and any sign it waits in cover before I co… | Erzähler | open_run_duration | Locate the second boar safely before engaging | the water-side pear rows | 47/64 | 16.5 s |
| 33 | I move down the pushed line fast while the young boar's back is still turned, closing on the wallow, and strike with Razor Cut the moment I'… | Erzähler | open_run_duration | Ambush the second boar before it notices me | the water-side pear rows | 47/64 | 16.9 s |
| 34 | I strike with Razor Cut at the young boar's neck as it bunches to charge. | Erzähler | open_run_duration | Kill the second boar to finish the 2-kill contract | the water-side pear rows | 39/64 | 12.4 s |
| 35 | I finish it — a Basic Attack at the wounded boar before it collapses or charges again. | Erzähler | open_run_duration | Kill the second boar to complete the 2-kill contract | the water-side pear rows | 39/64 | 13.3 s |
| 36 | I head back up through the thorn tunnel toward the road to Glassmere, and if I reach the Guild hall without trouble, I turn in the boar cont… | Erzähler | open_run_duration | Return to the Guild and turn in the finished contract | Glassmere | 39/67 | 21.7 s |
| 37 | I walk up to the Guild counter and turn in the boar contract slip with the two hides and tusks. | Erzähler | open_run_duration | Turn in the finished boar contract at the Guild hall | Glassmere | 39/67 | 15.7 s |
| 38 | I enter the Adventurers' Guild hall in Glassmere and, once at the counter, turn in the boar contract slip with the two hides and tusks. | Erzähler | open_run_duration | Turn in the finished 2-kill boar contract | Adventurers' Guild hall, Glassmere | 39/68 | 25.8 s |
| 39 | #assign DEX 2 WIL 2 VIT 1 | System (Befehl) | open_run_duration | Spend the 5 free stat points from leveling to 4 on a rogue's mix | Adventurers' Guild hall, Glassmere | 39/68 | 3.1 s |
| 40 | #assign AGI 2 WIL 2 VIT 1 | System (Befehl) | open_run_duration | Spend the 5 free stat points on a rogue's mix with correct stat names | Adventurers' Guild hall, Glassmere | 39/68 | 3.4 s |
| 41 | I ask the clerk whether the brokerage tally for my hide and tusk sale has come back, and what the board has open for a novice. | Erzähler | open_run_duration | Check sale proceeds and look for the next job | Adventurers' Guild hall, Glassmere | 39/68 | 24.2 s |
| 42 | I take the wildcat contract from the board and tell the clerk I'll accept that one. | Erzähler | open_run_duration | Accept the small wildcat contract — safest fit for my injuries | Adventurers' Guild hall, Glassmere | 39/68 | 10.3 s |
| 43 | I take the sealed slip and head for the drover's road south of the orchards to scout the grass edge near the culvert before dusk. | Erzähler | open_run_duration | Begin the accepted wildcat hunt near its likely dusk hours | public roadside verge outside Glassmere | 39/70 | 18.3 s |
| 44 | I draw my knife, keep my side turned from it, and watch which way the wildcat commits before moving. | Erzähler | open_run_duration | Face the wildcat cautiously — it's SHORT, I'm wounded | public roadside verge outside Glassmere | 39/70 | 12.1 s |
| 45 | I back toward the culvert arch so the stone and ditch guard my flank, and keep watching the cat's slide for the moment it commits. | Erzähler | open_run_duration | Turn the wildcat's flanking move into a controlled position before it springs | public roadside verge outside Glassmere | 39/70 | 12.9 s |
| 46 | I set my feet and brace against the culvert stone, knife low, and stab to meet the wildcat when it springs at me. | Engine (Menü/Rückfrage) | open_run_duration | Fight the charging wildcat at the arch | public roadside verge outside Glassmere | 39/70 | 4.9 s |
| 47 | Razor Cut | Erzähler | open_run_duration | Answer the skill clarify with my knife skill | public roadside verge outside Glassmere | 39/70 | 12.6 s |
| 48 | I cut with Razor Cut at the wildcat as it closes on me at the stone. | Erzähler | open_run_duration | Fight the engaged wildcat with my knife skill | public roadside verge outside Glassmere | 39/70 | 9.9 s |
| 49 | I retrieve the pelt, claw and fangs and head back through the west road to the Guild hall in Glassmere to report the wildcat kill. | Erzähler | open_run_duration | Turn in the completed wildcat contract at the Guild hall | Adventurers' Guild hall, Glassmere | 39/73 | 15.6 s |
| 50 | #assign VIT 3 WIL 2 | System (Befehl) | open_run_duration | Spend level-up points on toughness and will before resting | Adventurers' Guild hall, Glassmere | 39/73 | 3.4 s |
| 51 | I ask the clerk where a man finds a cheap bed and someone to stitch a torn flank tonight — I'll pay for a room and a bandaging. | Erzähler | open_run_duration | Recover from wounds before taking new work | Adventurers' Guild hall, Glassmere | 39/73 | 13.4 s |
| 52 | I thank the clerk and head for Widow Ansh on Chandler's Row; once there, I ask her to stitch the torn flank, telling her the Guild sent me. | Erzähler | open_run_duration | Get wounds treated, then find lodging | Widow Ansh's leech house, Chandler's Row | 39/74 | 17.1 s |
| 53 | I pay her the two coppers for the stitching and thank her, then head for the Lens and Ladle to take a common bunk for the night. | Erzähler | open_run_duration | Pay for treatment, then get lodging and rest | The Lens and Ladle | 39/75 | 17.3 s |
| 54 | Both — a common bunk and supper. What's the price together? | Erzähler | open_run_duration | Book lodging and a meal for the night | The Lens and Ladle | 39/75 | 13.7 s |
| 55 | I hand her the three coppers for the bunk and supper. | Erzähler | open_run_duration | Pay for lodging and a meal, then eat and sleep until morning | The Lens and Ladle | 39/75 | 14.9 s |
| 56 | I sleep until morning at the Lens and Ladle. | Erzähler | open_run_duration | Rest through the night to recover | The Lens and Ladle | 130/88 | 11.5 s |
| 57 | Just the water, thank you — and I ask whether she's heard anything about work around town worth a strong back. | Erzähler | open_run_duration | Free breakfast, then ask the innkeeper for leads on work | The Lens and Ladle | 130/88 | 15.8 s |
| 58 | Cellar work doesn't beat the Guild — I'm headed there. I thank her, drink the water, and walk to the Guild hall to see the contract board. | Erzähler | open_run_duration | Head to the Guild for real work | Adventurers' Guild hall, Glassmere | 130/88 | 27.3 s |
| 59 | I take the wildcat cull contract — that's the kind of job I like. I accept it and ask the clerk where the roadside sightings have been. | Erzähler | open_run_duration | Accept the wildcat cull and learn where to hunt | Adventurers' Guild hall, Glassmere | 130/88 | 11.5 s |
| 60 | I head south along the orchard road to the culvert and scout the verge for the wildcat. | Erzähler | open_run_duration | Travel to the culvert verge and hunt the wildcat | public roadside verge outside Glassmere | 130/88 | 12.7 s |
| 61 | I find a spot downwind of the flattened grass with the vole, settle in out of sight, and wait quietly for the wildcat to come back for its k… | Erzähler | open_run_duration | Stake out the bait spot since tracking failed | public roadside verge outside Glassmere | 130/88 | 17.5 s |
| 62 | I hold perfectly still and let it come to the vole — the moment it's over the kill in the open, I attack it with my dagger. | Erzähler | open_run_duration | Ambush the wildcat at the bait | public roadside verge outside Glassmere | 130/88 | 16.3 s |
| 63 | I rush the thirty yards to the culvert mouth and attack the wildcat with my dagger, closing before it can bolt into the arch. | Erzähler | open_run_duration | Close to engaged range and strike the wildcat | public roadside verge outside Glassmere | 130/88 | 18.2 s |
| 64 | I ask Bendrick if his dog could drive the cat out of the arch toward me — I'll set up downwind of the mouth and take it as it breaks cover. | Erzähler | open_run_duration | Coordinate with Bendrick to flush the wildcat into range | public roadside verge outside Glassmere | 130/88 | 17.3 s |
| 65 | I wait still and low in the nettle by the culvert mouth, dagger ready, and let the dog's drive break cover — I take the cat the instant it c… | Erzähler | open_run_duration | Ambush the flushed wildcat at the culvert mouth | public roadside verge outside Glassmere | 130/88 | 13.7 s |
| 66 | I strike the wildcat with my dagger the moment its shoulder passes my boot. | Erzähler | open_run_duration | Attack the wildcat now engaged at my position | public roadside verge outside Glassmere | 130/88 | 12.6 s |
| 67 | I close the gap and finish it with a basic attack. | Erzähler | open_run_duration | Kill the wounded wildcat before it can escape | public roadside verge outside Glassmere | 130/88 | 19.9 s |
| 68 | I'll take that walk to your pens to get the arm seen to, Bendrick — and as for the body, let's settle it there; I'll ask the Guild how they … | Erzähler | open_run_duration | Follow Bendrick to the pens, clean the wounds, and settle the carcass question before turn… | Bendrick's sheep pens | 130/88 | 25.6 s |
| 69 | "I honestly don't know, Bendrick — I'll ask the Guild when I turn the cull in. If they take the body in, I'll bring word and you can have fi… | Erzähler | open_run_duration | Answer Bendrick about the carcass and settle the skinning arrangement | Bendrick's sheep pens | 130/88 | 18.5 s |
| 70 | I take the sacking bundle and head down the lane to town to reach the Guild hall, then ask how they want proof for the wildcat cull and turn… | Erzähler | open_run_duration | Turn in the cull at the Guild hall | Adventurers' Guild hall, Glassmere | 130/88 | 23.8 s |
| 71 | "The board, please — I'm looking for my next job. Anything suitable for a novice hunter?" I also ask whether the Guild buys wildcat pelts an… | Erzähler | open_run_duration | Turn in done; look for the next contract and sell the pelt | Adventurers' Guild hall, Glassmere | 130/88 | 20.3 s |
| 72 | I ask the clerk to show me the full details on the boar contract while I consider it, then decide. | Erzähler | open_run_duration | Read contract details before accepting | Adventurers' Guild hall, Glassmere | 130/88 | 18.8 s |
| 73 | I'll take the Grindmaster's sighting rule contract — quest level 1 suits me best. Please mark me as taking it, then I'm off to the hunters' … | Erzähler | open_run_duration | Accept the sighting rule quest and sell loot | the hunter's exchange off the orchard road | 130/88 | 35.0 s |
| 74 | I'll take the sixteen now, in coin, the whole lot — pelt, claws and fangs together. | Erzähler | open_run_duration | Accept the trader's flat offer of sixteen copper for the wildcat goods | the hunter's exchange off the orchard road | 130/88 | 28.9 s |
| 75 | I pocket the coin and head south along the orchard road to the old crossing ford on the Glassmere stream, then scout the bank and shallows f… | Erzähler | open_run_duration | Pursue the active retrieval quest at the ford | the old crossing ford on the Glassmere stream | 130/88 | 14.2 s |
| 76 | I walk the near bank along the combed silt stretch and search the shallows and gravel beds for the brass sighting rule. | Erzähler | open_run_duration | Search the ford shallows for the rule | the old crossing ford on the Glassmere stream | 130/88 | 17.3 s |
| 77 | I take the brass sighting rule and wade back to dry bank, then start back north to the Grindmaster's shop to return it. | Erzähler | open_run_duration | Retrieve the rule and head back to the Grindmaster | lens-grinding shop off Founders' Walk | 130/88 | 23.3 s |
| 78 | "I'm Guild, yes — the sighting rule's found. The Grindmaster in, or can you take charge of it for him?" | Erzähler | open_run_duration | Turn in the brass sighting rule at the shop | lens-grinding shop off Founders' Walk | 130/88 | 21.6 s |
| 79 | I keep the rule on me — thanks, I'll take the paper to the Guild hall myself — and head there to turn in the Grindmaster's sighting rule con… | Erzähler | open_run_duration | Turn in the retrieval quest at the Guild hall | Adventurers' Guild hall, Glassmere | 130/88 | 16.3 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 6 (notiert vor Zug 7): Board shows guild registration still pending; level-1 Rogue with low funds.
- zu Zug 8 (notiert vor Zug 9): Status panel shows no coin total, so affordability of the 2 silver fee is unconfirmed until the System answers.
- zu Zug 10 (notiert vor Zug 11): Contract now ACTIVE with 45 copper payout; possible fallback pay if the ford turns up nothing.
- zu Zug 11 (notiert vor Zug 12): Engine said NOT ARRIVED, but the newest narration places me at the old crossing; treating that as current. HUD still shows the reach goal open.
- zu Zug 12 (notiert vor Zug 13): The engine twice rejected travel narration as NOT ARRIVED; narration described the ford but the System kept me at the Guild hall. The crew man's lead: heavy tool, chain still on it, likely in deep silt on the outside of the bends within three hundred paces.
- zu Zug 14 (notiert vor Zug 15): Quest panel confirms a fallback of 22 cp if the plumb line stays unrecovered; the bank search at 300 paces found nothing.
- zu Zug 17 (notiert vor Zug 18): Quest paid out and I levelled to 2; DEX is not a valid stat name here — AGI appears to be the correct term.
- zu Zug 18 (notiert vor Zug 19): Level 2, stats assigned (PER 8, AGI 8, WIL 6), 7s5c on hand; Guild payout confirmed despite the Quest XP line showing only 15/200.
- zu Zug 23 (notiert vor Zug 24): Two boars confirmed in the rows; Boar A HP 68 (SHORT), B 41 (MEDIUM). Awareness of both is unlisted — I may have been spotted.
- zu Zug 25 (notiert vor Zug 26): Engine requires declared movement to close range for Razor Cut; boar A is now ENGAGED.
- zu Zug 26 (notiert vor Zug 27): Boar B now closing to MEDIUM, still unaware of me.
- zu Zug 27 (notiert vor Zug 28): Boar B listed as 'unknown' awareness but narrator shows it watching us both.
- zu Zug 29 (notiert vor Zug 30): DEX isn't a valid stat here; AGI is.
- zu Zug 31 (notiert vor Zug 32): Contract shows 1/2 kills; second boar's location unconfirmed.
- zu Zug 32 (notiert vor Zug 33): Boar B confirmed at the wallow, unaware, LONG away across open downhill grass; my leg makes speed costly.
- zu Zug 33 (notiert vor Zug 34): HUD lags behind narrator: it still lists Boar B as unaware/not in sight, but the scene has it ENGAGED and facing me.
- zu Zug 34 (notiert vor Zug 35): HUD now correctly shows Boar B ENGAGED and aware at 13/41 HP; my HP down to 39.
- zu Zug 35 (notiert vor Zug 36): Contract READY for turn-in per engine; loot and XP confirmed; HP 39/100 with a bad hip and ribs — trip back should be careful.
- zu Zug 36 (notiert vor Zug 37): Narrator confirms I'm at the Guild hall doors; previous engine refusal was only because I wasn't there yet.
- zu Zug 37 (notiert vor Zug 38): Engine twice refused turn-in as 'not at a Guild hall' even after narrator placed me at the counter — making the destination explicit this time.
- zu Zug 38 (notiert vor Zug 39): Level 4 confirmed, 5 free points, paid 75 cp for the boar contract; two hides/tusks left in the Guild brokerage drawer pending sale tally. Lens-grinding shop and cellar-digging job posted as options.
- zu Zug 39 (notiert vor Zug 40): Refusal earlier was due to stat name: engine uses AGI, not DEX.
- zu Zug 41 (notiert vor Zug 42): Brokerage tally for hides/tusks (~8-9 cp) comes later under my name at the counter. Clerk confirms papers are accepted through him, not the wall.
- zu Zug 43 (notiert vor Zug 44): Engine blocked 'take the sealed slip' as already held; contract confirmed ACTIVE 0/1. Wildcat HP 30/30, SHORT, aware, 11-12 paces off.
- zu Zug 48 (notiert vor Zug 49): Contract shows 1/1 defeated, so the hunt is done — but it must be ACTIVE and turned in at a Guild hall. HP 39/110, badly wounded; rest needed after.
- zu Zug 49 (notiert vor Zug 50): Level 5, +5 free points; contract turned in for 35 cp; wallet 1G8S5C.
- zu Zug 50 (notiert vor Zug 51): Contract paid 35 cp; wallet 1G8S5C. Clerk offers board talk — need actual lodging and healing before morning.
- zu Zug 51 (notiert vor Zug 52): Wallet 1G8S5C; HP 39/110, torn flank untreated. Clerk: leech charges by the wound (~2 cp); Ladle bunks 2 cp, private 8 cp.
- zu Zug 52 (notiert vor Zug 53): Widow Ansh confirmed: two coppers for the sewing. Then the Ladle bunk at 2 cp as the clerk said.
- zu Zug 57 (notiert vor Zug 58): Two strong leads besides the Guild: cellar digging at Weaver's Row 9 and lens shop at 3 cp/day.
- zu Zug 66 (notiert vor Zug 67): Combat panel shows only ENGAGED attacks, though cat is SHORT; will re-read after this turn.
- zu Zug 68 (notiert vor Zug 69): Quest shows 1/1 defeated and READY for turn-in; pelt and claws are confirmed loot, not yet inventory-checked.
- zu Zug 70 (notiert vor Zug 71): Cull paid 45 cp on the slip alone; wallet now 2G 2S 5C, level XP 205/500. Pelt and claws are confirmed loot but not yet sold.
- zu Zug 71 (notiert vor Zug 72): Clerk gave the pelt route: hunters' exchange, Cooper's Lane. Boar contract is quest level 2 — two above me as L1.
- zu Zug 73 (notiert vor Zug 74): Sighting Rule quest confirmed ACTIVE in HUD. Boar contract left on the board; might reconsider after the retrieval job.
- zu Zug 74 (notiert vor Zug 75): Trader finally confirmed the sixteen-copper sale after her first full tally was restated; pelt/claws/fangs now sold.
- zu Zug 78 (notiert vor Zug 79): Apprentice says the Grindmaster returns within the hour, but Guild pays who they pay — keeping the rule and the slip is the safer turn-in path.
- zu Zug 79 (notiert vor dem Ende): Quest payout confirmed: 4 silver, wallet 265 cp, XP 320/500. Clerk offered three new hunts for the afternoon.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t22 | 26 | 1 | – | nein | 1 | gewonnen, 230 XP |
| enc.t28 | 34 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t39 | 48 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t56 | 66 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **A Wildcat Taken to Prowling the Verge** — active (Zug 42) → completed (Zug 49)
  - Aufgabe: Kill 1 feral wildcat at the public roadside verge outside Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 feral wildcat killed at the public roadside verge outside Glassmere.
- **Boars Breaking the South Orchard** — active (Zug 20) → completed (Zug 38), READY
  - Aufgabe: Kill 2 wild boar at the orchard rows and hedge line south of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 wild boar killed at the orchard rows and hedge line south of Glassmere.
- **Goblins in the Old Quarry Workings** — expired (Zug 58)
  - Aufgabe: Kill 4 goblin at the disused slate quarry workings a half-day east of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 goblin killed at the disused slate quarry workings a half-day east of Glassmere.
- **Clear Glimmerdeep Grotto, Level 1** — expired (Zug 58), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **The Founder's Plumb Line, Left at the Ford** — active (Zug 10) → completed (Zug 16)
  - Aufgabe: The guild needs an apprentice or adventurer to go to the old crossing ford on the Glassmere stream and recover the master's brass plumb line, left behind when the survey crew was driven off by weather, and bring it back to the Guild hall.
  - Endzustand: The brass plumb line is returned to the Guild hall into Master Ebrith's keeping.
- **Cull the Roadside Wildcat** — active (Zug 59) → completed (Zug 70), READY
  - Aufgabe: Kill 1 feral wildcat at public roadside verge outside Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 feral wildcat killed at public roadside verge outside Glassmere.
- **The Grindmaster's Sighting Rule** — active (Zug 73) → completed (Zug 79)
  - Aufgabe: A grinding apprentice left the shop's brass sighting rule at the old crossing ford on the Glassmere stream when the shop's ferry load was unloaded there two days ago. Retrieve it and bring it back to the Guild.
  - Endzustand: The shop's brass sighting rule is recovered from the old crossing ford and returned to the Guild for the client.

## Auffälligkeiten

- Zug 23, Nachricht 46 (extraction_repaired): the extractor's first answer needed a repair
- Zug 38, Nachricht 75 (planner_repaired): the planner's first answer needed a repair
- Zug 53, Nachricht 106 (extraction_repaired): the extractor's first answer needed a repair
- Zug 55, Nachricht 109 (planner_repaired): the planner's first answer needed a repair
- Zug 68, Nachricht 136 (extraction_repaired): the extractor's first answer needed a repair
- Zug 70, Nachricht 139 (planner_repaired): the planner's first answer needed a repair
- Zug 74, Nachricht 147 (planner_repaired): the planner's first answer needed a repair
- Zug 77, Nachricht 154 (extraction_repaired): the extractor's first answer needed a repair
- Spieler: 11× keine gültige JSON-Entscheidung (Züge 13, 17, 35, 41, 45, 60, 62, 63, 64, 68, 73)
- Einrichtung: reload restored test chat "Avereth Live 20261208-002830Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 2, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: schema 7, ambient 4, passage 1, scene_context 2, arrival_evidence 1, travel_time 1, anchor_first_contact 1, pc_inventory 6, engine_owned_fact 1, regard_holder 1, attack_commitment 5, world_rule 3, quest_count 1, engine_owned 1, no_go 1, npc_continuity 2, guild_payout 2, thread_change 1, time_authority 4, guild_completion 1, offer 4, knowledge_source 1, party_decision 1, engine_booked 1, sale_evidence 3, quest 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 3 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 3 mit Erzähltext, 0 leer, 0 ohne Antwort; 3 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 11/80 Erstantworten ungültig (13.8 %); 11 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 73 | 4 | 1.5 s | 3.1 s | 14691 | 12544 | 110 | 45 | stop 73 | 0 |
| narrator | 70 | 0 | 5.3 s | 8.7 s | 13188 | 6400 | 463 | 83 | stop 70 | 3 |
| extract | 71 | 4 | 4.3 s | 8.9 s | 16537 | 13568 | 468 | 210 | stop 71 | 0 |
| board | 3 | 1 | 15.5 s | 17.7 s | 3602 | 0 | 1363 | 230 | stop 3 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 27:21 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 15.5 s) | 0:40 min |
| 79 Züge, Spiel (Senden bis HUD nach der Extraktion) | 20:55 min — Median 15.6 s, p90 27.2 s, max 55.6 s |
| 79 Züge, Spieler-Entscheidung | 2:23 min — Median 1.4 s, 11 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:30 min / 0:41 min / 6:51 min / 6:08 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 17.7 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 11:48 min, 80 Züge ≈ 23:36 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 6 | – | 55.6 s | 15.6 s |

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
