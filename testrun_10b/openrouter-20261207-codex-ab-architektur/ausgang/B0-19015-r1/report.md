# Avereth Live-Test 20261207-135158Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** mage (mage.arcane_bolt, mage.arcane_ward) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Mage: a curious newcomer who listens to witnesses, follows promising leads and prepares for danger.
- **Züge:** 80 · **Dauer:** 42:26 min · **LLM-Aufrufe der Engine/des Erzählers:** 237
- **Beobachtete Abdeckung:** 15 unterschiedliche gebuchte Reiseziele · 3 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 10
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | e195a1cf7307 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs |
| SillyTavern | 1.19.1 (/workspace/av287-host/SillyTavern), isolierte Instanz auf Port 8135, Start 14.1 s |
| Browser | chromium 156.0.8078.79 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/B0-19015-r1/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/B0-19015-r1/api/v1/models: 428 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 69 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-135158Z-roadside_livelihood“, Seed 19015 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Mage as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select the Mage base class in the creation menu | public roadside verge outside Glassmere | 80/60 | 2.9 s |
| 2 | I take Arcane Bolt and Arcane Ward. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation with two legal starter skills | public roadside verge outside Glassmere | 80/72 | 2.7 s |
| 3 | I tighten my grip on my staff and walk along the road toward the gates of Glassmere. | Erzähler | creation_complete | Enter Glassmere to find the Guild and work | Glassmere | 80/72 | 16.1 s |
| 4 | I ask the gatekeeper, "Which way to the Adventurers' Guild? I'm looking for work." | Erzähler | creation_complete | Get directions to the Guild | Glassmere | 80/72 | 19.1 s |
| 5 | I enter the Guild hall and approach the counter. "I'd like to register as a new adventurer and see what contracts you have for a novice mage… | Erzähler | open_run_duration | Register at the Guild and find work | Adventurers' Guild hall, Glassmere | 80/72 | 41.6 s |
| 6 | I put two silver on the counter. "Alaric. That's my name — Alaric, novice mage." | Erzähler | open_run_duration | Pay registration fee and join the Guild | Adventurers' Guild hall, Glassmere | 80/72 | 24.3 s |
| 7 | I study the five notices on the Novice board, looking for a hunt or task a novice mage can handle and what each pays. | Erzähler | open_run_duration | Read the Novice board contracts | Adventurers' Guild hall, Glassmere | 80/72 | 17.6 s |
| 8 | "I'll take the medicine satchel job," I tell the clerk. "Please stamp that one for me." | Erzähler | open_run_duration | Accept the satchel recovery contract at the Guild | Adventurers' Guild hall, Glassmere | 80/72 | 20.2 s |
| 9 | I pocket the stamped slip, thank the clerk, and head out through the Shambles gate eastward to search the roadside verge and ditches for the… | Erzähler | open_run_duration | Travel to the verge and begin searching for the medicine satchel | public roadside verge outside Glassmere | 80/72 | 28.6 s |
| 10 | I thank the boy and hurry up the river track after the woman gatherer, watching ahead for her or a dropped satchel. | Erzähler | open_run_duration | Pursue the lead toward the river track | river track by the willow bend | 80/72 | 34.0 s |
| 11 | "It's a medicine satchel that fell off Voss's cart in yesterday's fog — there's a Guild-stamped contract on its recovery. You found it, so i… | Erzähler | open_run_duration | Negotiate with the gatherer for the satchel — offer a share or a finder's fee | river track by the willow bend | 80/72 | 22.1 s |
| 12 | "Then it's five copper and your company to the gate," I say, counting out the coins. "I'll carry the satchel myself — you keep your hands fr… | Erzähler | open_run_duration | Accept her five-copper offer: pay, receive the satchel, walk back together to the gate | river track by the willow bend | 80/72 | 24.2 s |
| 13 | "Agreed — satchel now, five copper in your hand at the gate." I take the satchel from her palm and set off back toward the gate with her. | Erzähler | open_run_duration | Accept her terms: receive satchel, pay at gate | shadowed road stretch before Glassmere's gate | 80/72 | 51.4 s |
| 14 | I keep walking, staying between Maret and the ditch, and as I pass the tall man I say evenly, 'No badges, no toll — the gate's thirty paces … | Erzähler | open_run_duration | Walk past the toll-men with the satchel without stopping | shadowed road stretch before Glassmere's gate | 80/72 | 36.0 s |
| 15 | I raise my voice toward the gate guards: "Thieves on the road, sixty paces from your post!" and keep walking past the tall man toward the ga… | Erzähler | open_run_duration | Reach the gate guards with the satchel without paying the toll | shadowed road stretch before Glassmere's gate | 80/72 | 26.7 s |
| 16 | I hand the satchel to the guard. "This fell off Voss's cart in yesterday's fog — there's a Guild-stamped contract on its recovery. Can you p… | Erzähler | open_run_duration | Report at the gate and ask directions to the Guild hall to turn in the satchel | shadowed road stretch before Glassmere's gate | 80/72 | 19.6 s |
| 17 | "Sitting in the verge grass where it fell, yes," I say. "Forty rods up Bracken Row, to the tall building with the slate tower — thank you. I… | Erzähler | open_run_duration | Deliver the satchel to the Guild hall for the contract turn-in | Adventurers' Guild hall, Glassmere | 80/72 | 31.4 s |
| 18 | I set the medicine satchel on the counter. "Recovered Voss's dropped satchel from the roadside — Guild-stamped recovery contract. I'd like t… | Erzähler | open_run_duration | Turn in the satchel contract at the Guild counter | Adventurers' Guild hall, Glassmere | 80/72 | 41.1 s |
| 19 | I'm reporting it in person, here at the desk, right now: I found the Voss satchel on the roadside verge outside Glassmere. Please log the re… | Erzähler | open_run_duration | Report the recovery at the desk as the clerk instructed | Adventurers' Guild hall, Glassmere | 80/72 | 28.7 s |
| 20 | I found it yesterday in the fog's aftermath, morning, on the roadside verge just outside the gate along Bracken Row — lying in the wet grass… | Erzähler | open_run_duration | Log the find with full details so the clerk can record the recovery and close the contract | Adventurers' Guild hall, Glassmere | 80/72 | 32.9 s |
| 21 | "Yes, enter my statement in the book as it stands. Then I'll find Voss's runner at the Yellow Oar and have him confirm the seal — that's the… | Erzähler | open_run_duration | Log the stated recovery and get the runner's confirmation needed to close the contract | Adventurers' Guild hall, Glassmere | 80/72 | 19.8 s |
| 22 | I pick up the satchel and head for the Yellow Oar by the millpond, and on arrival I ask at the bar for Voss's runner. | Erzähler | open_run_duration | Get the runner's confirmation of the seal to close the satchel contract | the Yellow Oar | 80/72 | 19.3 s |
| 23 | I hold the satchel out to Tam so he can see the wax. "That's Voss's seal on it. If you know your own wax, put your thumb on it." | Erzähler | open_run_duration | Get Tam to confirm the seal so the contract can close | the Yellow Oar | 80/72 | 54.0 s |
| 24 | I hand the satchel over to Tam. "It's Tam's seal confirmed and Tam's mending on the strap — the recovery's witnessed here at the Yellow Oar.… | Erzähler | open_run_duration | Hand over the satchel so the seal confirmation and return to Voss can close the contract | the Yellow Oar | 80/72 | 30.7 s |
| 25 | I take the cup of ale and drink, then mention to Brissa the greenish light I saw moving under the millpond by the reeds. | Erzähler | open_run_duration | Accept the free drink and ask the innkeeper about the pond light | the Yellow Oar | 80/72 | 30.0 s |
| 26 | I finish the ale and head back to the Guild hall to turn in the satchel contract now that Tam has confirmed the seal. | Erzähler | open_run_duration | Close the satchel recovery contract at the Guild | Adventurers' Guild hall, Glassmere | 80/72 | 28.3 s |
| 27 | "Understood — I'll have Tam return the satchel through this desk so the contract can close. Meanwhile, what's on the board right now? Someth… | Erzähler | open_run_duration | Accept the turn-in refusal and pick up new Guild work | Adventurers' Guild hall, Glassmere | 80/72 | 19.1 s |
| 28 | "The reedsnake contract at the millpond docks — read me the full terms before I sign." | Erzähler | open_run_duration | Take the reedsnake contract | Adventurers' Guild hall, Glassmere | 80/72 | 18.0 s |
| 29 | "Stamp it — I'll take the reedsnake contract." | Erzähler | open_run_duration | Sign the reedsnake contract and head to the millpond docks | Adventurers' Guild hall, Glassmere | 80/72 | 18.9 s |
| 30 | I head to the millpond docks and, on arrival, find Master Hesk at his repair shed by the third dock. "I'm from the Guild — I've taken the re… | Erzähler | open_run_duration | Go to Hesk's shed and scout the reedsnake den | Hesk's shed, third dock | 80/72 | 25.0 s |
| 31 | Show me the gap under the dock planks before the light goes — I want to see where Collin got bitten. | Erzähler | open_run_duration | Scout the reedsnake den with Hesk before dark | Hesk's shed, third dock | 80/72 | 25.1 s |
| 32 | I lie flat at the gap's rotted edge and watch the shadow under the dock for any sign of the snakes coming or going. | Erzähler | open_run_duration | Scout the den for the reedsnakes | Hesk's shed, third dock | 80/72 | 31.3 s |
| 33 | "Nothing moving under the dock this quarter hour — the gap's quiet. I haven't seen your pale thing yet. If I spot it while I'm working the s… | Erzähler | open_run_duration | Answer Drehwen honestly and keep to the snake contract | Hesk's shed, third dock | 80/72 | 26.9 s |
| 34 | I keep still at the gap's edge as the light fails, watching the shadow under the dock for snakes emerging at dusk. | Erzähler | open_run_duration | Ambush the reedsnakes when they emerge at dusk | Hesk's shed, third dock | 80/72 | 33.5 s |
| 35 | I pick up the shed skin from the launch-slip mud and follow the rustle trail into the northern reeds to hunt the reedsnakes. | Erzähler | open_run_duration | Track and hunt the reedsnakes for the contract | open water edge beyond the northern reed bed | 80/72 | 23.1 s |
| 36 | I give up the dark hunt for now, wade back to the third dock, and head to the Oar to find Drehwen and dry off by the fire. | Erzähler | open_run_duration | Return to the Oar to warm up and follow Drehwen's lead | the Yellow Oar | 80/72 | 38.0 s |
| 37 | I buy a cup of that ale for a copper, then turn to Drehwen: "Fresh shed skin at the launch-slip, and the gap under the third dock breathes l… | Erzähler | open_run_duration | Warm up, buy ale, and question Drehwen about the snakes | the Yellow Oar | 80/72 | 32.9 s |
| 38 | "I've seen it myself — a low greenish light along the far weed line, short of the millwheel, sliding under the water like a lamp behind clot… | Erzähler | open_run_duration | Confirm the glow to Drehwen and commit to checking the north drop-off dens | the Yellow Oar | 80/72 | 53.7 s |
| 39 | I follow the flooded bank path toward the mill's lit lower window, keeping clear of the spreading water, to find out why the sluice is overf… | Erzähler | open_run_duration | Investigate the flooding at the mill sluice | the Yellow Oar | 80/72 | 32.0 s |
| 40 | "I'll take the lantern, a copper with you, and I'm off to the mill to knock at Osric's lower door about the sluice." Once I have it lit, I w… | Erzähler | open_run_duration | Borrow a lantern and go to the mill to see about the flooding | the mill at the far end of the pond | 80/72 | 34.3 s |
| 41 | "I'm Alaric, a Guild lad working the snake contract at the docks. About your sluice gate — two days out, you said? Do you know why it won't … | Erzähler | open_run_duration | Question Osric about the failing sluice gate and offer help | the mill at the far end of the pond | 80/72 | 39.1 s |
| 42 | "Agreed — rope me proper and I'll lean over the wheelhouse lip and look under that gate tonight. Show me the rope and where you want me." | Erzähler | open_run_duration | Accept Osric's request to inspect the wedged sluice gate | the mill at the far end of the pond | 80/72 | 32.5 s |
| 43 | "Osric — the gate's split along the bottom board, but the wedge is roots and reed matting packed behind the sill. And there's a reedsnake co… | Erzähler | open_run_duration | Report what is wedging the gate and the snake coiled there | the mill at the far end of the pond | 80/72 | 47.9 s |
| 44 | "It counts toward my snake contract, so I'll kill it. I'll back off to the sluice window and strike it with Flame Lance while it's pinned in… | Erzähler | open_run_duration | Attack the reedsnake from a safe position using magic | the mill at the far end of the pond | 80/72 | 21.0 s |
| 45 | I strike the reedsnake in the den with an arcane bolt from the sluice window, calling "Now" to Osric as I do. | Erzähler | open_run_duration | Attack the reedsnake with the arcane bolt I actually know | the mill at the far end of the pond | 75/62 | 26.0 s |
| 46 | I sheathe my staff and tell Osric the snake's dead — one down on the dock contract, two more to go. "Now the sill's clear, let's pull the de… | Erzähler | open_run_duration | Clear the den from the sluice sill with Osric and help shut the gate | the mill at the far end of the pond | 75/62 | 28.4 s |
| 47 | I wipe the boathook and hand it back to Osric. "Arm's a scratch — if it swells I'll find the wet nurse in Glassmere. For now I'd best drag t… | Erzähler | open_run_duration | Wrap up at the mill and return to the snake contract with the loot | the mill at the far end of the pond | 75/62 | 23.0 s |
| 48 | I roll the skin tight in the sacking, gut-down as Osric said, and head back along the pond path to Glassmere's docks — and since it's just e… | Erzähler | open_run_duration | Carry the loot back and scout the lamp-belly rumor at dusk from a safe distance | the docks of Glassmere's millpond | 75/63 | 22.2 s |
| 49 | Nothing showing at the corner tonight — I shoulder the rolled skin and walk into Glassmere proper to find a bed before the lamps burn low. | Erzähler | open_run_duration | Find lodging and sleep, hunt remaining snakes at dawn | The Still Water | 75/66 | 22.7 s |
| 50 | "I'll take the bed for the night." I put down two copper, keep the sacking roll with me, and head up to the third door on the left to sleep … | Erzähler | open_run_duration | Pay for the bed and sleep to recover before the snake hunt | Third door on the left, The Still Water | 80/72 | 21.5 s |
| 51 | I come downstairs and ask the innkeeper the price of a plate of bread before the kitchen gets going. | Erzähler | open_run_duration | Settle the open bread price offer, then head for the docks to hunt the remaining reedsnake… | Third door on the left, The Still Water | 80/72 | 14.8 s |
| 52 | "The cold plate, then — a copper." I set down one copper and eat the bread, butter, and ham at the tap. | Erzähler | open_run_duration | Accept the named cold-plate price and eat before the snake hunt | Third door on the left, The Still Water | 80/72 | 25.4 s |
| 53 | "One copper for the cold plate, as you say." I hand the innkeeper one copper and take the plate, then eat it at the tap. | Erzähler | open_run_duration | Buy the cold plate at the named price and eat before heading to the docks | Third door on the left, The Still Water | 80/72 | 24.4 s |
| 54 | I set out from The Still Water and walk south to the millpond docks to hunt the remaining reedsnakes along the reeds. | Erzähler | open_run_duration | Head to the docks to hunt the two remaining reedsnakes | the docks of Glassmere's millpond | 80/72 | 18.4 s |
| 55 | I draw my sling and search the reed line along the eastern bank, keeping low and watching the still patches for a snake to flush. | Erzähler | open_run_duration | Hunt the remaining reedsnakes among the bank reeds | the docks of Glassmere's millpond | 80/72 | 12.9 s |
| 56 | I step onto the dock planks and work the weed-silled mud holes under the pilings along the drop-off, peering into each dark hole with my sli… | Erzähler | open_run_duration | Search the pilings and mud holes for the remaining reedsnakes | the docks of Glassmere's millpond | 80/72 | 15.5 s |
| 57 | I walk to the third stake and crouch quietly by the bitten lines, watching the dark water below for any sign of the snake, sling ready. | Erzähler | open_run_duration | Stake out the third-stake corner where the snake reportedly shows itself | the docks of Glassmere's millpond | 80/72 | 23.1 s |
| 58 | I take careful aim and fire a sling stone at the reedsnake's head where it lies in the den mouth. | Erzähler | open_run_duration | Attack Reedsnake B with the sling | the docks of Glassmere's millpond | 75/72 | 26.1 s |
| 59 | I bind my bitten wrist with a strip of cloth, then move to the reeds at the bank's edge where something parted and closed them twice, and hu… | Erzähler | open_run_duration | Hunt the third and final reedsnake at the bank reeds | the docks of Glassmere's millpond | 75/72 | 22.6 s |
| 60 | I wait at the tunnel mouth, out of its line on the open mud, and keep my sling trained on the slide where the third reedsnake must pass. | Erzähler | open_run_duration | Ambush the third reedsnake at the tunnel mouth | the docks of Glassmere's millpond | 75/72 | 31.0 s |
| 61 | I take the shot with my sling at the reedsnake's head as it slides across the open mud. | Erzähler | open_run_duration | Attack Reedsnake C with the sling to finish the contract | the docks of Glassmere's millpond | 66/72 | 19.4 s |
| 62 | I finish it with a Basic Attack — a crushing blow of the sling's stone against its skull where it hangs fastened to my arm. | Erzähler | open_run_duration | Kill Reedsnake C to complete the contract | the docks of Glassmere's millpond | 66/72 | 23.7 s |
| 63 | #assign INT 3 WIL 2 | System (Befehl) | open_run_duration | Spend the 5 free stat points from Level 3 | the docks of Glassmere's millpond | 66/72 | 3.4 s |
| 64 | I collect the gaff hook and my gear, then head to the Guild hall in Caelreth to turn in the completed reedsnake contract. | Erzähler | open_run_duration | Turn in the finished contract at the Guild | Adventurers' Guild hall, Glassmere | 66/77 | 30.8 s |
| 65 | "Thank you. Yes — tell me about the medicine satchel matter still open, and what other contracts are on the board for someone new like me." | Erzähler | open_run_duration | Ask the clerk about the satchel quest and next contracts | Adventurers' Guild hall, Glassmere | 66/77 | 66.0 s |
| 66 | #assign INT 3 WIL 2 | System (Befehl) | open_run_duration | Spend the 5 free stat points confirmed by the level-up, keeping the earlier deduction doub… | Adventurers' Guild hall, Glassmere | 66/77 | 3.4 s |
| 67 | I take the coins from the counter and ask the clerk about the satchel confirmation at the Yellow Oar — who I should show it to there. | Erzähler | open_run_duration | Progress the satchel quest toward payout | Adventurers' Guild hall, Glassmere | 66/77 | 15.1 s |
| 68 | I leave the Guild hall and walk to the Yellow Oar to find Piet, the red-haired runner, and show him the satchel for the seal confirmation. | Erzähler | open_run_duration | Advance the satchel quest toward its payout | the Yellow Oar | 66/84 | 20.1 s |
| 69 | "Aye, on the roadside verge near Glassmere — mud and all. I'll take your confirmation back to the Guild desk now, if that's it done?" | Erzähler | open_run_duration | Get Piet's seal confirmation and complete the satchel quest | the Yellow Oar | 66/84 | 30.0 s |
| 70 | I leave the Yellow Oar and head back to the Guild hall to hand over the confirmed satchel and collect the thirty-five copper. | Erzähler | open_run_duration | Deliver Piet's confirmed satchel for payout | Adventurers' Guild hall, Glassmere | 66/90 | 33.5 s |
| 71 | #bag | System (Befehl) | open_run_duration | Check whether the recovered satchel is actually in my possession before responding to the … | Adventurers' Guild hall, Glassmere | 66/90 | 3.4 s |
| 72 | I ask the clerk where Tam keeps his rounds this time of day, then head for the ferry row to find Tam and get the satchel from him. | Erzähler | open_run_duration | Track down Tam, who holds the satchel | ferry row | 66/92 | 31.2 s |
| 73 | "Then it's across the water for me. Ferryman, what's the fare to the far bank?" | Erzähler | open_run_duration | Cross to Voss's camp to recover the satchel | ferry row | 66/92 | 19.6 s |
| 74 | "Put your word in for me, Tam — the finder's coming peaceable about the medicine, that's all." I hand Ferryman B two copper for the walking … | Erzähler | open_run_duration | Accept Tam's help and cross to Voss's camp | ferry row | 66/92 | 18.1 s |
| 75 | #pay dec.pay.t71.1 | System (Befehl) | open_run_duration | Pay the ferry fare before boarding | ferry row | 66/92 | 4.1 s |
| 76 | I board the grey-stubbed ferryman's boat for the far bank, keeping my Guild plate out of sight. | Erzähler | open_run_duration | Cross the water to reach Voss's camp and recover the satchel | mud landing shelf below Voss's camp | 66/99 | 39.4 s |
| 77 | I follow the reed path to the dead willow and on to Voss's lean-to — if the boat's covered, I hail him peaceably from a distance; if it's op… | Erzähler | open_run_duration | Find Voss's camp and recover the satchel peaceably | Voss's camp among the reeds | 66/101 | 23.3 s |
| 78 | "I came about the satchel I left on the ferry verge near Glassmere — it holds Piet's medicine, and I'd pay a fair price if you'd hand it ove… | Erzähler | open_run_duration | Negotiate peaceably with Voss for the satchel | Voss's camp among the reeds | 66/101 | 27.3 s |
| 79 | "Four silver it is, Voss. I'll pay it now for the satchel, seal and all." | Erzähler | open_run_duration | Accept Voss's price and recover the satchel | Voss's camp among the reeds | 66/101 | 18.7 s |
| 80 | I tuck the oilcloth bundle into my pack and thank Voss, then hurry back along the reed path to the ferry crossing — I want to cross back wit… | Erzähler | open_run_duration | Return across the river with the recovered satchel before the weather | mud landing shelf below Voss's camp | 66/104 | 17.0 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 4 (notiert vor Zug 5): Gatekeeper warned of a two-silver registration toll; I have 5 silver.
- zu Zug 9 (notiert vor Zug 10): A gatherer may have taken the satchel from the verge before dawn; she went up the river track.
- zu Zug 10 (notiert vor Zug 11): Satchel seals intact per her word; she is level-headed, not hostile.
- zu Zug 11 (notiert vor Zug 12): Her stated options included exactly this: five copper plus her walking back to the gate, Alaric carrying the satchel.
- zu Zug 14 (notiert vor Zug 15): Only 3 present per HUD though four bandits were described; may join mid-scene.
- zu Zug 15 (notiert vor Zug 16): Guard says the toll-men are known and 'nobody's made them robbers yet' — possible new lead or witness set. Quest still shows OPEN, so turn-in not yet done.
- zu Zug 16 (notiert vor Zug 17): Guard kept the satchel and noted the wet underside — story may need explaining at the Guild; turn-in not yet confirmed.
- zu Zug 18 (notiert vor Zug 19): Engine says the satchel 'has not been found' though I hold it — the quest search at the roadside verge may need to be actually performed before turn-in counts.
- zu Zug 20 (notiert vor Zug 21): The quest still shows open; the log says the satchel was found before it was dropped — a timing oddity that may matter. Confirmation from Voss's runner at the Yellow Oar is the confirmed path to closing the paper.
- zu Zug 21 (notiert vor Zug 22): Statement is logged as a stated recovery; the quest stays open until the runner confirms the seal. Clerk advised keeping the talk to the wax only.
- zu Zug 24 (notiert vor Zug 25): Satchel handed over; quest still shows open until Guild closes it. Odd green light in the millpond — new lead.
- zu Zug 25 (notiert vor Zug 26): Quest panel still shows open; the 1 copper bread was left untried. Drehwen the eel-man may be worth finding as a witness lead for the pond creature.
- zu Zug 26 (notiert vor Zug 27): Turn-in refused because the satchel left the Guild without passing through the desk; closing depends on the satchel physically returning via Tam or Voss. The quest log's 'satchel not found' wording contradicts the witnessed recovery at the Yellow Oar.
- zu Zug 29 (notiert vor Zug 30): Note: clerk said 45 cp at turn-in, HUD says 65 — contradiction to track.
- zu Zug 32 (notiert vor Zug 33): Drehwen keeps clear of the third stake; the 'lamp-belly' rumor is flagged separately from my reedsnake contract.
- zu Zug 33 (notiert vor Zug 34): HUD shows a second lead (medicine satchel, Tam) and the kill goal is 0/3; a rustle in the north reeds may signal the snakes moving.
- zu Zug 35 (notiert vor Zug 36): Two failed PER searches this dusk; the under-dock den stays silent and the shed skin led nowhere. Quest still 0/3.
- zu Zug 37 (notiert vor Zug 38): HUD confirms the greenish light as a located sign near the millwheel; Drehwen's question (one thing or two) is now answerable with the north drop-off mud holes as the snake fallback den.
- zu Zug 38 (notiert vor Zug 39): HUD says 'the Yellow Oar' as location while the narrator has Alaric at the flooded north bank — the flood scene is the newer screen. The millwheel turns unevenly as if something is catching.
- zu Zug 39 (notiert vor Zug 40): Engine said NOT ARRIVED — the flood scene was narration ahead of travel; still physically at the Oar. Brissa adds a mill contact: Osric, half-deaf, dogs.
- zu Zug 44 (notiert vor Zug 45): Flame Lance was refused: I never learned it; the narrator confirms only the plain arcane bolt is available.
- zu Zug 46 (notiert vor Zug 47): Arm bitten but gate shut; contract 1/3, loot: F-rank skin and 2 fangs.
- zu Zug 47 (notiert vor Zug 48): Killed snake = 60 XP and Arcane Bolt P1 18/50; 2 kills still owed. Fresh snake trail on the bank planks points into the pond — same corner, likely.
- zu Zug 48 (notiert vor Zug 49): Third-stake watch failed (PER check); nothing seen. The pale-swimmer rumor stays unresolved.
- zu Zug 49 (notiert vor Zug 50): Odd glass-rim note heard over Merton's Walk — unresolved; possible pale-swimmer lead still open.
- zu Zug 50 (notiert vor Zug 51): Arm healed and HP/MP restored overnight; bread offer still open with no named total.
- zu Zug 52 (notiert vor Zug 53): Engine refused the purchase as 'seller not present' despite the narrator showing the innkeeper waiting at the counter — retrying with an explicit acceptance.
- zu Zug 53 (notiert vor Zug 54): Engine booked the cold plate as an ITEM rather than a purchase and never confirmed the coin leaving my pouch — possible double-counted copper; check #bag later. Osric's sluice-gate offer is for tonight; morning goes to the snake contract.
- zu Zug 54 (notiert vor Zug 55): Engine says the plate was bought and eaten despite earlier 'not bought' refusals — noted as engine flakiness. Arrived at the docks; 1/3 snake kills, sign of movement in the reeds.
- zu Zug 58 (notiert vor Zug 59): Snake B defeated despite the bite; 2/3 kills; Level 2 with 5 unassigned stat points still to spend.
- zu Zug 59 (notiert vor Zug 60): Snake B's defeat and 2/3 kills were already recorded last turn; the level-up and stat points too. Continuing the hunt for the third.
- zu Zug 63 (notiert vor Zug 64): #assign reported INT 9/WIL 8 but still says 5 free points left — possible display bug or the points weren't deducted; recheck at next panel.
- zu Zug 64 (notiert vor Zug 65): The #assign command earlier did not deduct the 5 points — now Level 4 granted 5 more, so possibly 10 remain; will recheck with #status before assigning again.
- zu Zug 65 (notiert vor Zug 66): Free points still showed 5 after the earlier INT+3/WIL+2 assignment; the result of this command will confirm whether the previous one actually deducted.
- zu Zug 66 (notiert vor Zug 67): The re-issued #assign again reports INT+3/WIL+2 while still showing 5 free points left — points may have been deducted both times despite the unchanged counter; leaving it for now.
- zu Zug 67 (notiert vor Zug 68): #assign again reports success while still showing 5 free points left — continuing to watch that counter; only trust a future #status check.
- zu Zug 70 (notiert vor Zug 71): Turn-in refused: the desk requires the satchel itself, not just the slip and confirmation.
- zu Zug 71 (notiert vor Zug 72): Satchel is not in my bag — the clerk says Tam took custody and never returned it, so the turn-in needs the physical satchel from Tam.
- zu Zug 78 (notiert vor Zug 79): Voss asked 4 silver for the satchel's keeping; funds not shown in HUD, so payment result must be checked.
- zu Zug 79 (notiert vor Zug 80): Purchased the satchel from Voss for 40 copper; coin now 49 copper. Voss warns the crossing will be ugly by evening — roughly an hour or two of decent light.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t45 | 45 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t58 | 58 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t61 | 61 | 1 | – | nein | 1 | gewonnen, 180 XP |

## Quests

- **Wildcat Raids the Poultry Yards** — expired (Zug 65)
  - Aufgabe: Kill 1 the bold wildcat that has been slipping into the coop yards behind her house at dawn at the poultry yards behind Halloway's house on the eastern edge of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 the bold wildcat that has been slipping into the coop yards behind her house at dawn killed at the poultry yards behind Halloway's house on the eastern edge of Glassmere.
- **Clear Reedsnake from the Millpond Docks** — active (Zug 29) → completed (Zug 64), READY
  - Aufgabe: Kill 3 the reedsnakes that have denned under the dock pilings and bitten two fish-hands at the docks of Glassmere's millpond. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 the reedsnakes that have denned under the dock pilings and bitten two fish-hands killed at the docks of Glassmere's millpond.
- **Drive Down the Brayford Wolves** — expired (Zug 65)
  - Aufgabe: Kill 4 the grey wolves of the pack working the Brayford pastures, which have taken six lambs this fortnight at the sheep pastures around Brayford hamlet, a half-day east of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 the grey wolves of the pack working the Brayford pastures, which have taken six lambs this fortnight killed at the sheep pastures around Brayford hamlet, a half-day east of Glassmere.
- **Clear Glimmerdeep Grotto Level 1** — expired (Zug 65), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Bring Back the Dropped Medicine Satchel** — active (Zug 8)
  - Aufgabe: Her sealed leather medicine satchel slipped from a cart on the public verge outside Glassmere during yesterday's fog. Whoever finds it should bring it back to the Guild hall for her collection.
  - Endzustand: The medicine satchel has been recovered from the verge and returned to the Guild hall for the herbalist.

## Auffälligkeiten

- Zug 6, Nachricht 11 (planner_repaired): the planner's first answer needed a repair
- Zug 8, Nachricht 15 (planner_repaired): the planner's first answer needed a repair
- Zug 14, Nachricht 27 (planner_repaired): the planner's first answer needed a repair
- Zug 15, Nachricht 29 (planner_repaired): the planner's first answer needed a repair
- Zug 29, Nachricht 57 (cull_count): Clear Reedsnake from the Millpond Docks: its objective counts 3, its texts say 3, 2 (for review)
- Zug 31, Nachricht 62 (extraction_repaired): the extractor's first answer needed a repair
- Zug 37, Nachricht 73 (planner_repaired): the planner's first answer needed a repair
- Zug 40, Nachricht 79 (planner_repaired): the planner's first answer needed a repair
- Zug 50, Nachricht 99 (planner_repaired): the planner's first answer needed a repair
- Zug 52, Nachricht 104 (extraction_repaired): the extractor's first answer needed a repair
- Spieler: 18× keine gültige JSON-Entscheidung (Züge 7, 12, 13, 14, 15, 23, 31, 32, 35, 37, 42, 57, 58, 62, 70, 77, 78, 80)
- Einrichtung: reload restored test chat "Avereth Live 20261207-135158Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 1, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon 2, knowledge_source 4, time_authority 5, schema 8, quest_dependency 1, offer 5, party_decision 1, thread_source 2, standpoint_evidence 1, regard_evidence 3, world_rule 1, regard_value 1, regard_holder 1, quest_goal 1, promise_evidence 1, thread_change 6, no_go 2, scene_context 4, guild_quest_detail 1, engine_recovery 1, quest_count 1, guild_payout 1, quest 1, ambient 1, anchor_first_contact 1, elsewhere 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 3 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 3 mit Erzähltext, 0 leer, 0 ohne Antwort; 3 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 18/80 Erstantworten ungültig (22.5 %); 18 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 81 | 7 | 2.9 s | 6.4 s | 14923 | 12736 | 129 | 58 | stop 81 | 0 |
| narrator | 77 | 0 | 7.1 s | 12.3 s | 13414 | 8960 | 536 | 95 | stop 77 | 3 |
| extract | 76 | 2 | 8.8 s | 19.5 s | 16811 | 13632 | 664 | 307 | stop 76 | 0 |
| board | 3 | 1 | 11.7 s | 43.9 s | 3629 | 3072 | 1495 | 287 | stop 3 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 42:26 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 14.1 s) | 0:43 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 34:21 min — Median 24.4 s, p90 39.4 s, max 66.0 s |
| 80 Züge, Spieler-Entscheidung | 3:59 min — Median 2.2 s, 18 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 4:39 min / 1:03 min / 10:17 min / 13:35 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 28.7 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 19:10 min, 80 Züge ≈ 38:20 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Provider extract | 38 | 117 | 38.2 s | 8.8 s |
| Provider extract | 13 | 37 | 32.2 s | 8.8 s |
| Provider extract | 23 | 70 | 31.5 s | 8.8 s |
| Provider board | 65 | 197 | 43.9 s | 11.7 s |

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
