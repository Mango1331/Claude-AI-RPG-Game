# Avereth Live-Test 20261211-064752Z-nu_free_m_v3

## Kurzfassung

- **Ergebnis:** planner_failed — turn 66: the semantic Planner failed before story generation (Remote completion is unknown. No automatic retry was sent.)
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** mage (mage.arcane_bolt, mage.arcane_wave) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nu_free_m_v3 („Nutzertest freie Kampagne Mage (Nutzerprofil)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Mage: friendly with a dry humour, curious about magic and about the people he works with.
- **Züge:** 66 · **Dauer:** 16:58 min · **LLM-Aufrufe der Engine/des Erzählers:** 175
- **Beobachtete Abdeckung:** 11 unterschiedliche gebuchte Reiseziele · 4 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 5
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | b7dc955981df (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8181, Start 19.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/P3-M-43003-N8-T1/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/P3-M-43003-N8-T1/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261211-064752Z-nu_free_m_v3“, Seed 43003 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | *i choose mage as my base class* | Engine (Menü/Rückfrage) | creation_complete | pick the mage class | public roadside verge outside Ashbridge | 80/60 | 3.5 s |
| 2 | arcane bolt and arcane wave | Engine (Menü/Rückfrage) | creation_complete | pick my two starter skills | public roadside verge outside Ashbridge | 80/72 | 3.2 s |
| 3 | *i make my way to the adventurers guild in Ashbridge* | Erzähler | open_run_duration | go to the guild | Adventurers' Guild hall, Ashbridge | 80/72 | 14.3 s |
| 4 | *i walk up to the counter and say* hello my name is alaric and im here to register | Erzähler | open_run_duration | register at the guild | Adventurers' Guild hall, Ashbridge | 80/72 | 8.7 s |
| 5 | alaric. and ill pay the twenty gold *i say* | Erzähler | open_run_duration | register at the guild | Adventurers' Guild hall, Ashbridge | 80/72 | 9.8 s |
| 6 | thank you *i say and go look at the board* | Erzähler | open_run_duration | look at the quest board | Adventurers' Guild hall, Ashbridge | 80/72 | 8.7 s |
| 7 |  | Erzähler | open_run_duration | take the dog job | Adventurers' Guild hall, Ashbridge | 80/72 | 8.2 s |
| 8 | *i head out and follow the cart ruts past the tanners yard, water on my left* | Erzähler | open_run_duration | head to the riverside verge | public roadside verge outside Ashbridge | 80/72 | 11.5 s |
| 9 | *i nod to the boy and say* then ill wait with you. mind if i stand here by the fence | Erzähler | open_run_duration | wait for the dog with the boy | public roadside verge outside Ashbridge | 80/72 | 11.2 s |
| 10 | *i keep the fence at my back and step out, fingers already tracing the bolt* stay on the bale | Erzähler | open_run_duration | step into range and hit the dog with arcane bolt | public roadside verge outside Ashbridge | 80/62 | 11.8 s |
| 11 | *i drag it off the ruts with the boys help then thank him and head back to the guild hall for the turn-in* | Erzähler | open_run_duration | return to guild and turn in the job | Adventurers' Guild hall, Ashbridge | 80/62 | 14.9 s |
| 12 | #assign int 3 vit 2 | System (Befehl) | open_run_duration | spend level up points | Adventurers' Guild hall, Ashbridge | 80/62 | 3.3 s |
| 13 | *i pocket the coin, nod to Mara and say* quick when it works *i then go back to the board and look over the new slips* | Erzähler | open_run_duration | look at the board for a new job | Adventurers' Guild hall, Ashbridge | 80/62 | 11.4 s |
| 14 | *i take the pike slip off the board* two pike by the millpond, thats my level | Erzähler | open_run_duration | accept the millpond pike contract | Adventurers' Guild hall, Ashbridge | 80/62 | 10.9 s |
| 15 | *i tuck the slip away and head for the east gate* | Erzähler | open_run_duration | head to the millpond | old millpond off the quarry track, Ashbridge countryside | 80/67 | 11.9 s |
| 16 | *i walk to the boys and whisper* where do the ducks go missing, that where it lays | Erzähler | open_run_duration | ask the boys about the pike | old millpond off the quarry track, Ashbridge countryside | 80/67 | 11.8 s |
| 17 | *i nod to the woman and say* ill keep clear of your washing if you keep clear of the reeds. the little one first, i take it? | Erzähler | open_run_duration | talk to the washerwoman, plan the hunt | old millpond off the quarry track, Ashbridge countryside | 80/67 | 8.5 s |
| 18 | *i take a spot by the stones a step back from the water, staff loose in my hand* then ill wait for the greedy one *i watch the dripping hem* | Erzähler | open_run_duration | bait the little pike at the washing stones | old millpond off the quarry track, Ashbridge countryside | 80/67 | 9.6 s |
| 19 | *i raise my staff and strike at the surfacing pike with a bolt of lightning* | Erzähler | open_run_duration | attack the giant pike | old millpond off the quarry track, Ashbridge countryside | 66/57 | 8.6 s |
| 20 | *i finish it with another bolt* | Erzähler | open_run_duration | kill the pike | old millpond off the quarry track, Ashbridge countryside | 66/47 | 12.0 s |
| 21 | #assign INT 3 WIL 2 | System (Befehl) | open_run_duration | spend stat points | old millpond off the quarry track, Ashbridge countryside | 66/47 | 3.4 s |
| 22 | *i wipe my sleeve on my leg and look at the older boy* lead me to the washerwoman then, she wanted to see it | Erzähler | open_run_duration | follow the boys to the washerwoman with the dead pike | washerwoman's cottage by the duckhouse path | 66/49 | 12.7 s |
| 23 | *i look at Brida* the fast one is dead. show me the deep hole and ill take the big one too | Erzähler | open_run_duration | offer to hunt the big pike | washerwoman's cottage by the duckhouse path | 66/49 | 13.3 s |
| 24 | *i sit on the step and hold my arm out* you do the cleaning then, ill tell you if it stings. the big one first, then i drag both here | Erzähler | open_run_duration | let Brida treat the arm, then hunt the big pike | washerwoman's cottage by the duckhouse path | 66/49 | 13.4 s |
| 25 | *i stand well back by Brida and send a lightning bolt into the black water where the drake went under* come up then | Erzähler | open_run_duration | zap the deep hole to draw out the big pike | washerwoman's cottage by the duckhouse path | 66/39 | 11.9 s |
| 26 | *i keep back by Brida and watch the rings, bolt ready* it comes up for the ducks, so we wait it out | Erzähler | open_run_duration | wait for the big pike to surface | washerwoman's cottage by the duckhouse path | 66/39 | 11.1 s |
| 27 | *i keep my eyes on the swell and wait till its back clears the edge, then throw a bolt into it* now | Erzähler | open_run_duration | zap the pike as it comes to the edge | washerwoman's cottage by the duckhouse path | 51/29 | 10.6 s |
| 28 | get off my leg *i snap and put the bolt into its head* | Erzähler | open_run_duration | finish the pike with arcane bolt | washerwoman's cottage by the duckhouse path | 51/19 | 14.5 s |
| 29 | thanks brida *i stand and test my leg, then head back toward the guild* | Erzähler | open_run_duration | return to guild, turn in pike contract | Adventurers' Guild hall, Ashbridge | 51/25 | 11.6 s |
| 30 | *i hand over the slip* fresh from the field, two pikes *i say and nod toward the binding* | Erzähler | open_run_duration | turn in the pike contract | Adventurers' Guild hall, Ashbridge | 51/25 | 13.4 s |
| 31 | #assign int 5 vit 5 | System (Befehl) | open_run_duration | spend free stat points | Adventurers' Guild hall, Ashbridge | 51/25 | 3.3 s |
| 32 | *i pocket the coin and glance at Mara* any of those on the board worth the walk, or all of them leg-biters? | Erzähler | open_run_duration | ask Mara about the board jobs | Adventurers' Guild hall, Ashbridge | 51/25 | 9.8 s |
| 33 | the hut first i think *i say and take the slip* cheap, close, and i can drink a mana potion on the way | Erzähler | open_run_duration | take the watch hut quest | Adventurers' Guild hall, Ashbridge | 51/25 | 13.5 s |
| 34 | *i follow the quarry track toward the watch hut* | Erzähler | open_run_duration | travel to the old quarry | Ashbridge countryside | 51/29 | 11.7 s |
| 35 | *i drink a mana potion and start climbing the scree, slow and careful, staff in hand* | Erzähler | open_run_duration | climb to the watch hut | Ashbridge countryside | 51/29 | 15.2 s |
| 36 | *i approach the hut and squint at the scratched door, keeping a few paces off* well thats a friendly welcome | Erzähler | open_run_duration | look at the scratching on the door | Ashbridge countryside | 51/29 | 11.8 s |
| 37 | *i glance at the clicking sound from the bowl, then step inside the hut, avoiding the sour corner* so what still comes at dusk then | Erzähler | open_run_duration | investigate the hut interior | old quarry watch hut | 51/32 | 16.8 s |
| 38 | *i back down the scree toward town* | Erzähler | open_run_duration | descend and return to the guild to turn in | Ashbridge | 51/40 | 13.1 s |
| 39 | hut found, and something still visits it at dusk *i say, then go to the counter to turn in the quest* | Erzähler | open_run_duration | turn in the watch hut quest | Adventurers' Guild hall, Ashbridge | 51/42 | 11.0 s |
| 40 | ill hear one *i say, leaning on the counter* | Erzähler | open_run_duration | listen to maras story | Adventurers' Guild hall, Ashbridge | 51/42 | 15.5 s |
| 41 | good story at least *i say and push off from the counter* night mara *i head out to find an inn nearby* | Erzähler | open_run_duration | leave guild and find an inn | Adventurers' Guild hall, Ashbridge | 51/42 | 11.5 s |
| 42 | just the room *i say and pay the 8 gold* | Erzähler | open_run_duration | take a room at the inn | Adventurers' Guild hall, Ashbridge | 51/42 | 9.0 s |
| 43 | *i take the key and head up to the room* | Erzähler | open_run_duration | go to the room and sleep | room upstairs at the Broken Spear | 51/44 | 9.5 s |
| 44 | #rest 600 | System (Befehl) | open_run_duration | sleep until morning | room upstairs at the Broken Spear | 135/168 | 3.6 s |
| 45 | *i bolt the door, sleep till the wick dies, and wake early. i head back down to the common room* | Erzähler | open_run_duration | go down in the morning | room upstairs at the Broken Spear | 135/168 | 11.1 s |
| 46 | *i wait by the banked fire until the fifth bell rings* | Erzähler | open_run_duration | wait for morning | room upstairs at the Broken Spear | 135/168 | 16.6 s |
| 47 | one bowl *i say and pay the penny* | Erzähler | open_run_duration | order breakfast | room upstairs at the Broken Spear | 135/168 | 7.7 s |
| 48 | porridge alone then *i say and pay the gold* | Erzähler | open_run_duration | buy breakfast | room upstairs at the Broken Spear | 135/168 | 8.5 s |
| 49 | one bowl of porridge for one gold *i say and pay the gold* | Erzähler | open_run_duration | buy the porridge | room upstairs at the Broken Spear | 135/168 | 8.3 s |
| 50 | *i eat the porridge by the fire, then head for the guild hall* | Erzähler | open_run_duration | eat breakfast then go to the guild | Adventurers' Guild hall, Ashbridge | 135/168 | 17.1 s |
| 51 | the boar job looks right for me *i say to the clerk* | Erzähler | open_run_duration | take the boar job | Adventurers' Guild hall, Ashbridge | 135/168 | 10.7 s |
| 52 | *i take the slip and thank him* the fenced coppice sounds like a good start | Erzähler | open_run_duration | take the boar slip and head out | Adventurers' Guild hall, Ashbridge | 135/168 | 11.5 s |
| 53 | *i head out east along the millpond road toward the fenced coppice* | Erzähler | open_run_duration | travel to the coppice | fenced coppice fields in the Ashbridge countryside | 135/168 | 11.6 s |
| 54 | *i slip under the fence through the hollow and move in quietly, listening for the boar* | Erzähler | open_run_duration | enter the coppice and find the boar | fenced coppice fields in the Ashbridge countryside | 135/168 | 12.2 s |
| 55 | *i keep along the rooting line toward the thicker growth, one hand ready for a spell* | Erzähler | open_run_duration | find the boar | fenced coppice fields in the Ashbridge countryside | 135/168 | 9.7 s |
| 56 | big fella isnt it | Erzähler | open_run_duration | hit the boar with arcane wave | fenced coppice fields in the Ashbridge countryside | 112/168 | 10.9 s |
| 57 |  | Erzähler | open_run_duration | hit the boar with arcane bolt | fenced coppice fields in the Ashbridge countryside | 92/159 | 11.4 s |
| 58 | *i keep the staff up between us and let another bolt fly* | Erzähler | open_run_duration | finish the boar with arcane bolt | fenced coppice fields in the Ashbridge countryside | 92/150 | 11.7 s |
| 59 | #assign INT 3 WIL 2 | System (Befehl) | open_run_duration | spend level up points | fenced coppice fields in the Ashbridge countryside | 92/150 | 3.4 s |
| 60 | *i get up carefully and check my wounds before heading back through the fields* one more boar and the contracts done | Erzähler | open_run_duration | head back and finish the cull | back through the fields | 92/152 | 12.8 s |
| 61 | *i head down the road toward Ashbridge and the guild hall* just one more to go | Erzähler | open_run_duration | head back to town, then look for the last boar or turn in | Adventurers' Guild hall, Ashbridge | 92/162 | 11.5 s |
| 62 | aye *i say and lean on the staff* one boar still standing, ill get back to it once my leg stops complaining | Erzähler | open_run_duration | confirm the cull is not done yet | Adventurers' Guild hall, Ashbridge | 92/162 | 12.2 s |
| 63 | *i take the bench by the hearth and rest a few hours before i head back out* | Engine (Menü/Rückfrage) | open_run_duration | rest and heal before the last boar | Adventurers' Guild hall, Ashbridge | 92/162 | 5.6 s |
| 64 | *i stretch out on the bench by the hearth* till midday then, four hours or so | Erzähler | open_run_duration | rest until the leg is better | Adventurers' Guild hall, Ashbridge | 139/200 | 10.5 s |
| 65 | *i stand and roll my bad leg once* aye im off, need some bread for the road first | Erzähler | open_run_duration | buy food then head to the fields | kitchen shop next to the Guild hall | 139/200 | 13.1 s |
| 66 | just the bread with cheese then *i say and pay the three gold* | – | open_run_duration | buy road food | kitchen shop next to the Guild hall | 139/200 | 21.9 s **no reply after the message** |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 1 (notiert vor Zug 2): no skill selection controls are listed, only an action draft, so i type the two skills again
- zu Zug 5 (notiert vor Zug 6): a tab-quests control exists, but the notice board is described in the scene
- zu Zug 10 (notiert vor Zug 11): one arcane bolt killed it outright, 32 damage overkill
- zu Zug 11 (notiert vor Zug 12): leveled to 2 at some point, 5 free points
- zu Zug 16 (notiert vor Zug 17): contract counter shows 0/2 but needs 2 kills total, small pike may count
- zu Zug 17 (notiert vor Zug 18): contract counter says 0/2 though two kills may be needed, keeping an eye on it
- zu Zug 22 (notiert vor Zug 23): quest counter now 1/2 after the pike kill
- zu Zug 23 (notiert vor Zug 24): quest counts 2 kills total, fast pike already counts 1/2, so the big one finishes it
- zu Zug 25 (notiert vor Zug 26): the big pike surfaced once then slid back under, still circling ten feet down
- zu Zug 32 (notiert vor Zug 33): boar contract wording suggests the reward is per total kills, group sizes can exceed one
- zu Zug 34 (notiert vor Zug 35): status bar says Stufe 5 but hud shows no level-up points; mana regen granted by travel already
- zu Zug 36 (notiert vor Zug 37): dusk is coming; warning says no fire, so barricade maybe worth doing
- zu Zug 37 (notiert vor Zug 38): no turn-in control here
- zu Zug 38 (notiert vor Zug 39): no direct turn-in control listed; quest is marked ready for turn-in
- zu Zug 45 (notiert vor Zug 46): its 03:34 night, nothing open yet
- zu Zug 46 (notiert vor Zug 47): engine tried to open a price prompt but the cook already named it, a penny a bowl
- zu Zug 47 (notiert vor Zug 48): the engine booked the porridge at 1 gold but earlier flagged 1 gold as unresolved; now the cook named it herself
- zu Zug 48 (notiert vor Zug 49): the cook has now named a binding price herself: porridge alone for one gold
- zu Zug 55 (notiert vor Zug 56): last turn failed because the target band was not selected before sending
- zu Zug 59 (notiert vor Zug 60): XP bar in status says 600 but level up text said 90/600, minor mismatch
- zu Zug 60 (notiert vor Zug 61): status bar HP shows 140 max while earlier engine said 135, and the cull counter reads 1/2 though i killed two boars

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t10 | 10 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t18 | 19 | 1 | – | nein | 1 | gewonnen, 180 XP |
| enc.t25 | 27 | 1 | – | nein | 1 | gewonnen, 220 XP |
| enc.t53 | 56 | 1 | – | nein | 1 | gewonnen, 450 XP |

## Quests

- **Feral Dog on the Riverside Verge** — active (Zug 7) → completed (Zug 11), READY
  - Aufgabe: Kill 1 a feral dog that has been lunging at cart horses and children on the public roadside verge outside Ashbridge at public roadside verge outside Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 a feral dog that has been lunging at cart horses and children on the public roadside verge outside Ashbridge killed at public roadside verge outside Ashbridge.
- **The Old Bore Boar** — expired (Zug 50)
  - Aufgabe: Kill 1 a great tusked boar that has broken the coppice fence twice this week and gored a hired hand at fenced coppice fields in the Ashbridge countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 a great tusked boar that has broken the coppice fence twice this week and gored a hired hand killed at fenced coppice fields in the Ashbridge countryside.
- **Cull the Millpond Pike** — active (Zug 14) → completed (Zug 30)
  - Aufgabe: Kill 2 giant pike grown fat on the millpond's ducks and now snapping at laundry-hands' oars at old millpond off the quarry track, Ashbridge countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 giant pike grown fat on the millpond's ducks and now snapping at laundry-hands' oars killed at old millpond off the quarry track, Ashbridge countryside.
- **Clear the Upper Galleries of Mossback Warrens** — expired (Zug 50), Dungeon loc.mossback_warrens Ebene 1
  - Aufgabe: Clear level 1 of Mossback Warrens. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Mossback Warrens is clear.
- **Has Anyone Been to the Old Quarry Watch Hut?** — active (Zug 33) → completed (Zug 39), READY
  - Aufgabe: Nobody has dared the old watch hut above the disused quarry since the stone-fall last spring. Walk the quarry track east of Ashbridge, reach the watch hut and see with your own eyes that the commons' concerns are answered by its state — wha
  - Endzustand: The old quarry watch hut has been visited by a Guild adventurer and the commons know the way is walked again.
- **Cull the Coppice Boar** — active (Zug 51)
  - Aufgabe: Kill 2 boar at fenced coppice fields in the Ashbridge countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 boar killed at fenced coppice fields in the Ashbridge countryside.

## Auffälligkeiten

- Zug 66 (Runner/UI): no reply after the message
- Zug 11, Nachricht 21 (planner_repaired): the planner's first answer needed a repair
- Zug 49, Nachricht 97 (planner_repaired): the planner's first answer needed a repair
- Zug 66, Nachricht 131 (planner_failed): the planner failed: Remote completion is unknown. No automatic retry was sent.
- Hinweis (error): NOT EXECUTED — planner failed (the planner received no answer): the engine could not safely understand this input. No action, time or combat round was booked. Decide again or regenerate this input.
- Spieler: 17× keine gültige JSON-Entscheidung (Züge 4, 10, 19, 22, 25, 29, 34, 35, 40, 41, 43, 44, 45, 51, 53, 55)
- Spieler: 2× Nachricht zu lang (Erzählung statt Spielerzug), einmal nachgefragt (Züge 23, 38)
- Server: Chat completion request error:  Too Many Requests {"error":{"message":"Provider returned error","code":429,"metadata":{"raw":"z-ai/glm-5.3-flash is temporarily rate-limited upstream. Please retry shortly, or add your own provider key to use your own limits: https://openrouter.ai/workspaces/default/b…
- Einrichtung: reload restored test chat "Avereth Live 20261211-064752Z-nu_free_m_v3" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: ambient 7, regard_evidence 8, attack_commitment 1, world_rule 4, quest_count 2, anchor_first_contact 1, engine_owned_fact 4, recover 1, guild_payout 1, time_authority 2, pc_inventory 1, quest_goal 2, thread_change 1, collective_person 1, offer 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 16/75 Erstantworten ungültig (21.3 %); 19 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 59 | 2 | 1.1 s | 1.9 s | 14939 | 12800 | 99 | 33 | stop 58 | 0 |
| board | 2 | 0 | 5.8 s | 6.5 s | 3423 | 2944 | 1274 | 322 | stop 2 | 0 |
| narrator | 57 | 0 | 3.5 s | 5.0 s | 13159 | 9216 | 430 | 44 | stop 57 | 0 |
| extract | 57 | 0 | 2.2 s | 4.2 s | 11614 | 8960 | 337 | 150 | stop 57 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 16:58 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 19.0 s) | 0:42 min |
| 66 Züge, Spiel (Senden bis HUD nach der Extraktion) | 11:55 min — Median 11.4 s, p90 14.9 s, max 21.9 s |
| 66 Züge, Spieler-Entscheidung | 1:15 min — Median 1.0 s, 17 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:18 min / 0:12 min / 3:42 min / 2:29 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 12.0 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 7:58 min, 80 Züge ≈ 15:57 min (ohne Einrichtung) |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (387 Dateien, Größe und Zeit): unverändert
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
