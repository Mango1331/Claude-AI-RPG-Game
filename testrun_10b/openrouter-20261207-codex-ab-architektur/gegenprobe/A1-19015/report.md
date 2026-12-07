# Avereth Live-Test 20261207-151944Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgebrochen: Fehler im Runner — player failure: no usable decision after 3 attempts (invalid_json, invalid_json, invalid_json)
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** mage (mage.arcane_bolt, mage.arcane_ward) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Mage: a curious newcomer who listens to witnesses, follows promising leads and prepares for danger.
- **Züge:** 65 · **Dauer:** 28:49 min · **LLM-Aufrufe der Engine/des Erzählers:** 183
- **Beobachtete Abdeckung:** 10 unterschiedliche gebuchte Reiseziele · 1 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 8
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | b304f65135f0 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/workspace/av287-host/SillyTavern), isolierte Instanz auf Port 8181, Start 21.1 s |
| Browser | chromium 156.0.8078.79 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/A1-19015/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/A1-19015/api/v1/models: 428 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 2 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-151944Z-roadside_livelihood“, Seed 19015 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Mage as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select base class in creation menu | public roadside verge outside Glassmere | 80/60 | 3.2 s |
| 2 | I pick Arcane Bolt and Arcane Ward as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation | public roadside verge outside Glassmere | 80/72 | 2.7 s |
| 3 | I walk into Glassmere and head for the Adventurers' Guild to look for novice-friendly work. | Erzähler | open_run_duration | Find the Guild and a first job | Adventurers' Guild hall, Glassmere | 80/72 | 49.3 s |
| 4 | I walk up to the notice board and read the five notices under the NOVICE WORK sign. | Erzähler | open_run_duration | Find a first job at the Guild | Adventurers' Guild hall, Glassmere | 80/72 | 13.8 s |
| 5 | I take the astrolabe notice to the clerk and ask to claim it. | Erzähler | open_run_duration | Accept the astrolabe quest at the desk | Adventurers' Guild hall, Glassmere | 80/72 | 14.7 s |
| 6 | "I'll register," I tell the clerk, agreeing to the two silver fee. I sit at the counter and sign the roll where she indicates. | Erzähler | open_run_duration | Register with the Guild to unlock contracts | Adventurers' Guild hall, Glassmere | 80/72 | 22.8 s |
| 7 | "Yes, stamp the astrolabe notice — here's the fifty copper," I say, laying it on the counter. |  | open_run_duration | Claim the astrolabe quest after registering | Adventurers' Guild hall, Glassmere | 80/72 | 11.4 s |
| 8 | I hand the clerk fifty copper and ask her to stamp the astrolabe notice. | Erzähler | open_run_duration | Claim the astrolabe quest with clear wording | Adventurers' Guild hall, Glassmere | 80/72 | 16.4 s |
| 9 | #pay dec.pay.t7.1 | System (Befehl) | open_run_duration | Pay the 50 copper for the astrolabe contract notice | Adventurers' Guild hall, Glassmere | 80/72 | 2.7 s |
| 10 | The payment is made. "Check your roll — I signed this morning and paid the two silver," I say. "Am I registered? If not, register me now." | Erzähler | open_run_duration | Resolve the contradiction: pay accepted but engine says not a Guild member | Adventurers' Guild hall, Glassmere | 80/72 | 21.8 s |
| 11 | #bag | System (Befehl) | open_run_duration | Check funds before paying the 2 silver registration fee | Adventurers' Guild hall, Glassmere | 80/72 | 2.7 s |
| 12 | "No coin, as you see," I tell the clerk. "The notice keeps — I'll be back with the fee. Meanwhile, is there any work around here that pays t… | Erzähler | open_run_duration | Find same-day paid work to afford the 2 silver registration fee | Adventurers' Guild hall, Glassmere | 80/72 | 21.4 s |
| 13 | "The knife work's mine," I tell the hunter. "Ten copper for five birds — lead on to the Wool Zinnia." | Erzähler | open_run_duration | Take the same-day skinning job to earn the registration fee | Wool Zinnia | 80/72 | 17.3 s |
| 14 | I take up the knife and start skinning the first hare at the trestle table, keeping the blade away from my thumb. | Erzähler | open_run_duration | Do the skinning job to earn ten copper | Wool Zinnia | 80/72 | 23.6 s |
| 15 | I set the knife down and wipe my hands on my sleeve. "Five's worth and one over — your count, your coin. Ten copper, as agreed." | Erzähler | open_run_duration | Get paid for the skinning job | Wool Zinnia | 80/72 | 17.5 s |
| 16 | "Ten copper, Harl — counted fair. I'll think on tomorrow." | Erzähler | open_run_duration | Collect the paid fee and stay on good terms with Harl | Wool Zinnia | 80/72 | 18.7 s |
| 17 | I leave the Wool Zinnia and head back through the streets to the Guild hall, where I ask the clerk: "Ten copper toward it now — what does th… | Erzähler | open_run_duration | Return to the Guild hall and pay the registration fee | Adventurers' Guild hall, Glassmere | 80/72 | 25.0 s |
| 18 | "Understood — the whole sum when I have it. Is there any work on the board today that pays a stranger with a staff, or ought I ask the yard … | Erzähler | open_run_duration | Find same-day paid work to close the 2-silver registration gap | Adventurers' Guild hall, Glassmere | 80/72 | 16.8 s |
| 19 | I point at the astrolabe notice. "That one — a day's walk up the north road and back for fifty copper. Can a stranger take it, or is that me… | Erzähler | open_run_duration | Ask whether the astrolabe errand is open to non-members | Adventurers' Guild hall, Glassmere | 80/72 | 21.5 s |
| 20 | I approach the two Proven-rank men at the board and ask: "You both eyeing the wolf notice at Cold Ford? I'm a stranger here hoping to earn t… | Erzähler | open_run_duration | Seek paid work or a share offer from the adventurers at the board | Adventurers' Guild hall, Glassmere | 80/72 | 14.9 s |
| 21 | I thank them and ask the broad one for directions: "Which road west, and where along it past the Ford does this drover watch his flock? I'll… | Erzähler | open_run_duration | Get the drover's location to seek paid night-watching work | Adventurers' Guild hall, Glassmere | 80/72 | 26.4 s |
| 22 | "Company walking suits me — I'm ready now. Which of you is the younger's name, by the way?" I gather my staff and head for the west gate wit… | Erzähler |  | Join the two adventurers as far as the bridge, heading for the drover Ollan | Ollan's drover camp past the Cold Ford bridge | 80/72 | 20.7 s |
| 23 | "Ollan — Alaric, mage. The pair at the Guild said you pay coppers for a night's watching. I'll stand your fire-ring tonight and keep the wol… | Erzähler | open_run_duration | Neglect nothing: pitch myself to Ollan for the night-watch job | Ollan's drover camp past the Cold Ford bridge | 80/72 | 18.5 s |
| 24 | "Sorrel, Bradan — those are your three, right here. I'm helping." I raise my staff and cast my offensive spell at the nearest wolf (Grey Wol… | Erzähler | open_run_duration | Aid the cull and earn a share | Ollan's drover camp past the Cold Ford bridge | 61/62 | 12.0 s |
| 25 | I cast Arcane Bolt at Grey Wolf B, the one biting my leg. | Erzähler | open_run_duration | Keep fighting the cull wolves, finish Grey Wolf B first | Ollan's drover camp past the Cold Ford bridge | 51/52 | 10.5 s |
| 26 | I cast Arcane Bolt at Grey Wolf C, point-blank while it grips my thigh. | Erzähler | open_run_duration | Finish the cull — kill the last wolf | Ollan's drover camp past the Cold Ford bridge | 42/42 | 38.2 s |
| 27 | I cast Arcane Bolt at Grey Wolf C, point-blank, to finish it. | Erzähler | open_run_duration | Finish the cull — kill the last wolf | Ollan's drover camp past the Cold Ford bridge | 42/32 | 27.3 s |
| 28 | #assign INT 4 WIL 3 VIT 3 | System (Befehl) | open_run_duration | Spend the ten free stat points from the two level-ups on a mage-appropriate spread | Ollan's drover camp past the Cold Ford bridge | 42/32 | 3.4 s |
| 29 | I sit by the fire and say to Ollan: "Do it — stitch the bite. And what price for the salve and the needlework together? I'll pay if it's fai… | Erzähler | open_run_duration | Accept Ollan's treatment offer and get the binding price | Ollan's drover camp past the Cold Ford bridge | 42/32 | 16.0 s |
| 30 | #pay 1 | System (Befehl) | open_run_duration | Pay Ollan the two coppers for the stitching and salve offer | Ollan's drover camp past the Cold Ford bridge | 42/32 | 2.9 s |
| 31 | I hold still for the stitching and fish out two coppers. "Salve and linen at two coppers, as you said — take them now while my hands are ste… | Erzähler | open_run_duration | Pay Ollan for the salve and linen and then head to Cold Ford with the others | Ollan's drover camp past the Cold Ford bridge | 42/32 | 20.0 s |
| 32 | I stand, wince at the stitched bite, and say: "I'm owed to your wife, Ollan — she'll have her two coppers when next we meet. I'll walk with … | Erzähler | open_run_duration | Accept the stitcher's credit and leave for Cold Ford with the two adventurers | Cold Ford bridge-approach | 42/40 | 35.1 s |
| 33 | I answer Sorrel: "Mage — word-seller, as Bradan says. First the Guild hall to see what postings are up, then the market." And I cross the br… | Erzähler | open_run_duration | Reach the Cold Ford Guild house and check postings for work | Cold Ford Guild house | 42/46 | 33.0 s |
| 34 | I go to the clerk's desk and say: "Good afternoon. I'm new in town — a mage, looking for work. What contracts do you have open that pay coin… | Erzähler | open_run_duration | Ask the Guild clerk about paying contracts | Cold Ford Guild house, Cold Ford | 42/46 | 19.3 s |
| 35 | I look from the form to my purse and say: "I want that registration, but my purse is empty on me — I've two coppers of debt owed and nothing… | Erzähler | open_run_duration | Get the two coppers needed to register at the Guild branch | Cold Ford Guild house, Cold Ford | 42/46 | 54.1 s |
| 36 | I take Bradan's stake. "Against a cut from the cull, a fair one — say a fifth — and thank you."  I slide the coppers to the clerk with the r… | Erzähler | open_run_duration | Accept Bradan's two-copper stake and register at the Cold Ford Guild branch, owing him a c… | Cold Ford Guild house, Cold Ford | 42/46 | 37.3 s |
| 37 | Since twenty is past me, I turn from the counter and say to Bradan: "Keep your coppers. There's a drover west of town paying for a night's w… | Erzähler | open_run_duration | Pursue the drover's paid night-watch lead to earn registration money | Cold Ford Guild house, Cold Ford | 42/46 | 21.6 s |
| 38 | "Walk me to the bridge, then, and I'll ask Ollan straight — watch or no watch, I'd rather hear it from him. And I'll take that form with me,… | Erzähler | open_run_duration | Take the registration form and leave with Bradan for Ollan's drover camp to ask about the … | Cold Ford bridge-approach | 42/52 | 18.4 s |
| 39 | I say to Bradan: "Thanks for the walk — I'll cross and find Ollan's fire." Then I cross the bridge and follow the first track after the wate… | Erzähler | open_run_duration | Reach Ollan's camp and ask about the paid night watch | Ollan's drover camp past the Cold Ford bridge | 42/54 | 27.8 s |
| 40 | I tell the woman: "Then I'll wait for Ollan at dusk and talk to him myself." Meanwhile I walk to the alder fringe and follow the fresh wolf … | Erzähler | open_run_duration | Wait for Ollan while scouting the fresh wolf trail | Ollan's drover camp past the Cold Ford bridge | 42/54 | 25.8 s |
| 41 | I walk back to the fire-ring and tell the woman and the kindling man: "Found the den — in the alders, past a dead ewe. Three wolves at least… | Erzähler | open_run_duration | Report the den find and wait for Ollan | Ollan's drover camp past the Cold Ford bridge | 42/54 | 25.6 s |
| 42 | I take the bread and broth, sit by the fire to eat, and wait for Ollan's return at dusk to give him the den news. | Erzähler | open_run_duration | Eat the offered food and wait for Ollan to negotiate the paid watch | Ollan's drover camp past the Cold Ford bridge | 42/54 | 22.0 s |
| 43 | I say to Ollan: "For the watch tonight I'll take the wage any watcher gets, plus my supper. For the den, burn it now while they're out — do … | Erzähler | open_run_duration | Name a fair price for both jobs — night watch and burning the den now — so Ollan can decid… | Ollan's drover camp past the Cold Ford bridge | 42/54 | 24.4 s |
| 44 | I shake Ollan's hand. "Done — watch and burn, on your terms." Then, keeping my eyes on the grey shape on the heath: "Ollan, that one's out e… | Erzähler | open_run_duration | Seal the watch-and-burn bargain and ask Ollan how to treat the wolf watching the camp | Ollan's drover camp past the Cold Ford bridge | 42/54 | 14.9 s |
| 45 | I answer Ollan: "They carried this morning. I'll hold to the den burn at dark — and the watch starts now. What wage and which shift do the l… | Erzähler | open_run_duration | Confirm the watch arrangement and begin the paid night watch while waiting for dark to bur… | Ollan's drover camp past the Cold Ford bridge | 42/54 | 25.5 s |
| 46 | I tell Ollan: "Dark's down — I'm off to burn the den while the pack's still out." I take a burning brand from the fire and head for the root… | Erzähler | open_run_duration | Burn the wolf den at dark as bargained with Ollan | Wolf den-mouth under the root buttress | 42/56 | 15.0 s |
| 47 | I thrust the burning brand deep into the den-mouth and hold it there, kindling the root tangle, keeping my eyes on the heath and ready to ba… | Erzähler | open_run_duration | Burn the wolf den as bargained with Ollan | Wolf den-mouth under the root buttress | 42/56 | 13.4 s |
| 48 | I back away along the track to the fire-ring, keep an eye on the heath wolf, and tell Ollan: "Den's lit and burning — something alive down t… | Erzähler | open_run_duration | Report the den burn to Ollan and rejoin the watch | Ollan's drover camp past the Cold Ford bridge | 42/57 | 18.5 s |
| 49 | I take the bowl of supper from Ollan, and as I eat I ask: "What's the wage for the watch, so we're square — and that's supper paid besides t… | Erzähler | open_run_duration | Settle supper and watch terms before starting the shift | Ollan's drover camp past the Cold Ford bridge | 42/57 | 22.5 s |
| 50 | I finish the bowl and settle by the fire for the dark dog's watch, back to the flames, eyes on the heath — and I say to Ollan: "One copper a… | Erzähler | open_run_duration | Accept the wage terms and begin the dark watch | Ollan's drover camp past the Cold Ford bridge | 42/57 | 30.1 s |
| 51 | I keep the dark watch through the moon's passing, eyes on the heath wolf and the fold, ready to sing out if it moves toward the fold — then … | Erzähler | open_run_duration | Serve the watch shift and hand over to Hedley at moonset | Ollan's drover camp past the Cold Ford bridge | 42/57 | 19.6 s |
| 52 | I settle into my bedroll by the cart and sleep until morning, leaving Hedley to the owl's watch. | Erzähler | open_run_duration | Recover through the night after the watch shift | Ollan's drover camp past the Cold Ford bridge | 105/116 | 26.9 s |
| 53 | I take the horn, eat the porridge, and head down to the ford shallows to find Ollan — I want to tell him the den burned out and the hill's w… | Erzähler | open_run_duration | Report the den burn to Ollan and collect the agreed payment | Cold Ford shallows | 105/116 | 21.6 s |
| 54 | I give Ollan the full account: the den burned through at dark, the fire held inside the ring, the scrabbling died down in the night, and the… | Erzähler | open_run_duration | Report the den burn in full and collect the agreed payment, settling my debt | Cold Ford shallows | 105/116 | 30.0 s |
| 55 | I keep my voice low and step slowly off the track toward the water's edge, staff in hand and ready, giving the wolf a clear line past us — b… | Erzähler | open_run_duration | Avoid a needless fight but be ready if the wolf attacks | Cold Ford shallows | 105/116 | 23.5 s |
| 56 | I pocket the four coppers and tell Ollan I'll be up by supper — then ask if I can lend a hand at the ford with the shallows until then. | Erzähler | open_run_duration | Lend a hand and return for the supper terms | Cold Ford shallows | 105/116 | 24.3 s |
| 57 | I dry off, warm up by the fire, and come up to Ollan's camp at supper to talk terms over the fire. | Erzähler | open_run_duration | Return for supper and negotiate the watch terms | Cold Ford bridge-approach | 105/116 | 11.0 s |
| 58 | I rest and dry off until evening, then go up to Ollan's camp to talk terms over the fire. | Erzähler | open_run_duration | Rest until supper, then negotiate the watch terms | Ollan's drover camp past the Cold Ford bridge | 105/116 | 18.7 s |
| 59 | I take the bowl, eat, and say: 'Two coppers a night, food and fire included, regular watches till the hill's quiet or the wool's off — which… | Erzähler | open_run_duration | Negotiate regular watch terms and collect the promised ford pay | Ollan's drover camp past the Cold Ford bridge | 105/116 | 17.8 s |
| 60 | I take the two coppers from Ollan's hand and say: 'It's my yes. Two a night till the wool's off, first watch tonight.' | Erzähler | open_run_duration | Accept the watch terms and collect the ford pay | Ollan's drover camp past the Cold Ford bridge | 105/116 | 26.3 s |
| 61 | I hand the camp woman two coppers and say: 'For the salve and linen — that square's settled.' Then to Ollan: 'I'll take the turn till first … |  | open_run_duration | Settle the kit debt and choose the night watch turn | Ollan's drover camp past the Cold Ford bridge | 105/116 | 7.1 s |
| 62 | I take the turn till first grey — I'll walk the fire-ring after Hedley's sleep and sing out if the wolf moves on the fold. | Erzähler | open_run_duration | Book the night watch choice cleanly | Ollan's drover camp past the Cold Ford bridge | 105/116 | 19.0 s |
| 63 | I take the bowl of porridge when it comes and say to Ollan: 'Fold's whole and I'm ready — how do you want the burning done while the sun's h… | Erzähler | open_run_duration | Eat and join the morning's den-burning plan | Ollan's drover camp past the Cold Ford bridge | 105/116 | 18.9 s |
| 64 | I say to Ollan: 'The wind plan suits me — I'll stand between the back hole and the heath. Let's cut the furze while the dew holds, and I'll … | Erzähler | open_run_duration | Agree to the den-burning plan and start the climb with the furze | Ollan's drover camp past the Cold Ford bridge | 105/116 | 26.3 s |
| 65 | I stand ready between the back hole and the heath, eyes on the slope, watching for anything bolting from the smoke. | Erzähler | open_run_duration | Hold position for the bolt during the den-burning | Ollan's drover camp past the Cold Ford bridge | 105/116 | 18.5 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 5 (notiert vor Zug 6): Registration costs 2 silver, one-time; my starting funds have not been confirmed anywhere yet.
- zu Zug 6 (notiert vor Zug 7): Registration succeeded: I received a Guild plate; the 2 silver fee was confirmed by the clerk. My remaining funds still unconfirmed — should check with #status.
- zu Zug 9 (notiert vor Zug 10): Engine refused the quest acceptance with 'not a Guild member' even though registration seemed confirmed on turn 7; paid 50 cp, wallet now 0 cp.
- zu Zug 11 (notiert vor Zug 12): Wallet confirmed at 0 cp; I own only a pouch and the Guild plate. Clerk holds the paid 50 cp notice and will register me once the fee is paid.
- zu Zug 15 (notiert vor Zug 16): Hunter named Harl, offered repeat work; narration implies 10 cp earned but no System confirmation of wallet yet.
- zu Zug 16 (notiert vor Zug 17): Wallet still not System-confirmed; earned 10 cp from Harl by narration. Laundry offer at the Zinnia was explicitly non-binding.
- zu Zug 17 (notiert vor Zug 18): Clerk confirmed fee: 2 silver, one payment, coppers accepted; my 10 cp not yet paid toward anything and wallet still not System-confirmed.
- zu Zug 20 (notiert vor Zug 21): Board confirms cull contracts all members-only; astrolabe errand also contract-locked despite narrator's earlier framing. Non-Guild odd jobs (drover watch, yard work) are the confirmed stranger path.
- zu Zug 23 (notiert vor Zug 24): The cull notice's three greys match the visible wolves; helping may earn coin without needing the night-watch deal.
- zu Zug 26 (notiert vor Zug 27): Wolf C nearly dead (3 HP); Ollan's crook knocked it back but it's still ENGAGED with me.
- zu Zug 27 (notiert vor Zug 28): Combat ended clean: three greys defeated, +420 XP, two level-ups, 3 pelts and 6 fangs looted, HP 42/80. Ollan offered stitching and poppy salve with no price named — PRICE OPEN; I need to ask for the total next.
- zu Zug 28 (notiert vor Zug 29): Ollan's PRICE OPEN listing covers stitching plus poppy salve with no total named yet.
- zu Zug 30 (notiert vor Zug 31): Payment card lapsed before #pay; nothing changed hands, so I re-offer the two coppers directly.
- zu Zug 31 (notiert vor Zug 32): Purse is empty — the coppers are gone somewhere unexplained; Alarik now carries a recorded two-copper debt to Ollan's wife.
- zu Zug 32 (notiert vor Zug 33): Bridge reached; travel confirmed by System. New lead: drover west of town pays for night watching against wolves — must ask him myself.
- zu Zug 33 (notiert vor Zug 34): Guild board has only unpaid/leavings notices; the clerk is the source for paid work. My purse is empty and I carry a two-copper debt to Ollan.
- zu Zug 34 (notiert vor Zug 35): Registration confirmed as two coppers, name and rank claimed; contracts reserved for members. Alaric's purse is empty, so registration is blocked until money is found.
- zu Zug 35 (notiert vor Zug 36): Guild board now shows five open paying contracts; wolf cull needs 4 kills and 3 wolves may already be dead on the heaths — count must be verified through the contract, not the story.
- zu Zug 36 (notiert vor Zug 37): Registration fee corrected to twenty coppers (two silver), not two — Bradan's stake failed. Form stays good until closing, so paying later still works.
- zu Zug 37 (notiert vor Zug 38): Registration fee is twenty coppers; form is on the ground to take and stays valid till closing. Bradan will come only as far as the bridge.
- zu Zug 39 (notiert vor Zug 40): The watch is taken by two other lads, but Ollan pays whoever stands and is out with the dog until dusk.
- zu Zug 41 (notiert vor Zug 42): A fresh 'Take' marker confirms the bread and broth on the ground.
- zu Zug 43 (notiert vor Zug 44): Engine labels the visible wolf 'Grey Wolf D · HP 32/32 · MEDIUM' — combat-ready, unlike the earlier L1–3 note. Bargain not yet confirmed as accepted in the System; only Ollan's spoken offer.
- zu Zug 44 (notiert vor Zug 45): Bargain sealed by handshake, but no System confirmation of the deal yet — wage, supper and five-or-six coppers still unverified.
- zu Zug 45 (notiert vor Zug 46): Supper is still an open offer with no named price; the den burn payment (five or six coppers) is agreed in narration but not yet System-confirmed.
- zu Zug 48 (notiert vor Zug 49): Den burn done but no System payment confirmed; supper is an open offer with no named total; two-copper debt for stitching still stands.
- zu Zug 49 (notiert vor Zug 50): Payment is a promise: one copper tonight, four pending the burn's confirmation; two-copper debt for stitching stands.
- zu Zug 50 (notiert vor Zug 51): The den scrabbling stopped and the burn has burned down to char; the five-copper den payment remains pending until Ollan confirms the hill went quiet.
- zu Zug 51 (notiert vor Zug 52): Den burn and pending coppers still await System confirmation.
- zu Zug 54 (notiert vor Zug 55): A second grey wolf, winter-thin with a dark foreleg, came to the shallows working the burn-smell — possibly the same hill wolf following the char scent.
- zu Zug 55 (notiert vor Zug 56): Den and watch payment confirmed as four coppers in hand; debts settled.
- zu Zug 59 (notiert vor Zug 60): Ollan's earlier 'ACTION NOT POSSIBLE' was only a parse artifact; the deal was confirmed in narration and he's waiting on my yes.
- zu Zug 60 (notiert vor Zug 61): Paid the debt in narration rather than #pay; will check the HUD next turn to confirm it's marked settled, and the watch choice.
- zu Zug 61 (notiert vor Zug 62): Payment of the two-copper debt and the watch choice were refused only as a parse failure; retrying them split into simple actions.
- zu Zug 62 (notiert vor Zug 63): Watch turn passed without incident; the two-copper debt remains unresolved on the record despite the narration payment — will verify with #audit when a System answer is next due.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t21 | 24 | 3 | – | nein | 3 | gewonnen, 420 XP |

## Quests

Keine angenommen.


## Auffälligkeiten

- Zug 7, Nachricht 13 (planner_failed): the planner failed: $.commands[1] (pay): : missing required "quote"; pay seq 2: the money "the fifty copper" is no single amount in his message (no_action_anchor); quote his exact coin words, or null when he names none
- Zug 7, Nachricht 13 (planner_repaired): the planner's first answer needed a repair
- Zug 16, Nachricht 32 (extraction_repaired): the extractor's first answer needed a repair
- Zug 22, Nachricht 44 (extraction_repaired): the extractor's first answer needed a repair
- Zug 33, Nachricht 66 (extraction_repaired): the extractor's first answer needed a repair
- Zug 42, Nachricht 83 (planner_repaired): the planner's first answer needed a repair
- Zug 61, Nachricht 121 (planner_failed): the planner failed: pay seq 1: the money "two coppers" is no single amount in his message (no_action_anchor); quote his exact coin words, or null when he names none
- Zug 61, Nachricht 121 (planner_repaired): the planner's first answer needed a repair
- Spieler: 11× keine gültige JSON-Entscheidung (Züge 9, 11, 17, 19, 20, 33, 41, 48, 66)
- Einrichtung: reload restored test chat "Avereth Live 20261207-151944Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon 5, guild_canon_price 3, schema 5, guild_payout 1, anchor_first_contact 3, engine_owned_memory 1, party_decision 3, board_stable_player 1, arrival_evidence 2, world_rule 9, quest_dependency 1, regard_evidence 5, offer 3, guild_branch 1, regard_holder 3, standpoint_evidence 2, thread_change 10, group_unclear 2, time_authority 6, anchor_scope 1, engine_recovery 1, coin_evidence 2, thread_source 2.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 1 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 1 mit Erzähltext, 0 leer, 0 ohne Antwort; 1 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 9/66 Erstantworten ungültig (13.6 %); 10 Zusatzanfragen; 1 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 62 | 3 | 2.0 s | 4.5 s | 14612 | 12736 | 163 | 72 | stop 62 | 0 |
| board | 3 | 1 | 14.5 s | 18.2 s | 3416 | 3072 | 1534 | 563 | stop 3 | 0 |
| narrator | 58 | 0 | 6.4 s | 10.4 s | 13467 | 8960 | 586 | 133 | stop 58 | 1 |
| extract | 60 | 3 | 7.6 s | 14.9 s | 16733 | 13568 | 719 | 325 | stop 60 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 28:49 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 21.1 s) | 0:48 min |
| 65 Züge, Spiel (Senden bis HUD nach der Extraktion) | 22:08 min — Median 19.6 s, p90 30.1 s, max 54.1 s |
| 65 Züge, Spieler-Entscheidung | 3:11 min — Median 2.1 s, 11 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:38 min / 0:42 min / 6:54 min / 8:21 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 23.4 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 15:34 min, 80 Züge ≈ 31:09 min (ohne Einrichtung) |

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
