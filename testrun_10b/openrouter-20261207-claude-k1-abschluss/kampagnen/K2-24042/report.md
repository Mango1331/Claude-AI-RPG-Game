# Avereth Live-Test 20261207-233754Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** mage (mage.arcane_bolt, mage.flame_lance) · Regelstand 2 (Warrior, Mage, Rogue)
- **Ziel-Dungeon:** Glimmerdeep Grotto, Ebene 1 (Vertrag quest.secure_glimmerdeep_grotto_level_1)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Mage: a curious newcomer who listens to witnesses, follows promising leads and prepares for danger.
- **Züge:** 80 · **Dauer:** 28:14 min · **LLM-Aufrufe der Engine/des Erzählers:** 235
- **Beobachtete Abdeckung:** 16 unterschiedliche gebuchte Reiseziele · 2 Kämpfe · 1 Verkäufe (86 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 9
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 561deb9ab65e (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8912, Start 28.1 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/K2-24042/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/K2-24042/api/v1/models: 434 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, z-ai/glm-5.2:tee, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-233754Z-roadside_livelihood“, Seed 24042 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Mage. | Engine (Menü/Rückfrage) | creation_complete | Select the base class matching my persona | public roadside verge outside Glassmere | 80/60 | 2.9 s |
| 2 | I choose Arcane Bolt and Flame Lance. | Engine (Menü/Rückfrage) | creation_complete | Pick two legal starter skills | public roadside verge outside Glassmere | 80/72 | 2.7 s |
| 3 | I walk to Glassmere and head for the Adventurers' Guild to look for work. | Erzähler | open_run_duration | Enter town and seek Guild contracts | Adventurers' Guild hall, Glassmere | 80/72 | 26.7 s |
| 4 | I read the four fresh postings on the notice board, including the two hunts and the dungeon slip. | Erzähler | open_run_duration | Inspect today's contracts on the Guild board | Adventurers' Guild hall, Glassmere | 80/72 | 9.6 s |
| 5 | I approach the counter clerk and say, "I'm new to the Guild. Which of these contracts would you suggest for a level 1 mage — and how do I ac… | Erzähler | open_run_duration | Get clerk's advice and accept a suitable novice contract | Adventurers' Guild hall, Glassmere | 80/72 | 17.7 s |
| 6 | I say, "Fetch the registration papers, please — I'll pay the two silver and register, then take the Old Lime Kiln ledger contract." | Erzähler | open_run_duration | Register with the Guild and accept the ledger contract | Adventurers' Guild hall, Glassmere | 80/72 | 13.8 s |
| 7 | I sign the registration sheet, pay the two silver, and place my hand on the stone. | Erzähler | open_run_duration | Register with the Guild before accepting the ledger contract | Adventurers' Guild hall, Glassmere | 80/72 | 15.3 s |
| 8 | I say, "Yes — the Old Lime Kiln ledger contract, please," and accept it. | Erzähler | open_run_duration | Accept the ledger contract now that registration is complete | Adventurers' Guild hall, Glassmere | 80/72 | 13.7 s |
| 9 | I check my quest status with #quests, then head north along the river road toward the Old Lime Kiln. | Erzähler | open_run_duration | Travel to the Old Lime Kiln to recover the ledger | Old Lime Kiln | 80/72 | 12.0 s |
| 10 | I approach the collapsed shed and search under the fallen timbers where the pale flat thing glints, looking for the ledger. | Erzähler | open_run_duration | Recover the survey ledger from the wrecked shed | Old Lime Kiln | 80/72 | 14.5 s |
| 11 | I step over to the kiln and search inside its dark brick throat for the ledger. | Erzähler | open_run_duration | Recover the survey ledger from the kiln | Old Lime Kiln | 80/72 | 14.2 s |
| 12 | I search the half-sunken handcart in the nettles and the dry stone channel running past the kiln's flank for the ledger. | Erzähler | open_run_duration | Continue searching the kiln site for the ledger | Old Lime Kiln | 80/72 | 17.7 s |
| 13 | The sour animal smell showed up in both the shed and the kiln — I follow it into the long grass toward the overgrown works, searching for th… | Erzähler | open_run_duration | Follow the animal-sign lead to the dog's den, where the ledger may be | Overgrown Works | 80/72 | 19.3 s |
| 14 | I approach the low hump carefully, staff ready, and search it for the dog's den and the ledger. | Erzähler | open_run_duration | Search the den hump for the ledger, wary of the feral dog | Overgrown Works | 80/72 | 18.8 s |
| 15 | I return to the shed and use my staff to lever aside the fallen timbers at the far edge, then search the exposed ground beneath for the ledg… | Erzähler | open_run_duration | Retry the shed search by moving timbers first | Overgrown Works | 80/72 | 16.6 s |
| 16 | I tuck the ledger into my satchel and head back along the road toward Glassmere's Guild hall to return it, watching the grass behind me as I… | Erzähler | open_run_duration | Deliver the recovered ledger to the Guild | Adventurers' Guild hall, Glassmere | 80/72 | 23.9 s |
| 17 | I ask the clerk: the seal was cracked but whole when I found it under the shed — could the roads office verify it and reseat the wax, so the… | Erzähler | open_run_duration | Ask the clerk about reseating the lifted seal instead of taking the partial payout | Adventurers' Guild hall, Glassmere | 80/72 | 18.2 s |
| 18 | I tell the clerk I'll keep the contract open and go back after the true sealed ledger — and ask her to send that word to the roads office ab… | Erzähler | open_run_duration | Keep the contract open and request the roads office verification | Adventurers' Guild hall, Glassmere | 80/72 | 22.2 s |
| 19 | I ask the clerk whether the Guild knows of anyone in Glassmere who handles roads office papers — or whether she's heard of a surveyor or not… | Erzähler | open_run_duration | Follow the mystery lead before returning to the kiln | Adventurers' Guild hall, Glassmere | 80/72 | 22.2 s |
| 20 | I leave the Guild hall and take the road back to the Old Lime Kiln, watching behind me for anyone following and ahead for anyone already the… | Erzähler | open_run_duration | Return to the kiln for the sealed ledger before someone else takes it | Adventurers' Guild hall, Glassmere | 80/72 | 18.1 s |
| 21 | I circle wide through the grass toward the hump's far side, staying out of the road dust, and try to catch sight of whoever made that sound … | Erzähler | open_run_duration | Scout the hump stealthily for the person behind it | Hollow at the hump's far side | 80/72 | 18.7 s |
| 22 | I keep watch on the den mouth from the hollow's edge and announce myself, asking whether anyone inside is there — ready to retreat if a beas… | Erzähler | open_run_duration | Flush out or identify the den's occupant safely | Hollow at the hump's far side | 80/72 | 14.6 s |
| 23 | I search the empty den and the hollow for the sealed ledger, careful of anything left inside. | Erzähler | open_run_duration | Recover the sealed ledger from the abandoned den | Hollow at the hump's far side | 80/72 | 12.9 s |
| 24 | I head back along the road to the Guild hall in Glassmere and tell the clerk the den held nothing — if the second ledger was ever there, som… | Erzähler | open_run_duration | Report the empty den and settle the contract | Adventurers' Guild hall, Glassmere | 80/72 | 20.2 s |
| 25 | I ask the clerk what novice contracts are on the board now — something suited to a mage just starting out. | Erzähler | open_run_duration | Pick the next job | Adventurers' Guild hall, Glassmere | 80/72 | 11.5 s |
| 26 | "The Glimmerdeep Grotto contract suits me — a mage's kind of work for the academy. Please mark it down for me." I take the spider and hound … | Erzähler | open_run_duration | Accept the grotto clearing contract suited to a mage | Adventurers' Guild hall, Glassmere | 80/72 | 13.5 s |
| 27 | I head to the inn in Glassmere and take a room; once lodged, I sleep until morning. | Erzähler | open_run_duration | Lodge and rest before travelling north to the grotto | Copper Ladle Inn | 80/72 | 17.0 s |
| 28 | I leave the inn at first light and walk north out of Glassmere toward the cleft where the stream runs out of the rock — Glimmerdeep Grotto —… | Erzähler | open_run_duration | Travel to Glimmerdeep Grotto and present the slip to the wardens | Glimmerdeep Grotto | 80/72 | 18.1 s |
| 29 | "First time in a mana-fed grotto, yes. Beetles and slimes on level one — I'm ready to go in now." I step through the entrance into the outer… | Erzähler | open_run_duration | Enter the grotto and start the clearing contract | part 1 of level 1 | 80/72 | 14.1 s |
| 30 | I draw on my mana and cast Flame Lance at the nearest beetle, the smallest one (C), while keeping my distance. | Erzähler | open_run_duration | Start the fight with a ranged attack on the weakest target | part 1 of level 1 | 57/56 | 10.1 s |
| 31 | I cast Flame Lance at Glass Beetle A, the smaller of the two on me. | Erzähler | open_run_duration | Kill the wounded-magnitude beetle while it's engaged | part 1 of level 1 | 46/40 | 10.8 s |
| 32 | I point the staff down at the beetle on my leg and cast Flame Lance point-blank at it. | Erzähler | open_run_duration | Kill the last beetle clinging to my leg | part 1 of level 1 | 33/24 | 8.8 s |
| 33 | I cast Flame Lance point-blank at the wounded beetle on my leg to finish it. | Erzähler | open_run_duration | Kill Glass Beetle B | part 1 of level 1 | 33/8 | 9.9 s |
| 34 | I gather myself and walk back out of the grotto the way I came, toward the academy wardens at the cleft, to hand over the three defeated bee… | Erzähler | open_run_duration | Exit the dungeon while badly hurt and turn in the clearing contract at the wardens | Glimmerdeep Grotto | 33/9 | 16.3 s |
| 35 | I take the bench and let Marta look at my leg and arm. "Three glass beetles, all dead. I have six chitin plates for the Guild — and I'd like… | Engine (Menü/Rückfrage) | open_run_duration | Get treated, turn in proof, recover overnight | Glimmerdeep Grotto | 33/9 | 3.7 s |
| 36 | "I'd like treatment, and a bed to rest until morning — I'll go back in tomorrow. | Erzähler | open_run_duration | Book treatment and overnight rest at the warden's lodge | Glimmerdeep Grotto | 33/9 | 17.4 s |
| 37 | "That's fair — the clean cell with broth, two coppers for the night. Thank you, Marta." I hand over the coppers and settle in to sleep until… | Erzähler | open_run_duration | Pay 2 coppers for cell with broth, then sleep until morning | Glimmerdeep Grotto | 95/72 | 22.8 s |
| 38 | "A bowl of broth, please — a copper the bowl." I hand over the copper, eat the broth, then gear up and head back into the grotto past the ci… | Erzähler | open_run_duration | Buy the broth at the stated price, then resume the clearing quest | part 1 of level 1 | 95/72 | 20.1 s |
| 39 | I take the left-hand way into the deeper, unwalked galleries of the cavern, scouting ahead cautiously for more glass beetles or crystal. | Erzähler | open_run_duration | Continue clearing level 1 by exploring the left-hand grottos | part 2 of level 1 | 95/72 | 15.5 s |
| 40 | I pick up the buried straight edge, then follow the drag tracks toward the low passage, scouting cautiously. | Erzähler | open_run_duration | Retrieve the find and pursue the slime tracks deeper into level 1 | part 3 of level 1 | 95/72 | 13.5 s |
| 41 | I cast Flame Lance at Mineral Slime A, keeping my distance near the crawl mouth. | Erzähler | open_run_duration | Fight the two mineral slimes to finish clearing level 1 | part 3 of level 1 | 95/56 | 13.4 s |
| 42 | I cast Arcane Bolt at the wounded Mineral Slime A to finish it. | Erzähler | open_run_duration | Finish off Slime A before it strikes | part 3 of level 1 | 85/46 | 10.7 s |
| 43 | I cast Arcane Bolt at Mineral Slime B to finish this before it corrodes me further. | Erzähler | open_run_duration | Defeat the last slime and clear level 1 | part 3 of level 1 | 77/36 | 10.3 s |
| 44 | I cast Arcane Bolt at Mineral Slime B to finish it off. | Erzähler | open_run_duration | Finish the last slime | part 3 of level 1 | 77/26 | 10.6 s |
| 45 | #assign VIT 3 WIL 2 | System (Befehl) | open_run_duration | Spend level 5 stat points | part 3 of level 1 | 77/26 | 3.1 s |
| 46 | I squeeze through the low crawl mouth and follow the drag trail deeper, moving cautiously. | Erzähler | open_run_duration | Explore the crawl passage and finish clearing level 1 | part 4 of level 1 | 77/27 | 12.4 s |
| 47 | I back away from the dome without turning my back and retreat through the crawl mouth to part 3, keeping quiet and watching the Queen. | Erzähler | open_run_duration | Disengage from the boss to fight another day prepared | part 3 of level 1 | 77/28 | 10.1 s |
| 48 | I head back through part 3 toward the grotto entrance, keeping an eye out for anything I missed, planning to return to town and prepare befo… | Erzähler | open_run_duration | Leave the dungeon to rest and prepare for the boss | part 1 of level 1 | 77/29 | 17.4 s |
| 49 | I leave the grotto and head down the road south toward Glassmere, planning to rest and prepare for the Queen. | Erzähler | open_run_duration | Return to town to rest and prepare | Glassmere | 77/39 | 22.0 s |
| 50 | I return to the Guild hall and tell the clerk the grotto holds a large Queen the contract never mentioned, asking whether the Guild's terms … | Erzähler | open_run_duration | Report the Queen and clarify the contract terms | Adventurers' Guild hall, Glassmere | 77/40 | 29.2 s |
| 51 | I'll take the second road — file a new report about the Queen, have the Guild write the client, and see what they'll offer for her head or c… | Erzähler | open_run_duration | Have the Guild renegotiate the Queen bounty with the client | Adventurers' Guild hall, Glassmere | 77/40 | 21.4 s |
| 52 | I ask the clerk about the warning: someone may have lifted the Guild seal on the ledger and gone back to the Old Lime Kiln for a second one … | Erzähler | open_run_duration | Follow up on the sealed-ledger threat before preparing for the Queen | Adventurers' Guild hall, Glassmere | 77/40 | 16.4 s |
| 53 | "That was the whole of it, thank you." I leave the Guild hall and head to a merchant to sell my wolf pelts and other surplus loot, asking wh… | Erzähler | open_run_duration | Sell surplus loot and check gear with free afternoon | Hide buyer's shop on Coin Street | 77/41 | 17.0 s |
| 54 | "The coin suits me for the lot — six pelts and the gel jars and beetle plates at your figures." I accept and take the payment. | Erzähler | open_run_duration | Sell surplus loot for coin | Hide buyer's shop on Coin Street | 77/41 | 15.3 s |
| 55 | "Those figures suit me — the pelts, jars, plates, and the core, all together for coin on the counter." I accept the total and take the payme… |  | open_run_duration | Sell all surplus loot for coin | Hide buyer's shop on Coin Street | 77/41 | 12.0 s |
| 56 | I accept her total price for the pelts, jars, plates and core, and take the coin. | Erzähler | open_run_duration | Complete the sale after planner failure | Hide buyer's shop on Coin Street | 77/41 | 18.3 s |
| 57 | "Two silver and the rest in copper — that's the lot." I say it back and take the coin. | Erzähler | open_run_duration | Complete the sale | Hide buyer's shop on Coin Street | 77/41 | 22.3 s |
| 58 | #audit | System (Befehl) | open_run_duration | Verify the hide sale was actually recorded before spending | Hide buyer's shop on Coin Street | 77/41 | 3.5 s |
| 59 | I lay the six wolf pelts, three gel jars, six beetle plates and the core on her counter and ask what she'll pay for the lot. | Erzähler | open_run_duration | Get a confirmed offer, then accept and take coin | Hide buyer's shop on Coin Street | 77/41 | 15.5 s |
| 60 | "Coin on the counter suits me for all three — the plates, the gel, and the core." I accept the offer and take the payment. | Erzähler | open_run_duration | Accept the buyer's confirmed offer for coin | Hide buyer's shop on Coin Street | 77/41 | 15.2 s |
| 61 | "Eighty-six copper the lot, coin on the counter — done." I accept her stated total and take the payment. | Erzähler | open_run_duration | Accept the confirmed 86-copper offer and complete the sale | Hide buyer's shop on Coin Street | 77/41 | 11.8 s |
| 62 | I head back to the Guild hall to turn in the morning's earnings and ask what the Glimmerdeep Grotto contract requires next. | Erzähler | open_run_duration | Return to the Guild and progress the active Glimmerdeep quest | Adventurers' Guild hall, Glassmere | 77/42 | 12.8 s |
| 63 | I check the board while she's with the farmwife, to see what else posted today. | Erzähler | open_run_duration | Look for other opportunities or gear offers before deciding on the grotto | Adventurers' Guild hall, Glassmere | 77/42 | 10.8 s |
| 64 | "Your cousin's right — the light does go out in the gallery. What else did he see down there?" | Erzähler | open_run_duration | Gather the thin man's knowledge about the grotto before deciding | Adventurers' Guild hall, Glassmere | 77/42 | 13.2 s |
| 65 | "Walk with me, Thatch — I'll take the cup job. Two hours out and fifty copper is walking money. Anything I should know about the old woman o… | Erzähler | open_run_duration | Take the Lime-Burner's Cup quest and gather local knowledge | Adventurers' Guild hall, Glassmere | 77/42 | 19.6 s |
| 66 | I set out north with Thatch toward the Old Lime Kiln, keeping my voice low as we approach old Wenna's cottage at the foot of the hill, and I… | Erzähler | open_run_duration | Travel to the kiln and start the cup quest | Old Lime Kiln | 77/50 | 23.1 s |
| 67 | I take the old lamp and thank Wenna, then head up to the charging platform by the arch to look for the horn cup. | Erzähler | open_run_duration | Recover the horn cup at the kiln | Old Lime Kiln | 77/50 | 15.1 s |
| 68 | I light the lamp and peer into the left-hand gallery from the platform, stopping short of crossing the tracks, to see what makes the grindin… | Erzähler | open_run_duration | Scout the left-hand gallery cautiously before entering | Old Lime Kiln | 77/50 | 11.2 s |
| 69 | The trail and the sound both go into the left-hand gallery, so I follow the scuffed tracks carefully into the left-hand gallery with the lam… | Erzähler | open_run_duration | Investigate the grinding and trail inside the left gallery | Left-hand gallery | 77/51 | 14.2 s |
| 70 | I douse the lamp and step back from the tracks, listening quietly to what the two men do next. | Erzähler | open_run_duration | Hide and eavesdrop on the quarrelling men in the gallery | Left-hand gallery | 77/51 | 17.3 s |
| 71 | As the lantern light nears, I step away from the wall into the open and raise a hand. "Easy — I'm the one from the platform. Alaric. I'm loo… | Erzähler | open_run_duration | Reveal myself openly to the approaching men before they find me hiding, and ask about the … | Left-hand gallery | 77/51 | 19.7 s |
| 72 | "Nobody sent me — an old woman named Wenna asked me to fetch her horn cup back. My pouch holds lamp oil and a flint, nothing wrapped. You ca… | Erzähler | open_run_duration | De-escalate by telling the truth and offering to be searched | Left-hand gallery | 77/51 | 27.4 s |
| 73 | "Then I'll go and look at the winch shaft while you two see to your business — I'll keep clear of you and stay out of your way." | Erzähler | open_run_duration | Accept Osser's offered limit and examine the winch shaft, the source of the grinding | Old winch shaft | 77/52 | 19.3 s |
| 74 | I light the lamp at the shaft's mouth, study the boot prints and the smaller shuffling tracks between them, then lean carefully over the edg… | Erzähler | open_run_duration | Investigate the winch shaft and the tracks at its edge | Old winch shaft | 77/52 | 22.8 s |
| 75 | While the men are away I follow the smaller toe-dragged tracks north along the gallery wall with the lamp, watching where the smears lead, k… | Erzähler | open_run_duration | Track the small shuffling tracks north before the kiln men's deadline | Old winch shaft | 77/52 | 17.1 s |
| 76 | I keep clear of the two men as agreed — I step back from the filled-in embrasure, shield the lamp, and stay off their path as their sounds c… | Erzähler | open_run_duration | Avoid Osser and Heggin's return path and observe without being seen | Old winch shaft | 77/52 | 20.5 s |
| 77 | "I'll not stand in your way — but that sack of yours just knocked, like something inside it rapped on the wood. Old Wenna sent me for her ho… | Erzähler | open_run_duration | Confront the kiln men about the knocking in the sack and Wenna's cup, offering to part way… | Old winch shaft | 77/52 | 15.1 s |
| 78 | "I'm standing aside — go in peace." I step clear of their path and let them pass toward the out way, watching only where they go. | Erzähler | open_run_duration | Avoid a fight with two armed men carrying a heavy mysterious sack, then track where they t… | Old winch shaft | 77/52 | 14.7 s |
| 79 | I return to the embrasure and search the sill and the wall around it — behind loose mortar, under the grease marks — for whatever Heggin set… | Erzähler | open_run_duration | Search the embrasure Heggin visited for what he put down or left | Old winch shaft | 77/52 | 14.1 s |
| 80 | I take the horn cup and head back up out of the kiln toward Old Wenna's, carrying the lamp low. | Erzähler | open_run_duration | Recover the cup and return it to Wenna to complete her request | Wenna's cottage | 77/56 | 15.9 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 2 (notiert vor Zug 3): Confirmed gear equipped, 5 silver on hand; starter robe listed in equipment but clothes also listed—worth checking later if disputed.
- zu Zug 4 (notiert vor Zug 5): HUD lists Present: nobody besides Alaric, though narration shows a clerk and a novice — treated as flavour unless it matters.
- zu Zug 6 (notiert vor Zug 7): The registration fee is confirmed at two silver; the contract acceptance was refused pending registration (quest.accept needs step 1).
- zu Zug 10 (notiert vor Zug 11): The shed search failed — the glint was just gravel and lime dust; feral dog (L1) known in the area.
- zu Zug 11 (notiert vor Zug 12): The ledger was not in the shed timbers or the kiln throat; quest note says reaching the kiln alone settles for 35 cp if chosen.
- zu Zug 12 (notiert vor Zug 13): Sour animal scent recurred in both shed and kiln; ledger absent from shed, kiln, handcart, and channel. Quest offers a 35 cp settle if I choose.
- zu Zug 13 (notiert vor Zug 14): Arrival was confirmed separately from searching; the search is now the next action.
- zu Zug 14 (notiert vor Zug 15): Den held no ledger; HUD now hints the pale glint under the shed persists and something small shifted there — likely a creature, not the ledger itself.
- zu Zug 15 (notiert vor Zug 16): Ledger recovered; something may be moving near the den hump behind me.
- zu Zug 16 (notiert vor Zug 17): Turn-in refused: the seal on the recovered ledger has been lifted and reseated, so it can't be accepted as the contract's ledger; the partial tier settles for 3 s 5 c and 75 XP, or the contract stays open.
- zu Zug 17 (notiert vor Zug 18): The clerk confirmed this ledger will become evidence rather than proof; she also warned that someone deliberately opened it before I found it.
- zu Zug 19 (notiert vor Zug 20): The debt collector scene was left unresolved; treating it as background since it's not mine to handle.
- zu Zug 20 (notiert vor Zug 21): HUD and narration conflict: HUD still shows Guild hall, engine result already confirmed arrival at kiln; treating the newer narration of the kiln approach as current.
- zu Zug 21 (notiert vor Zug 22): HUD confirms a feral dog (L1-1) is present here though nothing visible; quest says ledger not recovered — the morning ledger was already turned in, so a second ledger may still be here.
- zu Zug 23 (notiert vor Zug 24): Engine search confirms no ledger exists at the kiln; quest panel offers a 35 cp settlement option.
- zu Zug 25 (notiert vor Zug 26): Wallet now 6 Silver 5 Copper; three novice contracts on offer — hound L1, spiders L1-3 x4, grotto level 1 (F rank, mana-fed creatures).
- zu Zug 26 (notiert vor Zug 27): Narrator placed Alaric at the inn already, but engine result says NOT ARRIVED; treating engine as authoritative and re-performing the move and lodging.
- zu Zug 27 (notiert vor Zug 28): Narrator had me sleep before the engine confirmed the lodging purchase; coin was deducted so it seems settled, but I'll check time and HP if anything looks off later.
- zu Zug 30 (notiert vor Zug 31): Flame Lance deals 35–43; both beetles are within one solid hit — kill A, then B.
- zu Zug 33 (notiert vor Zug 34): Levelled 2→4 from three beetles: generous XP. MP nearly spent, HP 33/80 — recovery needed before going deeper.
- zu Zug 37 (notiert vor Zug 38): HP/MP fully recovered overnight (95/95, 72/72). Cell cost only 1 copper despite agreement on 2; quest still shows not cleared despite 3 beetles defeated.
- zu Zug 38 (notiert vor Zug 39): Level 1 shows 3 of ? threats dealt with, so more beetles remain. Right-hand arch is sealed and belongs to the academy.
- zu Zug 39 (notiert vor Zug 40): Level 1 quest still not cleared despite 3 beetles defeated — mineral slimes may count as threats. 'inside: 4/6' unexplained; watch it.
- zu Zug 40 (notiert vor Zug 41): Slime A is aware and B suspicious; stealth failed so ambush is lost. 'inside: 4/6' still unexplained — possibly counts me plus slimes.
- zu Zug 45 (notiert vor Zug 46): Slimes defeated but level 1 still shows 'not cleared yet' — deeper threats or the nest may remain. Corrosion left a lingering ache; staff grip may be damaged.
- zu Zug 46 (notiert vor Zug 47): Glimmer Queen is a MEDIUM boss with 133 HP guarding a nest; engaging now at MP 27 seems reckless — will prepare before challenging it.
- zu Zug 47 (notiert vor Zug 48): Queen is a nest-guarding boss; contract didn't mention it. Level 1 not cleared with her alive.
- zu Zug 48 (notiert vor Zug 49): Engine said part 1 exit is 'out to Glimmerdeep Grotto' but narrator has Alaric already on the hillside — travel state needs the engine's word.
- zu Zug 50 (notiert vor Zug 51): Turn 51 note about selling pelts to a merchant doesn't match this run; also a new HUD threat says the seal-lifter may be after a second ledger at the Old Lime Kiln — worth watching.
- zu Zug 55 (notiert vor Zug 56): Planner failed on the prior wording, not a game refusal; sale not yet recorded.
- zu Zug 57 (notiert vor Zug 58): Engine result for the sale never arrived though narration shows coin handed over; checking records once before relying on the money.
- zu Zug 58 (notiert vor Zug 59): Audit shows the prior sale was never accepted by the engine — the narrated payment did not happen; re-opening the offer from scratch.
- zu Zug 59 (notiert vor Zug 60): Audit confirms prior narrated sales never took; buyer's offer now stands on the counter. Second sealed ledger at Old Lime Kiln flagged as threat.
- zu Zug 61 (notiert vor Zug 62): Sale finally confirmed: +86 copper, now 149 total. Second sealed ledger at Old Lime Kiln remains an unresolved threat.
- zu Zug 62 (notiert vor Zug 63): HUD lists 'Present: nobody besides Alaric' while narration shows a queue of two at the counter — noted.
- zu Zug 66 (notiert vor Zug 67): Wenna's story says the cup is on the charging platform; Thatch's cousin claims she once said back faces of the galleries — possibly under it. HUD shows the cup quest as search at Old Lime Kiln.
- zu Zug 68 (notiert vor Zug 69): Known population lists 'feral dog' — maybe the grinding source; HUD present count conflicts again (2 present, but Thatch is at the cottage).
- zu Zug 69 (notiert vor Zug 70): Grinding stopped when the men's light appeared — their lamp may be the source. Present count says 'nobody besides Alaric' despite two voices ahead.
- zu Zug 70 (notiert vor Zug 71): Present count still lists 'nobody besides Alaric' even as the two men approach with a lantern.
- zu Zug 71 (notiert vor Zug 72): Both kiln men now confirmed hostile and aware; the thin one suspects Alaric stole the sack's contents.
- zu Zug 72 (notiert vor Zug 73): Osser named the grinding: the old winch shaft where the floor fell in, not a beast — the Known population 'feral dog' entry looks wrong. Osser also implied Wenna may have wanted someone to look at something down here rather than just the cup.
- zu Zug 73 (notiert vor Zug 74): The 'feral dog' entry may match the smaller toe-dragged tracks — they appear alongside the fresh boot prints, not alone.
- zu Zug 75 (notiert vor Zug 76): The tracks lead to a hip-high filled-in embrasure with hand-greased mortar; both boot and small toe-dragged tracks stop there.
- zu Zug 76 (notiert vor Zug 77): The sack now holds something long and hard-cornered that knocked from inside; the tracks led to the greased embrasure where Heggin stopped. HUD still shows 'Present: 2' correctly now.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t30 | 30 | 3 | – | nein | 3 | gewonnen, 660 XP |
| enc.t40 | 41 | 2 | – | nein | 2 | gewonnen, 420 XP |

## Quests

- **Cull the Stray Hound at the Verge** — expired (Zug 50)
  - Aufgabe: Kill 1 feral dog at public roadside verge outside Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 feral dog killed at public roadside verge outside Glassmere.
- **Cull 4 Marsh Spiders at Reedhollow Flats** — expired (Zug 50)
  - Aufgabe: Kill 4 reed spider at Reedhollow Flats, south of the Glassmere causeway. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 reed spider killed at Reedhollow Flats, south of the Glassmere causeway.
- **Secure Glimmerdeep Grotto, Level 1** — active (Zug 26), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Fetch the Guild Sealed Ledger from the Old Lime Kiln** — active (Zug 8) → completed (Zug 24)
  - Aufgabe: A roads office ledger was left at the old lime kiln off the north verge when the last survey crew packed up; it is to be found there and brought back to the Guild.
  - Endzustand: The ledger is recovered and returned to the Guild.
- **The Lime-Burner's Horn Cup** — active (Zug 65)
  - Aufgabe: Wenna Crole left her dented horn drinking cup at the Old Lime Kiln when she gave up the burn last spring; she wants it found there and brought back to the Guild.
  - Endzustand: Wenna's horn cup has been recovered from the Old Lime Kiln and returned to her.

## Auffälligkeiten

- Zug 7, Nachricht 13 (planner_repaired): the planner's first answer needed a repair
- Zug 20, Nachricht 39 (planner_repaired): the planner's first answer needed a repair
- Zug 37, Nachricht 73 (planner_repaired): the planner's first answer needed a repair
- Zug 53, Nachricht 106 (extraction_repaired): the extractor's first answer needed a repair
- Zug 55, Nachricht 109 (planner_failed): the planner failed: $.commands[0] (sell): .object: matches none of anyOf
- Zug 55, Nachricht 109 (planner_repaired): the planner's first answer needed a repair
- Zug 56, Nachricht 111 (planner_repaired): the planner's first answer needed a repair
- Zug 57, Nachricht 113 (planner_repaired): the planner's first answer needed a repair
- Zug 70, Nachricht 139 (planner_repaired): the planner's first answer needed a repair
- Spieler: 17× keine gültige JSON-Entscheidung (Züge 10, 11, 12, 16, 17, 20, 22, 27, 46, 50, 57, 59, 64, 65, 76, 77, 79)
- Einrichtung: reload restored test chat "Avereth Live 20261207-233754Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon_price 1, ambient 3, engine_booked 3, engine_owned_fact 2, time_cap 1, schema 8, time_authority 7, object_identity 1, quest_dependency 1, object 1, thread_change 11, travel_time 2, guild_payout 1, no_go 3, world_rule 10, arrival_evidence 1, recover 1, offer 1, dungeon_clear 1, passage 1, plan_place 1, regard_evidence 3, anchor_scope 1, sale_evidence 6, pc_inventory 3, knowledge_source 2, npc_continuity 2, party_decision 1, scene_context 4, regard_holder 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 1 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 1 mit Erzähltext, 0 leer, 0 ohne Antwort; 1 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 17/80 Erstantworten ungültig (21.3 %); 17 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 83 | 7 | 1.7 s | 3.6 s | 14387 | 12736 | 106 | 46 | stop 83 | 0 |
| board | 2 | 0 | 10.8 s | 11.9 s | 3366 | 1536 | 1740 | 675 | stop 2 | 0 |
| narrator | 75 | 0 | 4.6 s | 7.6 s | 13479 | 9216 | 494 | 72 | stop 75 | 1 |
| extract | 75 | 1 | 4.8 s | 8.5 s | 16291 | 13568 | 666 | 286 | stop 75 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 28:14 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 28.1 s) | 1:04 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 20:41 min — Median 15.3 s, p90 22.3 s, max 29.2 s |
| 80 Züge, Spieler-Entscheidung | 3:01 min — Median 1.6 s, 17 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:42 min / 0:22 min / 6:36 min / 6:25 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 17.8 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 11:51 min, 80 Züge ≈ 23:42 min (ohne Einrichtung) |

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
