# Avereth Live-Test 20261207-223731Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** mage (mage.arcane_bolt, mage.flame_lance) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Mage: a curious newcomer who listens to witnesses, follows promising leads and prepares for danger.
- **Züge:** 80 · **Dauer:** 23:36 min · **LLM-Aufrufe der Engine/des Erzählers:** 223
- **Beobachtete Abdeckung:** 13 unterschiedliche gebuchte Reiseziele · 4 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 1 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 10
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 3eed710d039b (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8902, Start 25.6 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/K1-24042/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/K1-24042/api/v1/models: 434 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, z-ai/glm-5.2:tee, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-223731Z-roadside_livelihood“, Seed 24042 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Mage as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select the class named in my persona | public roadside verge outside Glassmere | 80/60 | 3.0 s |
| 2 | I pick Arcane Bolt and Flame Lance as my two skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation | public roadside verge outside Glassmere | 80/72 | 2.7 s |
| 3 | I shoulder my staff and walk through the gates into Glassmere, heading for the Adventurers' Guild. | Erzähler | open_run_duration | Enter town and find the Guild | Adventurers' Guild hall, Glassmere | 80/72 | 18.3 s |
| 4 | I walk to the notice board and read the five fresh contract slips. | Erzähler | open_run_duration | Find a suitable first job | Adventurers' Guild hall, Glassmere | 80/72 | 8.8 s |
| 5 | I take the Drovers' Well slip to the clerk and ask to accept it. | Erzähler | open_run_duration | Accept the safest novice contract first | Adventurers' Guild hall, Glassmere | 80/72 | 8.6 s |
| 6 | I count out two silver for the clerk and ask her to register me with the Guild. | Erzähler | open_run_duration | Pay for Guild registration | Adventurers' Guild hall, Glassmere | 80/72 | 14.8 s |
| 7 | I give my name as Alaric and set two silver on the counter for the registration fee. | Erzähler | open_run_duration | Pay the Guild registration fee to get on the rolls | Adventurers' Guild hall, Glassmere | 80/72 | 10.3 s |
| 8 | I pick up the Drovers' Well slip from the board and bring it back to the clerk to accept it. | Erzähler | open_run_duration | Accept the well contract now that I'm registered | Adventurers' Guild hall, Glassmere | 80/72 | 7.6 s |
| 9 | I thank the clerk, pocket my plate and slip, and head out the east gate onto the cattle road toward the Drovers' Well. | Erzähler | open_run_duration | Travel to the Drovers' Well for the accepted contract | the Drovers' Well | 80/72 | 11.4 s |
| 10 | I check the well is intact and the trough holds water, then head back along the cattle road to the Glassmere Guild hall to turn in the contr… | Erzähler | open_run_duration | Complete the Drovers' Well contract | Adventurers' Guild hall, Glassmere | 80/72 | 14.3 s |
| 11 | #assign INT 2 WIL 2 VIT 1 | System (Befehl) | open_run_duration | Level 2 stat points to a mage's growth | Adventurers' Guild hall, Glassmere | 80/72 | 2.7 s |
| 12 | I look over the restocked board for a new contract. | Erzähler | open_run_duration | Pick a next job from the board | Adventurers' Guild hall, Glassmere | 80/72 | 10.2 s |
| 13 | I ask the clerk about the Reed Gate serpent contract — whether the reed-cutters can tell me where it lairs and what it's done so far. | Erzähler | open_run_duration | Get intel before picking a next job, eyeing the level-1 serpent as a safe mage starter | Adventurers' Guild hall, Glassmere | 80/72 | 9.2 s |
| 14 | I take the Reed Gate serpent slip off the board and bring it to the clerk to accept it. | Erzähler | open_run_duration | Accept the level-1 serpent contract — a short walk, known lair, and my first real hunt as … | Adventurers' Guild hall, Glassmere | 80/72 | 11.1 s |
| 15 | I take the stamped slip and head south through Glassmere to the reed-yard at the Reed Gate to find the cutter who can point me to the serpen… | Erzähler | open_run_duration | Travel to the reed-yard for intel and the serpent hunt | reed-yard at the Reed Gate | 80/76 | 15.6 s |
| 16 | "Aye, come along the bank with your poles — I'll take the offer. Let's walk down to the ford while the sun's on the water." | Erzähler | open_run_duration | Accept the cutters' help and head to the ford to hunt the serpent | reed-yard at the Reed Gate | 80/76 | 16.5 s |
| 17 | I take position near the cut bank with my staff ready and watch the pool for the serpent to come out on the warm mud. | Erzähler | open_run_duration | Ambush the serpent at the pool with the cutters covering the banks | reed-yard at the Reed Gate | 80/76 | 15.5 s |
| 18 | I cast my best offensive spell at the serpent's head as it lies on the warm mud. | Engine (Menü/Rückfrage) | open_run_duration | Ambush the sunning serpent | reed-yard at the Reed Gate | 80/76 | 3.6 s |
| 19 | I cast Flame Lance at the water serpent lying on the mud below the cut bank. | Engine (Menü/Rückfrage) | open_run_duration | Name the serpent as a valid target for the attack | reed-yard at the Reed Gate | 80/76 | 3.6 s |
| 20 | I cast Flame Lance at the serpent. | Engine (Menü/Rückfrage) | open_run_duration | Retry the attack with the plainest target name | reed-yard at the Reed Gate | 80/76 | 3.8 s |
| 21 | I tell Bram and Wace to wade in and stir the shallows with their poles to lure the serpent out, while I stand ready with my staff. | Erzähler | open_run_duration | Get the serpent to actually appear as a scene target | reed-yard at the Reed Gate | 80/76 | 19.1 s |
| 22 | I walk down from the reed-yard to the ford on the stream below, and if the serpent is there in the shallows, I cast Flame Lance at it. | Erzähler | open_run_duration | Reach the ford properly, then attack the now-visible serpent | the Reed Gate, the water-meadow crossing on the stream below Glassmere | 80/78 | 13.0 s |
| 23 | I cast Flame Lance at Serpent A. | Erzähler | open_run_duration | Attack the serpent now that it is a valid scene target | the Reed Gate, the water-meadow crossing on the stream below Glassmere | 80/62 | 11.4 s |
| 24 | I help drag the serpent clear of the water, then travel to the Guild hall in Caelreth and, if I arrive, have the contract slip stamped to tu… | Erzähler | open_run_duration | Turn in the completed serpent cull at the Guild | Adventurers' Guild hall, Glassmere | 80/66 | 14.4 s |
| 25 | "The wolf pack and the sawmill — tell me more about those," I say to the clerk. | Erzähler | open_run_duration | Ask about the wolf pack and sawmill leads | Adventurers' Guild hall, Glassmere | 80/66 | 11.8 s |
| 26 | I take the 'Cull the Wolf Pack at Thornward Pasture' contract from the board and ask the clerk to make it ACTIVE for me, Bram and Wace. | Erzähler | open_run_duration | Accept the wolf pack cull with Bram and Wace | Adventurers' Guild hall, Glassmere | 80/66 | 12.6 s |
| 27 | "Morning, fresh — I'd rather set on the fold by daylight," I tell Bram. I ask the clerk to point me to a weapons or armour merchant in town,… | Erzähler | open_run_duration | Rest overnight approach: decide morning hunt, then check gear merchant | Adventurers' Guild hall, Glassmere | 80/66 | 16.9 s |
| 28 | I walk to the Anvil Scale, and if I arrive, I ask Ferren what armour he'd suggest for a mage facing wolves on the heath, given my coin. | Erzähler | open_run_duration | Travel to the merchant and get a gear offer | the Anvil Scale | 80/68 | 11.1 s |
| 29 | "I'll take the gambeson at 48 cp," I tell Ferren, and put it on if he sells it to me. | Erzähler | open_run_duration | Buy the common gambeson for 48 cp and wear it | the Anvil Scale | 80/68 | 13.4 s |
| 30 | "Thanks, Ferren — good coat," I say, and leave the two to settle their business at the counter. I walk back toward the Guild hall in Caelret… | Erzähler | open_run_duration | Secure lodging before the first-light wolf hunt | Adventurers' Guild hall, Glassmere | 80/69 | 13.1 s |
| 31 | "The Lens and Ladle it is," I say to the clerk. I walk there and take a bed for two copper, then sleep until morning. | Erzähler | open_run_duration | Secure lodging and rest before the dawn hunt | the Lens and Ladle | 80/70 | 17.8 s |
| 32 | I take the supper and go up to the box bed I paid for, and sleep until morning so I make the first-light meeting at the east gate. | Erzähler | open_run_duration | Rest overnight before the dawn wolf hunt | box bed behind the kitchen | 80/71 | 11.9 s |
| 33 | "A plate of the mutton and barley for a penny, please, Anthe." I eat the supper when she brings it, then go to the box bed I paid for and sl… | Erzähler | open_run_duration | Pay the agreed penny for supper, then sleep until morning for the first-light hunt | box bed behind the kitchen | 90/96 | 14.2 s |
| 34 | I take the bread and butter at Anthe's board, thank her, and walk to the east gate to meet Bram and Wace for the wolf hunt. | Erzähler | open_run_duration | Eat a quick breakfast and reach the east gate for the first-light wolf hunt | the east gate of Glassmere | 90/96 | 16.8 s |
| 35 | I take the third pole from Wace and set out with them up the heath road toward Harnett's fold. | Erzähler | open_run_duration | Start the wolf hunt at Thornward Pasture with Bram and Wace | the east gate of Glassmere | 90/96 | 13.0 s |
| 36 | I keep walking the heath road with Bram and Wace until we reach Harnett's fold, then look at the torn earth and broken hurdle where the wolv… | Erzähler | open_run_duration | Actually arrive at Harnett's fold per the engine result and read the sign | Harnett's sheep fold | 90/96 | 14.1 s |
| 37 | I ask the shepherd which way the wolves go when they leave the fold, and whether there is any den ground out toward the pines he'd point me … | Erzähler | open_run_duration | Gather wolf trail information from the shepherd | Harnett's sheep fold | 90/96 | 11.1 s |
| 38 | I keep the mended pole ready and follow the wool sign west along the drover's path toward the dip, watching the ground and the wind for more… | Erzähler | open_run_duration | Track the wolves from the fresh sign toward their ground | Harnett's sheep fold | 90/96 | 13.4 s |
| 39 | I keep my face into the wind and work down the near edge of the dip toward the pines where the raven-like birds are busy, watching for wolve… | Erzähler | open_run_duration | Move toward the ravens' carrion site at the pine fringe | Harnett's sheep fold | 90/96 | 26.7 s |
| 40 | I level the mended pole and cast Flame Lance at the nearer grey wolf, keeping the open ground and the water between us. | Erzähler | open_run_duration | Engage the two wolves at the pine fringe | Harnett's sheep fold | 82/80 | 11.5 s |
| 41 | I cast Flame Lance at Grey Wolf B, point-blank through the pole's end. | Erzähler | open_run_duration | Finish the last wolf with the strongest spell | Harnett's sheep fold | 82/64 | 8.6 s |
| 42 | #assign WIL 3 VIT 2 | System (Befehl) | open_run_duration | Spend level-up points to survive bites better | Harnett's sheep fold | 82/64 | 3.4 s |
| 43 | I take the pelts and fangs from both dead wolves, then walk back to the fold and tell the shepherd his two wolves of the dip are dead. | Erzähler | open_run_duration | Collect loot and report the wolf kills | Harnett's sheep fold | 82/64 | 17.8 s |
| 44 | I thank him and go with his wife to the byre to have my bitten arm dressed, and tell her the two wolves of the dip are dead. | Erzähler | open_run_duration | Accept the shepherd's offer and have the wound treated | the byre | 82/64 | 22.3 s |
| 45 | I accept the rabbit and broth, sit and eat while the wife is about, then say: your husband said to tell him first if I hunt his ground again… | Erzähler | open_run_duration | Report to the shepherd and set expectations before returning to the hunt | the byre | 82/64 | 22.0 s |
| 46 | I go and find the shepherd at the fold-house and give him the straight telling of it: two wolves came at me by the old carcass by the water … | Erzähler | open_run_duration | Give the shepherd the full account before returning to the hunt | the byre | 82/64 | 19.0 s |
| 47 | I wait through dinner and a proper breakfast, then let the wife have a fresh look at my arm before I set out for the pines at midday as Harn… | Erzähler | open_run_duration | Meet the wife's conditions, then resume the hunt at midday | the byre | 82/64 | 15.0 s |
| 48 | I go carefully toward the pine fringe where the carrion birds are working, stopping short to watch from cover for any wolf sign before enter… | Erzähler | open_run_duration | Scout the carrion-bird site for the remaining wolves | the byre | 82/64 | 14.8 s |
| 49 | I walk from the byre along the drover's path to the pine fringe by the dip, planning to approach the carrion birds carefully once I reach th… | Erzähler | open_run_duration | Travel to the pine fringe hunt site from the byre | the byre | 82/64 | 14.7 s |
| 50 | I travel from the byre along the drover's path north to the pine fringe by the dip, arriving at the treeline where the carrion birds are fee… | Erzähler | open_run_duration | Reach the hunt site per the engine, then scout the treeline | the byre | 82/64 | 13.1 s |
| 51 | I walk north along the drover's path to the pine fringe by the dip. | Erzähler | open_run_duration | Reach the hunt site at the treeline | the byre | 82/64 | 10.8 s |
| 52 | I keep walking north along the drover's path, past the dip, until I reach the pine treeline. | Erzähler | open_run_duration | Complete the travel to the hunt site | the pine treeline north of the dip | 82/65 | 14.6 s |
| 53 | I circle along the treeline's edge to come at the pines from downwind, keeping my scent off whatever lies under the trees. | Erzähler | open_run_duration | Approach the carcass site without alerting the wolves | the pine treeline north of the dip | 82/65 | 20.8 s |
| 54 | I move slowly toward the carcass between the pines, watching the ground and shadows for any wolf sign before closing in. | Erzähler | open_run_duration | Investigate the carcass and drag-marks for the remaining wolves | the pine treeline north of the dip | 82/65 | 15.6 s |
| 55 | I examine the scuffed hollow and drag-ruts for sign of what dragged the carcass in, then follow the ruts north toward the deeper dark, alert… | Erzähler | open_run_duration | Track the wolves north from the carcass site | the pine treeline north of the dip | 82/65 | 15.8 s |
| 56 | I follow the pale broken stems deeper into the dark, slow and quiet, keeping the wind in my favour and my staff ready. | Erzähler | open_run_duration | Track the big animal that dragged the carcass north | the worn wolf day-bed hollow | 82/65 | 18.8 s |
| 57 | I level my staff at the near wolf and cast Flame Lance at it before it can rise fully. | Engine (Menü/Rückfrage) | open_run_duration | Strike first at the awake wolf while the second still sleeps | the worn wolf day-bed hollow | 82/65 | 4.6 s |
| 58 | I step the last ten paces into the hollow and cast Flame Lance at the nearer grey wolf while it is still deciding whether to rise. | Erzähler | open_run_duration | Open combat on the awake wolf from the treeline advantage | the worn wolf day-bed hollow | 82/65 | 14.6 s |
| 59 | I cast Flame Lance at Grey Wolf D, the near one, before its shoulders finish dropping. | Erzähler | open_run_duration | Strike the near wolf first while both are still positioning | the worn wolf day-bed hollow | 71/49 | 12.5 s |
| 60 | I cast Flame Lance at Grey Wolf C before it can back further away. | Erzähler | open_run_duration | Take the fourth and final contract kill as the wolf hesitates | the worn wolf day-bed hollow | 71/33 | 14.4 s |
| 61 | #assign VIT 2 WIL 2 INT 1 | System (Befehl) | open_run_duration | Spend level-up points before heading back to the Guild | the worn wolf day-bed hollow | 71/33 | 3.5 s |
| 62 | I shoulder my staff and walk back out of the hollow toward the Guild hall in Caelreth; once there, I turn in the Cull the Wolf Pack contract… | Erzähler | open_run_duration | Turn in the completed wolf contract at the Guild | Adventurers' Guild hall, Glassmere | 71/58 | 13.9 s |
| 63 | #assign VIT 2 WIL 2 INT 1 | System (Befehl) | open_run_duration | Spend level 5 points, prioritizing the bite wound and reserves | Adventurers' Guild hall, Glassmere | 71/58 | 3.7 s |
| 64 | Ferren, Tam's here about the bow string — settle it at the counter as you offered. | Erzähler | open_run_duration | Mediate the counter dispute | Adventurers' Guild hall, Glassmere | 71/58 | 19.4 s |
| 65 | I leave the Guild and head across town to Ferren's shop at the Anvil Scale to settle the bow string matter between him and Tam. | Erzähler | open_run_duration | Resolve the Ferren–Tam dispute at the smith's shop, then look at my next lead. | the Anvil Scale | 71/59 | 14.3 s |
| 66 | Tam, the witness is here. Ferren, which of you came in first with the bow string order — and when? | Erzähler | open_run_duration | Mediate the dispute by pinning down the actual order | the Anvil Scale | 71/59 | 17.0 s |
| 67 | Tam, sounds like nobody jumped you — the string's simply not made yet. Take your two coppers back tonight and decide later, or leave the coi… | Erzähler | open_run_duration | Help settle the dispute by giving Tam the honest choice | the Anvil Scale | 71/59 | 11.4 s |
| 68 | Dispute's settled, that's why I came. But while I'm here — what have you got that might suit a mage on foot? Staff work, light armour, anyth… | Erzähler | open_run_duration | Gear check with Ferren before the shop closes | the Anvil Scale | 71/59 | 13.7 s |
| 69 | I'll take the light armour done proper — take my measure and put in the order at fifty-six copper. | Erzähler | open_run_duration | Order made-to-measure light armour from Ferren | the Anvil Scale | 71/59 | 13.2 s |
| 70 | Fifty-six copper, then — I'll pay now to hold my place in the book. | Erzähler | open_run_duration | Accept Ferren's binding 56 cp offer for made-to-measure light armour and pay to hold the o… | the Anvil Scale | 71/59 | 12.6 s |
| 71 | Alaric, and pay the fifty-six copper to hold my place in the book. #pay dec.pay.t62.1 | Erzähler | open_run_duration | Confirm name and pay the deposit for the made-to-measure light armour | the Anvil Scale | 71/59 | 13.5 s |
| 72 | #pay dec.pay.t62.1 | System (Befehl) | open_run_duration | Pay the confirmed 56 cp deposit to hold my place in Ferren's book | the Anvil Scale | 71/59 | 3.6 s |
| 73 | I count out fifty-six copper and set it on the counter for Ferren, to hold my place in his book. | Erzähler | open_run_duration | Recreate the payment offer so I can pay the armour deposit | the Anvil Scale | 71/59 | 16.2 s |
| 74 | #pay dec.pay.t64.1 | System (Befehl) | open_run_duration | Pay the 56 cp deposit to hold my place in Ferren's book | the Anvil Scale | 71/59 | 3.8 s |
| 75 | The deposit's paid, Ferren — I say it plain so we're settled: fifty-six copper, made to measure, nothing more owed. Now, while you count it,… | Erzähler | open_run_duration | Confirm the paid deposit and gather a lead from Ferren | the Anvil Scale | 71/59 | 23.3 s |
| 76 | The deposit's settled, Ferren — the fifty-six was already paid and your book holds my line; my ledger shows a second unpaid charge slipped i… | Erzähler | open_run_duration | Refuse the duplicate deposit charge and reconfirm the paid place in Ferren's book | the Anvil Scale | 71/59 | 15.1 s |
| 77 | Ferren, the System shows my fifty-six as already paid to you — wallet dropped by exactly that, once. I'll not push a second card. Keep the l… | Erzähler | open_run_duration | Decline the duplicate payment and reclaim the untouched copper while keeping the booking | the Anvil Scale | 71/59 | 17.7 s |
| 78 | I ask the reed-cutter: is there pay in clearing whatever soured the pool — and have the cutters seen anything else worth a hunter's time in … | Erzähler | open_run_duration | Follow up on the sour pool lead with the reed-cutter | the Anvil Scale | 71/59 | 14.9 s |
| 79 | Noted, and thank you — I'll ask the Guild about the pool come posting. Good evening to you both. | Erzähler | open_run_duration | Wrap up the shop talk and turn in for the night per the Guild lead | the Anvil Scale | 71/59 | 10.6 s |
| 80 | I head into town to find lodging for the night, planning to see the Guild about the soured pool when it posts tomorrow morning. | Erzähler | open_run_duration | Turn in for the night and follow the Guild lead at posting | the Lens and Ladle | 71/61 | 18.9 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 7 (notiert vor Zug 8): Registered as Novice rank F; coin now 30 cp. Clerk invited me to claim the well slip.
- zu Zug 9 (notiert vor Zug 10): Contract marked READY for turn-in; well unattended, hand-ax left in a stump.
- zu Zug 12 (notiert vor Zug 13): Glimmerdeep pays well but the clerk advises a partner; the boy took a wolf slip, leaving 3 wolf contracts.
- zu Zug 18 (notiert vor Zug 19): System rejected 'the serpent' as a target name; the scene panel still lists only Bram and Wace as present.
- zu Zug 19 (notiert vor Zug 20): Only Bram and Wace appear as valid scene targets; the serpent may not have been registered by the engine yet.
- zu Zug 20 (notiert vor Zug 21): Only Bram and Wace are registered scene targets; the serpent seems not yet present despite the fresh drag-track sign.
- zu Zug 21 (notiert vor Zug 22): Engine says NOT ARRIVED at the ford despite the narrator's scene; previous attack attempts were voided. Location conflict — moving there explicitly now.
- zu Zug 22 (notiert vor Zug 23): Engine confirms arrival and Serpent A as valid target (HP 20/20, unaware).
- zu Zug 23 (notiert vor Zug 24): Ambush Flame Lance crit killed the serpent instantly; loot: Serpent Skin x1, Fangs x2; +20 XP (35/200).
- zu Zug 24 (notiert vor Zug 25): Serpent cull turned in; wallet 85 cp, XP 74/200. Clerk mentioned a wolf pack and a sawmill as open leads.
- zu Zug 26 (notiert vor Zug 27): Wolf pack contract ACTIVE (0/4, 8 silver). Two-sided clerk advice: pack of 4-6, heath at their backs, dusk watch. Wallet 85 cp.
- zu Zug 27 (notiert vor Zug 28): Narrator described the shop visit before engine confirmed arrival; keeping purchase pending until I am there.
- zu Zug 30 (notiert vor Zug 31): HUD mentions the serpent lead with Bram and Wace as still awaiting my answer, though the wolf hunt with them is confirmed for first light.
- zu Zug 31 (notiert vor Zug 32): Engine booked the bed already; supper price was never agreed — leaving the food unpaid rather than assuming a cost.
- zu Zug 32 (notiert vor Zug 33): Bed was booked for 2 cp already; supper had a named price only now — taking it before sleeping.
- zu Zug 33 (notiert vor Zug 34): Supper purchase never booked, but sleep happened anyway and HP/MP recovered; morning has arrived with Bram and Wace present.
- zu Zug 35 (notiert vor Zug 36): Narrator showed the fold scene but engine says NOT ARRIVED — still at east gate; repeating the travel explicitly. HUD also still shows the serpent lead awaiting my answer.
- zu Zug 36 (notiert vor Zug 37): Engine result was ACTIVE SCENE with the shepherd present, but travel narration arrived separately; I appear to be at the fold without Bram and Wace.
- zu Zug 37 (notiert vor Zug 38): Bram and Wace never appeared at the gate; the engine had me walk the road alone. Shepherd says this ground wants more than one man and points at hollow past Thornward pasture.
- zu Zug 39 (notiert vor Zug 40): Wolves are LONG and likely L2-3; two on one is dangerous — the ewe carcass between us and the trees may matter.
- zu Zug 45 (notiert vor Zug 46): Contract is a 4-kill total, not group size — wolves may come in larger groups than two.
- zu Zug 47 (notiert vor Zug 48): HUD still places me at the byre at 12:00 with villagers present, while narration has me on the drover's path seeing the pines — treating the narration as the travel in progress and proceeding cautiously.
- zu Zug 48 (notiert vor Zug 49): Engine refused last reply as NOT ARRIVED — Alaric was still at the byre; the scouting narration didn't count and must be redone after real travel.
- zu Zug 49 (notiert vor Zug 50): Engine twice refused location (NOT ARRIVED) despite travel narration; HUD still shows byre. Retrying a clean single travel statement.
- zu Zug 51 (notiert vor Zug 52): HUD still shows the byre; the engine moves Alaric along the path incrementally each clean travel statement — turn 51 advanced him halfway.
- zu Zug 52 (notiert vor Zug 53): HUD confirms arrival at the treeline; wind has swung north and pushes my scent straight into the pines.
- zu Zug 53 (notiert vor Zug 54): Drag-marks go in from the north but none out — the kill may have been dragged in by something, or the pack may still be near. Birds are aware of me but not fleeing.
- zu Zug 54 (notiert vor Zug 55): Prints are a day or two old, none fresh; birds only watch, no attack. Quest still shows 2/4 wolf kills.
- zu Zug 55 (notiert vor Zug 56): Search roll failed; fresh broken stems ahead show something big passed north recently — likely target.
- zu Zug 57 (notiert vor Zug 58): System says no targetable actor in the active scene — the wolves are not yet initialized as combat targets; may need a scene-establishing action or different naming.
- zu Zug 59 (notiert vor Zug 60): Wolf D killed in round 1 despite taking an 11-damage bite; contract at 3/4, Wolf C wavering at MEDIUM range.
- zu Zug 63 (notiert vor Zug 64): Narrator put the turn-in in Glassmere while my message named Caelreth; the payout and READY->COMPLETED stamp came through, so I'm treating the recorded result as authoritative. Stats assigned twice due to duplicate input — VIT 12, WIL 15, INT 10, 0 free points.
- zu Zug 64 (notiert vor Zug 65): Tam was not at the Guild despite the lead; the dispute is hanging at the Anvil Scale instead. Wallet at 1g1s5c — gear check pending with new income.
- zu Zug 66 (notiert vor Zug 67): Narrator earlier addressed me as if I were Ferren at the Guild; the actual dispute resolved normally here. Ferren's drawer order contradicts Tam's claim — his coin is safe either way.
- zu Zug 68 (notiert vor Zug 69): Only the 48 cp light armor price is engine-confirmed; the 56 cp 'done proper' piece and leathers are not yet binding offers.
- zu Zug 71 (notiert vor Zug 72): The #pay command on turn 71 produced no engine result; the payment card is still NOT PAID, so the deposit is unconfirmed.
- zu Zug 72 (notiert vor Zug 73): The payment card lapsed with my prior action before the #pay landed; nothing has changed hands yet.
- zu Zug 73 (notiert vor Zug 74): Payment card was recreated as dec.pay.t64.1; paying it now as Ferren counts the coins.
- zu Zug 75 (notiert vor Zug 76): System shows the first deposit PAID (wallet 115→59) but a second NOT PAID card (dec.pay.t65.1) appeared with wallet dropping 59→3; treating the duplicate as an error and refusing to pay it. Narrator still shows coin unmoved on the counter.
- zu Zug 76 (notiert vor Zug 77): System confirmed the t64.1 payment as PAID (wallet 115→59); the t65.1 card is a duplicate Ferren denies receiving — leaving it unpaid and treating the first as authoritative.
- zu Zug 77 (notiert vor Zug 78): The serpent was reportedly killed by one throw of fire — possibly my own earlier Flame Lance. The deposit's state is murky: Ferren denies the coin ever entered his till, yet my wallet dropped by exactly 56 cp once; the counter copper I swept back may have double-counted.
- zu Zug 78 (notiert vor Zug 79): ENGINE RESULT called the whole scene NOT ARRIVED, yet the narrator and HUD place me at the Anvil Scale with the conversation intact; treating the dialogue as read but the pool-lead as unconfirmed.
- zu Zug 79 (notiert vor Zug 80): Engine still insists prior scene NOT ARRIVED though narration continued it; deposit state stays murky. Reed-cutter led toward the reeve and water-dogs at the meadow.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t19 | 23 | 1 | – | nein | 1 | gewonnen, 20 XP |
| enc.t36 | 40 | 2 | – | nein | 2 | gewonnen, 180 XP |
| enc.t53 | 59 | 1 | – | ja | 1 | gewonnen, 220 XP |
| enc.t54 | 60 | 1 | – | ja | 1 | gewonnen, 180 XP |

## Quests

- **Cull the Wolf Pack at Thornward Pasture** — active (Zug 26) → completed (Zug 62), READY
  - Aufgabe: Kill 4 grey wolves at Thornward Pasture and the pine fringe north of it. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 grey wolves killed at Thornward Pasture and the pine fringe north of it.
- **Drive Out the Goblins at the Old Sawmill** — expired (Zug 64)
  - Aufgabe: Kill 3 goblins at the abandoned riverside sawmill a half-day downstream of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 goblins killed at the abandoned riverside sawmill a half-day downstream of Glassmere.
- **Clear Glimmerdeep Grotto, Level 1** — expired (Zug 64), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Cull one serpent at the Reed Gate, the water-meadow crossing on the stream below** — active (Zug 14) → completed (Zug 24), READY
  - Aufgabe: Kill 1 serpent at the Reed Gate, the water-meadow crossing on the stream below Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 serpent killed at the Reed Gate, the water-meadow crossing on the stream below Glassmere.
- **Check the Drovers' Well** — active (Zug 8) → completed (Zug 10), READY
  - Aufgabe: No one from the drovers' trust has been out to the Drovers' Well on the roadside verge since the last hard frost, and no one passing has sent word either way. Ride or walk out to the well and confirm the trust's man has seen it standing.
  - Endzustand: The drovers' trust knows from the finder's own visit whether the Drovers' Well still stands and is being kept.

## Auffälligkeiten

- Zug 6, Nachricht 11 (planner_repaired): the planner's first answer needed a repair
- Zug 7, Nachricht 13 (planner_repaired): the planner's first answer needed a repair
- Zug 9, Nachricht 17 (planner_repaired): the planner's first answer needed a repair
- Zug 21, Nachricht 41 (planner_repaired): the planner's first answer needed a repair
- Zug 29, Nachricht 57 (planner_repaired): the planner's first answer needed a repair
- Zug 51, Nachricht 101 (planner_repaired): the planner's first answer needed a repair
- Zug 52, Nachricht 104 (extraction_repaired): the extractor's first answer needed a repair
- Zug 54, Nachricht 107 (planner_repaired): the planner's first answer needed a repair
- Zug 56, Nachricht 111 (planner_repaired): the planner's first answer needed a repair
- Zug 71, Nachricht 141 (planner_repaired): the planner's first answer needed a repair
- Spieler: 13× keine gültige JSON-Entscheidung (Züge 7, 16, 18, 28, 32, 37, 43, 44, 51, 55, 74, 76, 77)
- Einrichtung: reload restored test chat "Avereth Live 20261207-223731Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 2 Chat-Completion-Aufruf(e) ohne Engine-Block und ohne Engine-Rolle (Nr. 43, 44): hat SillyTavern den Engine-Block weggekürzt (Kontextgröße) oder lief eine fremde Generierung?

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: engine_owned_fact 1, guild_canon_price 1, time_cap 1, schema 8, quest 1, anchor_first_contact 2, engine_booked 1, engine_owned_memory 1, population 1, scene_context 9, regard_evidence 3, plan_evidence 1, anchor_absent 1, no_go 1, time_authority 3, npc_continuity 4, offer 4, regard_holder 1, passage 1, arrival_evidence 1, travel_time 1, knowledge_source 2, thread_change 6, standpoint_evidence 5, body_discovery 1, group_unclear 2, world_rule 2, creature_continuity 1, attack_commitment 2, quest_count 1, guild_completion 1, anchor_value 3, gear_offer 1, regard_value 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 13/80 Erstantworten ungültig (16.3 %); 13 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 81 | 9 | 1.1 s | 2.5 s | 14726 | 12800 | 119 | 43 | stop 81 | 0 |
| board | 3 | 1 | 5.5 s | 7.9 s | 3622 | 3072 | 1461 | 320 | stop 3 | 0 |
| narrator | 68 | 0 | 4.0 s | 6.0 s | 13411 | 9216 | 506 | 106 | stop 68 | 0 |
| extract | 69 | 1 | 3.9 s | 7.2 s | 16755 | 13568 | 676 | 287 | stop 69 | 0 |
| other | 2 | 0 | 0.8 s | 1.0 s | 327 | 0 | 51 | 10 | stop 2 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 23:36 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 25.6 s) | 1:02 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 17:12 min — Median 13.5 s, p90 19.0 s, max 26.7 s |
| 80 Züge, Spieler-Entscheidung | 1:50 min — Median 1.3 s, 13 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:57 min / 0:17 min / 5:21 min / 5:06 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 14.3 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 9:31 min, 80 Züge ≈ 19:02 min (ohne Einrichtung) |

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
