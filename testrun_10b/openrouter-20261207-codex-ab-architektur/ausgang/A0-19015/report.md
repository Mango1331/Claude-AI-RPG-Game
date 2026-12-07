# Avereth Live-Test 20261207-143426Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** repeated_model_failure — three model failures without mechanical progress
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** mage (mage.arcane_bolt, mage.blink) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Mage: a curious newcomer who listens to witnesses, follows promising leads and prepares for danger.
- **Züge:** 59 · **Dauer:** 24:42 min · **LLM-Aufrufe der Engine/des Erzählers:** 172
- **Beobachtete Abdeckung:** 12 unterschiedliche gebuchte Reiseziele · 0 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 17
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 851f62782682 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/workspace/av287-host/SillyTavern), isolierte Instanz auf Port 8135, Start 12.8 s |
| Browser | chromium 156.0.8078.79 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/A0-19015/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/A0-19015/api/v1/models: 428 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 37 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-143426Z-roadside_livelihood“, Seed 19015 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose the Mage base class. | Engine (Menü/Rückfrage) | creation_complete | Select Mage and then pick two starter skills | public roadside verge outside Glassmere | 80/60 | 2.8 s |
| 2 | I pick Arcane Bolt and Blink. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation | public roadside verge outside Glassmere | 80/72 | 2.7 s |
| 3 | I walk along the road toward the gates of Glassmere, looking for the Adventurers' Guild. | Erzähler | open_run_duration | Enter town and find the Guild to look for work | Adventurers' Guild hall, Glassmere | 80/72 | 26.4 s |
| 4 | I enter the Guild hall and look for a receptionist or clerk to register as a new adventurer. | Erzähler | open_run_duration | Register at the Guild and find work | Adventurers' Guild hall, Glassmere | 80/72 | 25.7 s |
| 5 | I pay the two silver fee and sign the ledger to register as a Novice. | Erzähler | open_run_duration | Pay registration and sign at the counter | Adventurers' Guild hall, Glassmere | 80/72 | 18.9 s |
| 6 | I walk to the board and read the five notices. | Erzähler | open_run_duration | Read the notice board to find suitable work | Adventurers' Guild hall, Glassmere | 80/72 | 13.1 s |
| 7 | I take the notice for The Apothecary's Dropped Satchel and ask the clerk to accept the contract. | Erzähler | open_run_duration | Accept the level-1 satchel retrieval quest | Adventurers' Guild hall, Glassmere | 80/72 | 12.0 s |
| 8 | I leave through the Gate Square gate, pay the two copper toll, and walk to the roadside verge to search for the apothecary's canvas satchel. | Erzähler | open_run_duration | Complete the satchel retrieval quest | Gate square of Glassmere | 80/72 | 24.6 s |
| 9 | I tell the guard: "Alaric, new Guild registrant. Here's two copper for the way out." I pay and sign the ledger. | Erzähler | open_run_duration | Pay toll and exit gate toward the verge | Gate square of Glassmere | 80/72 | 29.1 s |
| 10 | #pay dec.pay.t9.1 | System (Befehl) | open_run_duration | Pay the two copper exit toll | Gate square of Glassmere | 80/72 | 2.7 s |
| 11 | Toll paid, I walk out through the gate toward the roadside verge, aiming for the west verge past the first mile-marker where the satchel spi… |  | open_run_duration | Travel to the search location after paying | Gate square of Glassmere | 80/72 | 21.8 s |
| 12 | I walk out through the west gate and follow the road to the west verge past the first mile-marker, where the cart spilled its load. | Erzähler | open_run_duration | Travel to the roadside verge search location | public roadside verge outside Glassmere | 80/72 | 40.3 s |
| 13 | I walk down the slope to the culvert and pick up the dark shape in the grass. | Erzähler | open_run_duration | Search the man-made shape near the culvert for the satchel | public roadside verge outside Glassmere | 80/72 | 18.2 s |
| 14 | I sling the satchel over my shoulder and walk back toward the west gate of Glassmere to return it to the apothecary. | Erzähler | open_run_duration | Return the recovered satchel to the apothecary | Gate square of Glassmere | 80/72 | 15.5 s |
| 15 | #pay dec.pay.t14.1 | System (Befehl) | open_run_duration | Pay the two-copper re-entry toll at the west gate | Gate square of Glassmere | 80/72 | 2.8 s |
| 16 | I hand the soldier two copper for the re-entry toll and walk into Gate square, then take the satchel to the apothecary to return it. | Erzähler | open_run_duration | Pay toll with new offer and return satchel | Apothecary's shop | 80/72 | 40.8 s |
| 17 | "Alaric. No need to pay me — the satchel's back where it belongs." I give the apothecary a brief account of finding it in the verge-grass by… | Erzähler | open_run_duration | Return the satchel, give name and honest account, maybe earn goodwill or reward | Apothecary's shop | 80/72 | 31.9 s |
| 18 | I thank the apothecary, take the mint, and walk to the Guild hall to settle the recovery contract at their front desk. | Erzähler | open_run_duration | Settle the satchel recovery reward at the Guild hall | Adventurers' Guild hall, Glassmere | 80/72 | 22.0 s |
| 19 | "Understood — the satchel needs to come to this desk. If I bring the apothecary here with it, so the Guild can witness the handover to his s… | Erzähler | open_run_duration | Resolve the contract failure with the clerk by proposing the witnessed handover at the des… | Adventurers' Guild hall, Glassmere | 80/72 | 15.8 s |
| 20 | "Thank you — I'll get the apothecary to bring the satchel in himself. One question first: what's the sister's name and direction on your cli… | Erzähler | open_run_duration | Get the sister's details so the apothecary can arrange the witnessed handover at the desk | Adventurers' Guild hall, Glassmere | 80/72 | 22.7 s |
| 21 | I hurry back to the apothecary's shop and tell him the truth: the Guild needs the satchel brought to their desk for a witnessed handover to … | Erzähler | open_run_duration | Persuade the apothecary to bring the satchel to the Guild desk himself | Adventurers' Guild hall, Glassmere | 80/72 | 53.1 s |
| 22 | I stand at the counter while the clerk witnesses the handover of the satchel to the apothecary, and ask her to settle the contract and the f… | Erzähler | open_run_duration | Complete the witnessed handover and get the contract settled and paid | Adventurers' Guild hall, Glassmere | 80/72 | 22.7 s |
| 23 | "It came to me at the roadside verge outside Glassmere — I pulled it from the long grass by the culvert a hundred paces past the mile-marker… | Erzähler | open_run_duration | Correct the recovery record so the contract settles and the forty copper pays out | Adventurers' Guild hall, Glassmere | 80/72 | 32.7 s |
| 24 | I ask the apothecary to wait at the Guild for me, then head out the Gate to the roadside verge outside Glassmere and walk to the culvert a h… | Erzähler | open_run_duration | Visit the recorded recovery site so the contract's recovery line reads true | Culvert a hundred paces past the mile-marker | 80/72 | 26.5 s |
| 25 | I search the dark man-made shape half-hidden in the verge-grass by the culvert and the mud at its corner, where the signs show something sto… | Erzähler | open_run_duration | Properly visit the recovery site so the contract's recovery line reads true | Culvert a hundred paces past the mile-marker | 80/72 | 16.7 s |
| 26 | I return to the Guild hall and tell the clerk I've walked the verge and stood at the culvert where the satchel lay — the recovery site is no… | Erzähler | open_run_duration | Get the site visit recorded and the contract settled | Adventurers' Guild hall, Glassmere | 80/72 | 13.4 s |
| 27 | I ask the clerk plainly: since Merrow won't carry it in himself, could she amend the contract with a finder's fee so the witnessed handover … | Erzähler | open_run_duration | Settle the satchel contract via the finder's fee amendment the clerk suggested earlier | Adventurers' Guild hall, Glassmere | 80/72 | 14.6 s |
| 28 | I turn to Merrow: "The forty's Guild money either way — you lose nothing but your grudge. Set it on the counter and let the paper read true.… | Erzähler | open_run_duration | Persuade Merrow to place the satchel on the counter so the contract settles | Adventurers' Guild hall, Glassmere | 80/72 | 20.5 s |
| 29 | I ask the clerk to stamp the contract now — the satchel is on her counter for the sister's collection — and settle the forty copper to me. | Erzähler | open_run_duration | Settle the satchel contract and get paid | Adventurers' Guild hall, Glassmere | 80/72 | 9.9 s |
| 30 | I take the clerk's advice and go back out: I leave the Guild hall through the Gate and walk to the roadside verge outside Glassmere, to the … | Erzähler | open_run_duration | Satisfy the engine's recovery line by properly visiting the verge as contract holder | Culvert a hundred paces past the mile-marker | 80/72 | 17.5 s |
| 31 | I search the verge at the culvert mouth — the flattened grass, the hollow where the satchel lay, and the ditch edge — marking the recovery s… | Erzähler | open_run_duration | Satisfy the engine's REACH Roadside verge objective in person as contract holder | Culvert a hundred paces past the mile-marker | 80/72 | 10.6 s |
| 32 | Having now walked the verge in person since taking the contract, I return through the Gate to the Guild hall and tell the clerk: the recover… | Erzähler | open_run_duration | Get the verge visit registered so the contract can be stamped and paid | Adventurers' Guild hall, Glassmere | 80/72 | 18.9 s |
| 33 | I ask the clerk: "Where did Merrow go when he left? I'll find him and bring him back to this counter himself." | Erzähler | open_run_duration | Get Merrow to return and settle the contract himself | Adventurers' Guild hall, Glassmere | 80/72 | 13.2 s |
| 34 | I leave the Guild hall and head for Cordwainer's Row, looking for Merrow's apothecary shop on the south side of the square past the fountain… | Erzähler | open_run_duration | Find Merrow at his shop and bring him back to the counter | Apothecary's shop | 80/72 | 17.3 s |
| 35 | I speak to the man at the back counter past the waiting customer: "Master Merrow? I'm Alaric from the Guild — the clerk sent me plain word: … | Erzähler | open_run_duration | Persuade Merrow to bring the satchel to the Guild counter himself | Apothecary's shop | 80/72 | 19.9 s |
| 36 | I answer plainly: "The paper's search line still says the verge — I went to the culvert to make the recovery read true for you, and found yo… | Erzähler | open_run_duration | Answer Merrow's question and walk him to the Guild counter | Apothecary's shop | 80/72 | 19.6 s |
| 37 | I walk back with Merrow to the Guild hall and at the clerk's counter tell her: "Master Merrow brought his satchel in himself — settle the pa… | Erzähler | open_run_duration | Bring Merrow to the clerk and have the contract settled | Adventurers' Guild hall, Glassmere | 80/72 | 21.3 s |
| 38 | I say to Merrow: "Her paper wants it recovered on the verge itself — my visit was before the contract was stamped. Walk out to the culvert w… | Erzähler | open_run_duration | Complete the REACH objective at the verge with Merrow present | Culvert a hundred paces past the mile-marker | 80/72 | 17.5 s |
| 39 | I answer: "You don't hand it from the ditch — you stand where you dropped it, then walk it back up the road to her counter with me beside yo… | Erzähler | open_run_duration | Fulfil the clerk's condition: Merrow walks the satchel back with me and we turn it in | Adventurers' Guild hall, Glassmere | 80/72 | 27.3 s |
| 40 | I say to the clerk: "Then close it now — I'm standing at your counter and the paper's clean." I turn in the satchel contract and take the fo… | Erzähler | open_run_duration | Close the settled contract at the Guild counter | Adventurers' Guild hall, Glassmere | 80/72 | 19.8 s |
| 41 | I take the slip and say to the clerk: "Then the finding has to be mine, on the verge, after the stamp. Can I take the satchel out past the m… | Erzähler | open_run_duration | Get the clerk's ruling on how to make the recovery line read true | Adventurers' Guild hall, Glassmere | 80/72 | 19.8 s |
| 42 | I take the slip and say, "Then that's the road I'll walk." I head out the road past the mile-marker to the roadside verge and search it hone… | Erzähler | open_run_duration | Search the verge as the clerk's plain road offers | Adventurers' Guild hall, Glassmere | 80/72 | 12.0 s |
| 43 | I walk back to the Guild hall before it shuts and tell the clerk plainly: "I quartered the verge and the far ditch till the bell — the groun… | Erzähler | open_run_duration | Report the honest failed search and accept whatever the paper owes | Adventurers' Guild hall, Glassmere | 80/72 | 28.7 s |
| 44 | I say to the clerk: "You have me — I stood at your desk and dressed it up as a walk. Here is the truth as it actually happened: Merrow told … | Erzähler | open_run_duration | Come clean and name what Merrow let slip | Adventurers' Guild hall, Glassmere | 80/72 | 17.2 s |
| 45 | I leave the Guild hall, find lodging for the night in Glassmere, and sleep until morning. | Erzähler | open_run_duration | Recover overnight; return to the clerk tomorrow with the truth or a real recovery | the Lens and Ladle inn | 80/72 | 13.5 s |
| 46 | I say to the innkeeper: "Room for the night and sup as well — what's the total for both?" | Erzähler | open_run_duration | Get a binding total for room and supper before paying | the Lens and Ladle inn | 80/72 | 12.5 s |
| 47 | I put five copper on the counter for room and sup together and take the key. | Erzähler | open_run_duration | Pay the confirmed total and lodge for the night | the Lens and Ladle inn | 80/72 | 12.4 s |
| 48 | I take the key, eat the supper when the boy rings the pot, and then go up to the room and sleep until morning. | Erzähler | open_run_duration | Take the paid lodging, eat, and actually sleep overnight | attic room | 80/72 | 17.1 s |
| 49 | I settle on the straw mattress and sleep through the night until morning. | Erzähler | open_run_duration | Complete the paid lodging's overnight sleep | attic room | 80/72 | 19.5 s |
| 50 | I come downstairs, eat the bacon if it's offered, and tell the innkeeper I'm off to find Merrow — I have an account to settle with a walk to… | Erzähler | open_run_duration | Set out in the morning to arrange the true recovery walk with Merrow | attic room | 80/72 | 31.0 s |
| 51 | I eat the bacon, then head for Candlemaker's Row to find Merrow at the apothecary's blue door. | Erzähler | open_run_duration | Find Merrow and settle the account before the evening bell | The apothecary's shop with the blue door | 80/72 | 27.0 s |
| 52 | I tell her: "I'm Alaric, the Novice from last night — I need Merrow to walk the verge with me before the evening bell. Where at the Guild wi… | Erzähler | open_run_duration | Settle the account by finding Merrow and doing the recovery walk together | The apothecary's shop with the blue door | 80/72 | 23.1 s |
| 53 | I step between the watchwoman and the apprentice with my hands up. "Easy, both of you. Boy — the apothecary's canvas satchel. Do you know wh… | Erzähler | open_run_duration | Break up the quarrel and question the satchel boy about the satchel | The apothecary's shop with the blue door | 80/72 | 19.8 s |
| 54 | I tell the watchwoman plainly: "The boy carried it at Merrow's sister's instruction — wrapped in oilcloth, left at the tollhouse on the verg… | Erzähler | open_run_duration | Turn the quarrel toward the truth: the sister sent the satchel out | The apothecary's shop with the blue door | 80/72 | 17.0 s |
| 55 | I tell her: "The account will keep — Merrow said so this morning, his words. Right now the watch is chasing that satchel past the tollhouse.… | Erzähler | open_run_duration | Learn from the assistant where the oilcloth-wrapped satchel was headed after the tollhouse | The apothecary's shop with the blue door | 80/72 | 18.5 s |
| 56 | I tell her: "The ledger can wait for Merrow. I'm walking the verge road to the tollhouse now — if the barge is the sister's doing, someone s… | Erzähler | open_run_duration | Head to the verge road to investigate the satchel trail and find Merrow before the evening… | the tollhouse | 80/72 | 19.5 s |
| 57 | I pay the twopence and sit across from the tollkeeper. "I'm not watch — I'm the one who found the satchel on the verge yesterday. Did a carr… |  | open_run_duration | Pay the toll and question the tollkeeper about the oilcloth satchel | the tollhouse | 80/72 | 6.4 s |
| 58 | I pay the twopence and ask the tollkeeper: "Did a carrier pass through yesterday with an oilcloth-wrapped bundle, headed for the barge stage… |  | open_run_duration | Pay the toll and question the tollkeeper | the tollhouse | 80/72 | 6.4 s |
| 59 | I hand the tollkeeper twopence for the toll. "Mind a carrier with an oilcloth-wrapped bundle yesterday, headed for the barge stage?" |  | open_run_duration | Pay toll and question the tollkeeper about the satchel | the tollhouse | 80/72 | 8.3 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zum Start (notiert vor Zug 1): Creation shows only base classes so far; starter skills presumably come next.
- zu Zug 8 (notiert vor Zug 9): Guard engaged; system flagged my previous combined action as pending arrival, so I'm going stepwise.
- zu Zug 9 (notiert vor Zug 10): Wallet 30→28 cp expected; after paying I still need to walk out to the verge stepwise.
- zu Zug 10 (notiert vor Zug 11): Guard gave a concrete lead: west verge past the first mile-marker, spill from Tuesday's cart shed.
- zu Zug 11 (notiert vor Zug 12): Planner rejected the earlier phrasing; rewording with concrete destination.
- zu Zug 13 (notiert vor Zug 14): Satchel recovered at the culvert; contains glass vials and a waxed paper packet.
- zu Zug 14 (notiert vor Zug 15): Soldier recognized the apothecary's satchel and hinted the clerk will want my story.
- zu Zug 15 (notiert vor Zug 16): Old payment card lapsed; need to verify the new toll payment and quest progress after this action.
- zu Zug 16 (notiert vor Zug 17): Apothecary received the satchel; quest panels may not have updated yet. Bird scratches and a dog print at the culvert hint at a creature in the area.
- zu Zug 17 (notiert vor Zug 18): Apothecary says the hall pays 40 copper but only settles on their own desk; quest panels still show old verge objectives.
- zu Zug 18 (notiert vor Zug 19): Contract text requires delivery to the Guild desk for a witnessed transfer, not to the shop; clerk hints the client is the apothecary's sister.
- zu Zug 20 (notiert vor Zug 21): Contract panel still shows 'satchel not found' and verge objectives despite the satchel being back at the shop — likely stale panel; the clerk's word is the current state.
- zu Zug 21 (notiert vor Zug 22): Quest panel still lists verge objectives as open despite the satchel being at the Guild desk — likely stale; also HUD shows 'Present: nobody besides Alaric' though the clerk and apothecary are acting present.
- zu Zug 22 (notiert vor Zug 23): The engine still flags the verge objective as never visited — panel may be stale, as the clerk herself now records my account; apothecary confirms the culvert story.
- zu Zug 23 (notiert vor Zug 24): Clerk accepted my statement as true but the paper can't pay a recovery made before the contract; she'll witness the handover anyway. Payable only after a proper on-contract recovery or a Guild amendment.
- zu Zug 24 (notiert vor Zug 25): The roll refuses a recovery that predates the contract; the clerk suggested either a proper recovery or a finder's fee amendment.
- zu Zug 25 (notiert vor Zug 26): HUD quest still lists the verge objectives as open despite my standing at the culvert; the search there found nothing new — a bird's tracks and a dog's print are all that remain.
- zu Zug 27 (notiert vor Zug 28): Turn-in refused again: first contract line (satchel in hall) unmet. Clerk refuses amendment but offers an honest day-book fee option — contract itself still depends on Merrow relinquishing the satchel here.
- zu Zug 28 (notiert vor Zug 29): Merrow handed the satchel over; clerk noted custody but has not stamped yet.
- zu Zug 29 (notiert vor Zug 30): Engine demands the verge visit after contract acceptance; narrator treats the earlier recovery as predating the paper. Satchel and forty both sit in the hall.
- zu Zug 30 (notiert vor Zug 31): Engine demanded the verge visit after contract acceptance; now standing at the culvert with the quest line still open, testing whether an in-person search registers it.
- zu Zug 31 (notiert vor Zug 32): Search at the culvert failed again (PER vs 6), and the REACH objective is still open despite standing there — engine may need the return to the hall rather than the ground.
- zu Zug 33 (notiert vor Zug 34): Turn-in refused again: contract wants the satchel recovered on the Guild's work, not merely a verge visit. Clerk directs me to bring Merrow himself to the counter before evening bell.
- zu Zug 37 (notiert vor Zug 38): The engine refused turn-in because the REACH verge objective is still open — the earlier verge visit didn't register as after taking the contract.
- zu Zug 39 (notiert vor Zug 40): Merrow's walk to the verge and back with the satchel was accepted; recovery line now reads true.
- zu Zug 41 (notiert vor Zug 42): Clerk ruled out the staged recovery; only an honest post-stamp find on the verge will be stamped.
- zu Zug 42 (notiert vor Zug 43): The honest search failed both dice and delivery — engine listed a NOT ARRIVED fault against my travel wording even though narration put me on the verge; the search result itself (FAILURE, nothing found) stands.
- zu Zug 43 (notiert vor Zug 44): Engine refused both the verge trip and the Guild return as NOT ARRIVED — narration walked the road while the System kept me at the hall; the honest search I reported never happened on paper. Merrow's 'settled at breakfast' slip is still the only unspoken card.
- zu Zug 44 (notiert vor Zug 45): The clerk caught that my narrated verge walk never happened — the System kept me at the counter; she demands a true account or a real recovery by tomorrow. Merrow's slip about being 'settled at breakfast' exposed him to her.
- zu Zug 45 (notiert vor Zug 46): The clerk demands a true recovery or a true account by tomorrow; Merrow let slip the 'settled at breakfast' phrase and the clerk noted it against him.
- zu Zug 47 (notiert vor Zug 48): The engine booked the pair at 2 cp even though I laid 5 on the counter; coin now 2 Silver 4 Copper. Sleep still pending until performed.
- zu Zug 48 (notiert vor Zug 49): Engine booked the pair at 2 cp and gave the room key; sleep was refused as 'arrival pending' though narration put me in the attic room.
- zu Zug 49 (notiert vor Zug 50): Carters mention the culvert road shut by the east ditch — standing water and something lost in the grass, matching the satchel's verge.
- zu Zug 50 (notiert vor Zug 51): Carters say the satchel's verge is crawling with grass-finders; Merrow had the watch asking after him since first light.
- zu Zug 52 (notiert vor Zug 53): The clerk's ultimatum at the Guild seems to expect Merrow to walk the verge with me before evening bell — matching what I came for.
- zu Zug 53 (notiert vor Zug 54): The sister, not Merrow, apparently dispatched the satchel in oilcloth — a detail the watch hadn't heard. The clerk's ultimatum still wants a true recovery walk before evening bell.
- zu Zug 54 (notiert vor Zug 55): The watchwoman heads for Ferry Lane and the sister, so the satchel trail may resolve there; my verge walk with Merrow before the evening bell is still the clerk's condition for the forty copper.
- zu Zug 55 (notiert vor Zug 56): Assistant confirms oilcloth means water carriage and points at the barge stage on Ferry Lane — the watch may already be going there.

## Kämpfe

Kein Kampf.

## Quests

- **The Apothecary's Dropped Satchel** — active (Zug 7)
  - Aufgabe: Recover the apothecary's lost satchel and bring it back to the Guild.
  - Endzustand: The apothecary's satchel has been found and returned to the Guild for her collection.

## Auffälligkeiten

- Zug 3, Nachricht 6 (extraction_repaired): the extractor's first answer needed a repair
- Zug 5, Nachricht 9 (planner_repaired): the planner's first answer needed a repair
- Zug 11, Nachricht 21 (planner_failed): the planner failed: pay seq 1: the money "Two copper, like the slate says" is no single amount in his message (money_not_found); quote his exact coin words, or null when he names none
- Zug 11, Nachricht 21 (planner_repaired): the planner's first answer needed a repair
- Zug 12, Nachricht 24 (extraction_repaired): the extractor's first answer needed a repair
- Zug 13, Nachricht 25 (planner_repaired): the planner's first answer needed a repair
- Zug 16, Nachricht 31 (planner_repaired): the planner's first answer needed a repair
- Zug 32, Nachricht 63 (planner_repaired): the planner's first answer needed a repair
- Zug 47, Nachricht 93 (planner_repaired): the planner's first answer needed a repair
- Zug 50, Nachricht 100 (extraction_repaired): the extractor's first answer needed a repair
- Zug 51, Nachricht 102 (extraction_repaired): the extractor's first answer needed a repair
- Zug 57, Nachricht 113 (planner_failed): the planner failed: pay seq 1: the money "twopence" is no single amount in his message (no_amount); quote his exact coin words, or null when he names none
- Zug 57, Nachricht 113 (planner_repaired): the planner's first answer needed a repair
- Zug 58, Nachricht 115 (planner_failed): the planner failed: $.commands[0] (pay): .money.quote: expected string, got null; pay seq 1: the money "null" is no single amount in his message (money_not_found); quote his exact coin words, or null when he names none
- Zug 58, Nachricht 115 (planner_repaired): the planner's first answer needed a repair
- Zug 59, Nachricht 117 (planner_failed): the planner failed: pay seq 1: the money "twopence" is no single amount in his message (no_amount); quote his exact coin words, or null when he names none
- Zug 59, Nachricht 117 (planner_repaired): the planner's first answer needed a repair
- Spieler: 16× keine gültige JSON-Entscheidung (Züge 2, 8, 9, 12, 14, 18, 25, 27, 29, 31, 33, 35, 41, 45, 46, 59)
- Einrichtung: reload restored test chat "Avereth Live 20261207-143426Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 1, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: arrival_evidence 2, schema 12, world_rule 4, quest_goal 8, knowledge_source 7, quest_dependency 3, engine_owned_detail 1, anchor_first_contact 4, regard_evidence 11, guild_completion 1, object_identity 1, anchor_absent 1, object 1, entity_fact 1, thread_source 2, passage 1, scene_context 2, travel_time 1, offer 3, time_authority 1, thread_change 2.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 1 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 1 mit Erzähltext, 0 leer, 0 ohne Antwort; 1 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 16/59 Erstantworten ungültig (27.1 %); 16 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 64 | 9 | 1.7 s | 6.2 s | 14512 | 12736 | 123 | 51 | stop 64 | 0 |
| narrator | 52 | 0 | 5.6 s | 10.4 s | 13396 | 9216 | 511 | 106 | stop 52 | 1 |
| extract | 55 | 4 | 5.8 s | 10.7 s | 16541 | 13568 | 837 | 404 | stop 55 | 0 |
| board | 1 | 0 | 13.5 s | 13.5 s | 3325 | 3264 | 1764 | 396 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 24:42 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 12.8 s) | 0:33 min |
| 59 Züge, Spiel (Senden bis HUD nach der Extraktion) | 18:52 min — Median 18.9 s, p90 31.0 s, max 53.1 s |
| 59 Züge, Spieler-Entscheidung | 2:56 min — Median 2.1 s, 16 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:50 min / 0:14 min / 6:05 min / 6:41 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 22.2 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 14:47 min, 80 Züge ≈ 29:35 min (ohne Einrichtung) |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (420 Dateien, Größe und Zeit): unverändert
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
