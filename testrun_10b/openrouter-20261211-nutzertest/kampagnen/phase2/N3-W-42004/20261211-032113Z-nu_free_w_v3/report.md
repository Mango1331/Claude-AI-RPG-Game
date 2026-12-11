# Avereth Live-Test 20261211-032113Z-nu_free_w_v3

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nu_free_w_v3 („Nutzertest freie Kampagne Warrior (Nutzerprofil)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Warrior: blunt and practical, likes clear jobs and a fair fight, friendly to people who are friendly to him.
- **Züge:** 82 · **Dauer:** 19:42 min · **LLM-Aufrufe der Engine/des Erzählers:** 204
- **Beobachtete Abdeckung:** 7 unterschiedliche gebuchte Reiseziele · 7 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 2 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 4
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | a8fe547cce49 (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8161, Start 14.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/N3-W-42004/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/N3-W-42004/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261211-032113Z-nu_free_w_v3“, Seed 42004 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 82 | 164 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | *i pick warrior as my base class* | Engine (Menü/Rückfrage) | creation_complete | choose warrior class | public roadside verge outside Glassmere | 80/60 | 3.3 s |
| 2 | *i choose heavy slash and guard* | Engine (Menü/Rückfrage) | creation_complete | pick two starter skills | public roadside verge outside Glassmere | 85/60 | 3.3 s |
| 3 | *i make my way to the adventurers guild hall in Glassmere* | Erzähler | open_run_duration | head to the guild | Adventurers' Guild hall, Glassmere | 85/60 | 13.6 s |
| 4 | *i walk up to the counter and say* hello im alaric and im here to register | Erzähler | open_run_duration | register at the guild | Adventurers' Guild hall, Glassmere | 85/60 | 7.9 s |
| 5 | thats fine *i say and pay the 20 gold to register* | Erzähler | open_run_duration | pay registration fee | Adventurers' Guild hall, Glassmere | 85/60 | 10.5 s |
| 6 | thanks *i take the plate and walk over to the notice board* | Erzähler | open_run_duration | read the quest board | Adventurers' Guild hall, Glassmere | 85/60 | 7.2 s |
| 7 | plenty *i say and take the boar job, easy coin for a greenhorn* | Erzähler | open_run_duration | accept the boar cull job | Adventurers' Guild hall, Glassmere | 85/60 | 9.3 s |
| 8 | *ich mache mich auf den Weg nach Süden zur Halloway Orchard* | Erzähler | open_run_duration | go to the orchard | Halloway Orchard and its hedgerows, south road from Glassmere | 85/60 | 9.0 s |
| 9 | aye, torn up pretty bad *i say and nod at the churned verge. i ask him* where would you say the worst of the rooting is? | Erzähler | open_run_duration | talk to Halloway about where the boars are | Halloway Orchard and its hedgerows, south road from Glassmere | 85/60 | 9.0 s |
| 10 | good advice, ill mind the trees *i say and climb over the wall at the gap, then follow the woodlot path north* | Erzähler | open_run_duration | head into the woodlot after the boars | Halloway Orchard and its hedgerows, south road from Glassmere | 85/60 | 8.9 s |
| 11 | *i follow the sour smell deeper into the woodlot, watching the trees ahead* | Erzähler | open_run_duration | track the boars | Halloway Orchard and its hedgerows, south road from Glassmere | 85/60 | 10.4 s |
| 12 | *i eye the strange frame warily, then take it* | Erzähler | open_run_duration | take the odd sapling frame and look it over | Halloway Orchard and its hedgerows, south road from Glassmere | 85/60 | 15.1 s |
| 13 | *i set the frame back where it stood, notches lined up* yours, no harm done. im here culling boars for halloway *i say, keeping my hands whe… | Erzähler | open_run_duration | return the frame and explain | Halloway Orchard and its hedgerows, south road from Glassmere | 85/60 | 11.8 s |
| 14 | dusk at the wall it is. any of your sets i should mind or steer clear of while i wait? *i ask and settle in to wait for evening* | Erzähler | open_run_duration | wait for dusk with the trapper | Halloway Orchard and its hedgerows, south road from Glassmere | 85/60 | 12.5 s |
| 15 | *i watch them settle at the wallow, then draw my sword and move quiet along the wall gap, waiting for the big one to present a clear side* | Erzähler |  | start the boar fight at dusk | Halloway Orchard and its hedgerows, south road from Glassmere | 85/60 | 10.4 s |
| 16 | *i step down off the wall gap toward the nearest yearling, keeping off the dry litter* | Engine (Menü/Rückfrage) |  | close in and strike boar F | Halloway Orchard and its hedgerows, south road from Glassmere | 85/60 | 6.1 s |
| 17 | *i close in on the nearest yearling and swing heavy at its flank* | Engine (Menü/Rückfrage) | open_run_duration | close and heavy slash boar F | Halloway Orchard and its hedgerows, south road from Glassmere | 85/60 | 6.1 s |
| 18 | *i close in on the nearest yearling and swing heavy at its flank* | Engine (Menü/Rückfrage) | open_run_duration | attack boar F | Halloway Orchard and its hedgerows, south road from Glassmere | 85/60 | 4.1 s |
| 19 | *i close in on the nearest yearling and swing heavy at its flank* | Erzähler | open_run_duration | close in and heavy slash boar F | Halloway Orchard and its hedgerows, south road from Glassmere | 76/60 | 9.8 s |
| 20 |  | Erzähler |  | finish the wounded boar with heavy slash | Halloway Orchard and its hedgerows, south road from Glassmere | 76/60 | 8.3 s |
| 21 | #assign STR 3 VIT 2 | System (Befehl) | open_run_duration | spend stat points | Halloway Orchard and its hedgerows, south road from Glassmere | 76/60 | 3.3 s |
| 22 | *i wipe the blade on the grass and go after the two yearlings before the light dies* | Erzähler | open_run_duration | hunt the yearlings while dusk holds | Halloway Orchard and its hedgerows, south road from Glassmere | 76/60 | 8.5 s |
| 23 | *i take the west trail, away from the orchard rows* | Erzähler | open_run_duration | chase the yearling west into the woodlot | Halloway Orchard and its hedgerows, south road from Glassmere | 76/60 | 8.3 s |
| 24 | *i strike first — heavy slash at its chest the moment it shifts its weight* | Engine (Menü/Rückfrage) | open_run_duration | attack the grown boar first | Halloway Orchard and its hedgerows, south road from Glassmere | 76/60 | 3.8 s |
| 25 | *i strike first — heavy slash at the grown boars chest the moment it shifts* | Engine (Menü/Rückfrage) | open_run_duration | attack the boar | Halloway Orchard and its hedgerows, south road from Glassmere | 76/60 | 3.8 s |
| 26 | *i hold still, blade low, watching it* | Erzähler | open_run_duration | see the valid target name | Halloway Orchard and its hedgerows, south road from Glassmere | 76/60 | 9.3 s |
| 27 | *i set myself and swing up into the charge — heavy slash at the boar as it closes* | Engine (Menü/Rückfrage) | open_run_duration | kill the charging boar | Halloway Orchard and its hedgerows, south road from Glassmere | 76/60 | 3.8 s |
| 28 | *i swing up into the charge at the live boar — heavy slash, not the dead one* | Engine (Menü/Rückfrage) | open_run_duration | check valid target name | Halloway Orchard and its hedgerows, south road from Glassmere | 76/60 | 4.1 s |
| 29 | *i swing heavy slash at Wild Boar F — the one charging me, not the dead one* | Engine (Menü/Rückfrage) | open_run_duration | kill the charging boar | Halloway Orchard and its hedgerows, south road from Glassmere | 76/60 | 3.5 s |
| 30 | *i lower my blade and look over at Halloway* that one down makes two. i still need a third before dark | Erzähler | open_run_duration | give up on the mismatched boar, ask Halloway about a third | Halloway Orchard and its hedgerows, south road from Glassmere | 76/60 | 7.9 s |
| 31 | *i hold my ground and wait for the boar — starting the fight properly* | Erzähler | open_run_duration | start combat so the live boar becomes a valid target | Halloway Orchard and its hedgerows, south road from Glassmere | 76/60 | 10.6 s |
| 32 |  | Erzähler | open_run_duration | close in and heavy slash the live boar | Halloway Orchard and its hedgerows, south road from Glassmere | 65/60 | 8.4 s |
| 33 |  | Erzähler | open_run_duration | finish the boar with heavy slash | Halloway Orchard and its hedgerows, south road from Glassmere | 65/60 | 8.4 s |
| 34 | #assign str 3 vit 2 | System (Befehl) | open_run_duration | spend level points into strength and vitality | Halloway Orchard and its hedgerows, south road from Glassmere | 65/60 | 3.3 s |
| 35 | *i walk over to Halloway* thats three boars down *i say and check the quest tally* | Erzähler | open_run_duration | check if the third boar counts for the contract | Halloway Orchard and its hedgerows, south road from Glassmere | 65/60 | 11.6 s |
| 36 | *i nod and glance at the boot* thanks, id take that bucket and bench *i say, then add* the slip only counts two, so ill need one more boar y… | Erzähler | open_run_duration | take up the offer, plan the last kill | Halloway Orchard and its hedgerows, south road from Glassmere | 65/60 | 12.5 s |
| 37 | *i take the linen and bind the wound tight, then check where i can rest till morning* | Erzähler | open_run_duration | bind wound and rest | Halloway Orchard and its hedgerows, south road from Glassmere | 65/60 | 12.9 s |
| 38 | *i look up at the loft* whats that cost me, loft and supper both? *i ask, working out the coin in my head* | Erzähler | open_run_duration | ask the total price for loft and supper | Halloway Orchard and its hedgerows, south road from Glassmere | 65/60 | 9.2 s |
| 39 | ill help with the butchering then, loft and supper square that way *i say and get up slow, testing the leg* | Erzähler |  | pay with labor, not coin | Halloway Orchard and its hedgerows, south road from Glassmere | 65/60 | 11.8 s |
| 40 | *i climb up to the loft and settle into the straw, planning to sleep till morning* | Erzähler | open_run_duration | rest for the night | the loft | 115/60 | 10.2 s |
| 41 | *i climb down and call for some breakfast, then head out to the slope to find one more boar* | Erzähler | open_run_duration | hunt the last boar | the loft | 115/60 | 11.5 s |
| 42 | *i head back down to the loft and find Halloway* no fresh sign on the slope this morning. any idea where the other pigs are bedding? | Erzähler |  | ask Halloway where the boars root | the loft | 115/60 | 9.6 s |
| 43 | *i take the bread with a nod* then ill try the bog past the culvert. *i set off around by the fence gap, quiet and slow* | Erzähler | open_run_duration | head to the boggy bit by the stream | the boggy stream-bed south and west of the far fence | 115/60 | 10.9 s |
| 44 | *i keep to the tussocks and edge closer, quiet, sword loose in the scabbard* | Erzähler | open_run_duration | stalk the boars | the boggy stream-bed south and west of the far fence | 115/60 | 12.5 s |
| 45 | *i wade in fast through the mud, closing on the big one before the sleep is out of their eyes* | Erzähler | open_run_duration | close to engaged range with the big boar | the boggy stream-bed south and west of the far fence | 110/60 | 8.2 s |
| 46 | *i finish it, heavy slash on the big one* | Erzähler | open_run_duration | finish the big boar | the boggy stream-bed south and west of the far fence | 110/60 | 9.8 s |
| 47 | *i wash the leg wound in the cold stream and bind it tight, then start the walk back toward the guild* | Erzähler | open_run_duration | dress the wound and head back | Adventurers' Guild hall, Glassmere | 110/60 | 9.2 s |
| 48 | *i set the hide and tusk on the counter and say* thats your third boar, the contract should be done | Erzähler | open_run_duration | turn in the boar contract | Adventurers' Guild hall, Glassmere | 110/60 | 18.8 s |
| 49 | #assign str 3 vit 2 | System (Befehl) | open_run_duration | spend stat points | Adventurers' Guild hall, Glassmere | 110/60 | 3.3 s |
| 50 | *i look over the five notices on the board* | Erzähler |  | read the board and pick a job | Adventurers' Guild hall, Glassmere | 110/60 | 9.2 s |
| 51 | *i take the ferryman notice off the board and walk to the clerk* ill take this one | Erzähler | open_run_duration | take the bell quest | Adventurers' Guild hall, Glassmere | 110/60 | 9.4 s |
| 52 | *i turn to the old ferryman* so your the bell man, where in the reeds should i look | Erzähler |  | ask ferrow about the ford | Adventurers' Guild hall, Glassmere | 110/60 | 11.0 s |
| 53 | *i shrug* sure, come along old man, ill walk slow | Erzähler | open_run_duration | accept ferrow coming along | the old ferry ford | 110/60 | 12.6 s |
| 54 | *i change my leg binding at the bank first, then wade in from the spit side and start searching toward the willow* | Erzähler |  | change binding and search for the bell | the old ferry ford | 110/60 | 11.3 s |
| 55 | *i wade back out and go have a closer look at that eel-fisher platform and the carved mark* | Erzähler |  | check the eel-fisher platform | the old ferry ford | 110/60 | 15.1 s |
| 56 | *i shake my head* never seen it. might be a guild trade mark though, ill ask around at the hall | Erzähler | open_run_duration | tell ferrow i dont know the mark | the old ferry ford | 110/60 | 10.5 s |
| 57 | *i head back to the guild hall and find the clerk* the bell is gone, someone fished it out. ever seen a circle-and-bar mark cut on a pole? | Erzähler | open_run_duration | ask the clerk about the mark | Adventurers' Guild hall, Glassmere | 110/60 | 11.7 s |
| 58 | nah im not off after them. that job was for the bell, not a manhunt | Erzähler | open_run_duration | decline chasing the thieves, wrap up the bell contract talk | Adventurers' Guild hall, Glassmere | 110/60 | 9.5 s |
| 59 | keep it open, might turn up *i say, then look at the board* and ill take the boar job | Erzähler | open_run_duration | keep bell contract open, check the board | Adventurers' Guild hall, Glassmere | 110/60 | 9.8 s |
| 60 | thats all, thanks *i say and head off to Halloway Orchard* | Erzähler | open_run_duration | head to the orchard | Halloway Orchard and its hedgerows, south road from Glassmere | 110/60 | 12.9 s |
| 61 | *i nod up at Halloway and make for the lower field, following the turned ground toward the water meadow* | Erzähler |  | hunt the boars | the lower field toward the water meadow | 110/60 | 14.7 s |
| 62 | *i slow down and approach the willows quietly, keeping an eye on the shadowed ground under them* | Erzähler |  | sneak up on the boars bedding spot | the lower field toward the water meadow | 110/60 | 9.6 s |
| 63 | *i follow the heavier line of tracks upstream toward the fallen willow, moving slowly* | Erzähler | open_run_duration | track the boars upstream | the fallen willow half bridging the water, upstream | 110/60 | 9.4 s |
| 64 | *i ease up behind the root-plate and peer over it into the reed-bed, listening* | Erzähler | open_run_duration | look into the backwater from above | the fallen willow half bridging the water, upstream | 110/60 | 9.1 s |
| 65 | *i ease my axe loose, slow and quiet, and wait watching the reed-bed for a clear shot at the boar* | Erzähler | open_run_duration | wait for a shot at the boar | the fallen willow half bridging the water, upstream | 110/60 | 10.8 s |
| 66 |  | Erzähler | open_run_duration | close in and hit the boar | the fallen willow half bridging the water, upstream | 103/60 | 11.5 s |
| 67 | finish it *i growl and swing again* | Erzähler | open_run_duration | heavy slash on the boar | the fallen willow half bridging the water, upstream | 103/60 | 11.0 s |
| 68 | *i follow the heavier tracks upstream, keeping the axe loose in my hand* | Erzähler | open_run_duration | track the second boar | the fallen willow half bridging the water, upstream | 103/60 | 12.0 s |
| 69 | *i move in on the open pasture, low and quiet* | Erzähler |  | sneak up and start the fight | the fallen willow half bridging the water, upstream | 103/60 | 9.8 s |
| 70 | one more step then i take it *i rush in and swing a heavy slash* | Erzähler | open_run_duration | close in and attack | the fallen willow half bridging the water, upstream | 92/60 | 10.3 s |
| 71 | finish it *i swing again, aiming past its guard* | Engine (Menü/Rückfrage) | open_run_duration | heavy slash to finish the boar | the fallen willow half bridging the water, upstream | 92/60 | 4.5 s |
| 72 | heavy slash *i swing hard, aiming past its guard* | Erzähler | open_run_duration | finish the boar with heavy slash | the fallen willow half bridging the water, upstream | 92/60 | 11.4 s |
| 73 | #assign STR 3 VIT 2 *i catch my breath, then follow the heavy tracks upstream, axe ready* | System (Befehl) | open_run_duration | spend stat points and hunt the remaining boars | the fallen willow half bridging the water, upstream | 92/60 | 3.8 s |
| 74 | #assign STR 3 VIT 2 | System (Befehl) | open_run_duration | spend stat points | the fallen willow half bridging the water, upstream | 92/60 | 3.8 s |
| 75 | *i crouch by the empty nest and check it for anything useful, then watch the reeds where the plashing is* | Erzähler | open_run_duration | search nest and scout reeds | the fallen willow half bridging the water, upstream | 92/60 | 17.3 s |
| 76 | *i creep closer along the bank, then rush in with a heavy slash at the young boar* | Erzähler | open_run_duration | ambush the third boar | the fallen willow half bridging the water, upstream | 92/60 | 11.9 s |
| 77 | *i take the last stride in and swing a heavy slash at its neck* | Erzähler | open_run_duration | kill the third boar | the fallen willow half bridging the water, upstream | 92/60 | 10.7 s |
| 78 | *i follow the boot prints toward the head of the bay, axe up, watching the reeds* | Erzähler | open_run_duration | track the mysterious boot prints | the fallen willow half bridging the water, upstream | 92/60 | 15.2 s |
| 79 | *i take the bell and sling it over my shoulder, then follow the heavier tracks upstream, hunting the last boar* | Erzähler | open_run_duration | take the bell and track the fourth boar | the fallen willow half bridging the water, upstream | 92/60 | 12.1 s |
| 80 | *i climb up past the slump and settle downwind of the fresh wallow, axe across my knees, and wait for the pig to come back* | Erzähler | open_run_duration | stake out the wallow for the last boar | the fallen willow half bridging the water, upstream | 92/60 | 12.6 s |
| 81 | *i charge down the slope while its head is still buried in the mud and swing a heavy slash at its exposed flank* | Erzähler | open_run_duration | ambush the last boar | the fallen willow half bridging the water, upstream | 92/60 | 9.7 s |
| 82 | *i shoulder my axe, climb down past the slump, and grab the punt to punt back down toward the orchard and the south road* | Erzähler | open_run_duration | take the punt and head back to town | the lower field toward the water meadow | 92/60 | 12.5 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 1 (notiert vor Zug 2): my earlier skill pick may not have registered, tabs still closed
- zu Zug 9 (notiert vor Zug 10): HUD labels are partly in German
- zu Zug 15 (notiert vor Zug 16): big boar H is full cover from the gap; trapper said contract wants 3 total
- zu Zug 16 (notiert vor Zug 17): the system refuses hud and text mismatches; this time the wording matches the selection
- zu Zug 17 (notiert vor Zug 18): the send key is action-send, not action:combat-send, so nothing went out last turn
- zu Zug 18 (notiert vor Zug 19): still no send key listed in the hud, only draft selections; maybe picking the move adds the send control
- zu Zug 19 (notiert vor Zug 20): the combat panel now offers the send key directly, so i press it with the hud selection locked to hud_roleplay
- zu Zug 23 (notiert vor Zug 24): no action-send key is listed again; typing the attack as the message like before
- zu Zug 24 (notiert vor Zug 25): system said the grown boar is not a valid target; maybe needs a target selection from tab-present
- zu Zug 25 (notiert vor Zug 26): attack needs a target from tab-present; checking who is listed
- zu Zug 26 (notiert vor Zug 27): tab-present only shows Halloway and a dead boar, no live target to select
- zu Zug 27 (notiert vor Zug 28): system keeps rejecting the boar as target, checking who is listed as present
- zu Zug 28 (notiert vor Zug 29): Active scene mismatch: the narrator runs a live charging boar but the system counts only Halloway and a dead boar as present.
- zu Zug 29 (notiert vor Zug 30): system active scene refuses the live boar the narrator describes three turns in a row, so i drop that fight and go by the NPC instead
- zu Zug 30 (notiert vor Zug 31): narrator runs a live boar but active scene only counts Halloway and a dead one, same mismatch 3 turns; trying combat-start to fix it
- zu Zug 31 (notiert vor Zug 32): combat-start fixed the mismatch, Wild Boar H is now a valid target
- zu Zug 34 (notiert vor Zug 35): quests still show 2/3 defeated even though Wild Boar H died in a proper fight
- zu Zug 37 (notiert vor Zug 38): the engine again refused to bind a purchase because no total was named
- zu Zug 39 (notiert vor Zug 40): quest tally still reads 2/3 even though the third boar was killed and dressed
- zu Zug 40 (notiert vor Zug 41): the purchase charged 4 gold despite my offer to pay with labor
- zu Zug 41 (notiert vor Zug 42): quest tally still 2/3 despite three boars dead; HUD lists it as the loft again while i was on the slope
- zu Zug 44 (notiert vor Zug 45): last attempt failed because i was at medium range; adding the step closer this time
- zu Zug 52 (notiert vor Zug 53): the clerk said the binding should be changed before wading
- zu Zug 69 (notiert vor Zug 70): heavy slash alone got rejected at medium range, so i step closer as a minor action with basic attack
- zu Zug 70 (notiert vor Zug 71): combat panel partly shows german labels, controls work anyway
- zu Zug 75 (notiert vor Zug 76): last answer was dropped for missing JSON, resending the same input

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t16 | 19 | 1 | – | ja | 1 | gewonnen, 185 XP |
| enc.t23 | 32 | 1 | – | ja | 1 | gewonnen, 125 XP |
| enc.t35 | 45 | 1 | – | nein | 1 | gewonnen, 75 XP |
| enc.t55 | 66 | 1 | – | ja | 1 | gewonnen, 160 XP |
| enc.t59 | 70 | 1 | – | ja | 1 | gewonnen, 230 XP |
| enc.t63 | 77 | 1 | – | ja | 1 | gewonnen, 185 XP |
| enc.t67 | 81 | 1 | – | ja | 1 | gewonnen, 60 XP |

## Quests

- **Cull the Boars Rooting Up Halloway Orchard** — active (Zug 7) → completed (Zug 48), READY
  - Aufgabe: Kill 3 wild boar at Halloway Orchard and its hedgerows, south road from Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 wild boar killed at Halloway Orchard and its hedgerows, south road from Glassmere.
- **Cull the Goblin Squatters at the Old Quarry Face** — expired (Zug 48)
  - Aufgabe: Kill 4 goblin at the abandoned redstone quarry face off the east cart road. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 goblin killed at the abandoned redstone quarry face off the east cart road.
- **Clear Glimmerdeep Grotto, Level 1** — expired (Zug 48), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Cull one wolf at Milliard's sheep pasture, a half-day west of Glassmere** — expired (Zug 48)
  - Aufgabe: Kill 1 wolf at Milliard's sheep pasture, a half-day west of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 wolf killed at Milliard's sheep pasture, a half-day west of Glassmere.
- **Recover the Silver River-Brooch at the Old Ferry Ford** — expired (Zug 48)
  - Aufgabe: Petra Sennet dropped her late mother's silver river-brooch while crossing the old ferry ford on the north stream and could not find it in the reeds. Bring the brooch back to the Guild hall.
  - Endzustand: The silver river-brooch is found at the old ferry ford and returned to the Guild hall for Petra Sennet.
- **Cull 4 Wild Boar in Halloway Orchard** — active (Zug 59), READY
  - Aufgabe: Kill 4 wild boar at Halloway Orchard and its hedgerows, south road from Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 wild boar killed at Halloway Orchard and its hedgerows, south road from Glassmere.
- **The Ferryman's Brass Bell at the Old Ford** — active (Zug 51)
  - Aufgabe: A retired ferryman lost his small brass bell — rung to call the ferry — into the reeds and shallows at the old ferry ford the day the last boat was broken up. He wants it found there and brought back to the Guild hall for him.
  - Endzustand: The ferryman's brass bell is recovered from the old ferry ford and returned to the Guild hall for its owner.

## Auffälligkeiten

- Zug 5, Nachricht 9 (planner_repaired): the planner's first answer needed a repair
- Zug 31, Nachricht 61 (planner_repaired): the planner's first answer needed a repair
- Zug 76, Nachricht 151 (planner_repaired): the planner's first answer needed a repair
- Zug 80, Nachricht 159 (planner_repaired): the planner's first answer needed a repair
- Spieler: 18× keine gültige JSON-Entscheidung (Züge 11, 12, 13, 15, 22, 35, 36, 41, 44, 45, 52, 54, 55, 61, 64, 75, 76, 78)
- Spieler: 1× Nachricht zu lang (Erzählung statt Spielerzug), einmal nachgefragt (Züge 57)
- Einrichtung: reload restored test chat "Avereth Live 20261211-032113Z-nu_free_w_v3" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: ambient 2, time_authority 2, thread_change 6, promise_evidence 1, world_rule 3, group_unclear 1, attack_commitment 2, quest_count 1, schema 2, offer 1, engine_recovery 1, engine_booked 1, anchor_value 1, anchor_first_contact 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 18/105 Erstantworten ungültig (17.1 %); 19 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 69 | 4 | 0.9 s | 1.5 s | 15009 | 12800 | 100 | 32 | stop 69 | 0 |
| board | 3 | 1 | 4.5 s | 5.2 s | 3577 | 1792 | 1398 | 266 | stop 3 | 0 |
| narrator | 66 | 0 | 3.0 s | 4.7 s | 13167 | 9216 | 456 | 72 | stop 66 | 0 |
| extract | 66 | 0 | 1.8 s | 3.7 s | 12119 | 8960 | 324 | 168 | stop 66 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 19:42 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 14.0 s) | 0:35 min |
| 82 Züge, Spiel (Senden bis HUD nach der Extraktion) | 13:02 min — Median 9.8 s, p90 12.9 s, max 18.8 s |
| 82 Züge, Spieler-Entscheidung | 1:22 min — Median 0.9 s, 18 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:14 min / 0:13 min / 4:03 min / 2:29 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 10.5 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 7:02 min, 80 Züge ≈ 14:03 min (ohne Einrichtung) |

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
