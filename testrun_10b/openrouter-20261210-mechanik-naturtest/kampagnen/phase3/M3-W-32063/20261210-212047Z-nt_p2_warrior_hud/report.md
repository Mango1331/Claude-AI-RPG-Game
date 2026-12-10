# Avereth Live-Test 20261210-212047Z-nt_p2_warrior_hud

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_warrior_hud („Naturtest Phase 2: free campaign (Warrior) (Mechanik-Naturtest, HUD)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Warrior: a straightforward fighter who likes clear jobs, fair pay and good gear.
- **Züge:** 82 · **Dauer:** 25:09 min · **LLM-Aufrufe der Engine/des Erzählers:** 231
- **Beobachtete Abdeckung:** 13 unterschiedliche gebuchte Reiseziele · 5 Kämpfe · 1 Verkäufe (12 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 9
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | e061ed2e4723 (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8161, Start 10.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/M3-W-32063/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/M3-W-32063/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 2 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-212047Z-nt_p2_warrior_hud“, Seed 32063 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 82 | 164 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose the Warrior class. | Engine (Menü/Rückfrage) | creation_complete | Pick Warrior as base class in the creation menu | public roadside verge outside Glassmere | 80/60 | 3.3 s |
| 2 | I choose Heavy Slash and Guard. | Engine (Menü/Rückfrage) | creation_complete | Complete creation with two legal starter skills | public roadside verge outside Glassmere | 85/60 | 3.2 s |
| 3 | I walk into Glassmere and head for the Adventurers' Guild to register as a new adventurer. | Erzähler | open_run_duration | Reach town and register at the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 32.9 s |
| 4 | "Twenty gold it is." I pay the clerk and sign the ledger to register as a Novice. | Erzähler | open_run_duration | Register at the Adventurers' Guild for 20 gold | Adventurers' Guild hall, Glassmere | 85/60 | 11.7 s |
| 5 | I turn to the green board and read the five notices. | Erzähler | open_run_duration | Read the contract board | Adventurers' Guild hall, Glassmere | 85/60 | 16.7 s |
| 6 | I take the adder contract to the clerk and ask him to make it active. | Erzähler |  | Accept the Serpent on the Verge contract and verify it is ACTIVE | Adventurers' Guild hall, Glassmere | 85/60 | 10.5 s |
| 7 | I take the slip and leave the Guild through the north gate, following the road to the culvert by the warden's toll-house. If Harla Ost is ab… | Erzähler | open_run_duration | Travel to the culvert and gather information | toll-house at the culvert | 85/60 | 20.1 s |
| 8 | I thank Harla and check the flat stone on the north bank, then the mouth of the culvert, looking for the adder or fresh tracks. | Erzähler | open_run_duration | Hunt the adder | toll-house at the culvert | 85/60 | 10.1 s |
| 9 | I follow the slide-marks into the culvert with my sword ready, keeping to the high side of the waterline to corner the adder at the far end. | Erzähler | open_run_duration | Hunt the adder in the culvert | toll-house at the culvert | 85/60 | 16.2 s |
| 10 | I step in along the dry ledge and strike at the adder as it draws itself up. | Erzähler | open_run_duration | Start combat and close in on the adder | toll-house at the culvert | 85/60 | 12.5 s |
| 11 | I return along the road through the north gate to the Caelreth Adventurers' Guild and turn in the Serpent on the Verge contract, reporting t… | Erzähler | open_run_duration | Turn in the completed adder contract at the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 9.1 s |
| 12 | I take the Feral Hogs in the Millfield Crofts contract from the board. | Erzähler | open_run_duration | Accept the next novice-suitable contract | Adventurers' Guild hall, Glassmere | 85/60 | 9.8 s |
| 13 | #assign VIT 3 STR 2 | System (Befehl) | open_run_duration | Spend free stat points as a warrior before the hog hunt | Adventurers' Guild hall, Glassmere | 85/60 | 3.2 s |
| 14 | I leave by the north road toward the Millfield Crofts, following the torn fence rails once I reach them, and look for the hogs. | Erzähler | open_run_duration | Travel to Millfield Crofts to hunt the feral hogs | the Millfield crofts in the Glassmere countryside | 85/60 | 13.9 s |
| 15 | I draw my blade and charge the nearer, larger hog in the hazel brush, striking at it as I close in. | Erzähler | open_run_duration | Start the hog fight, closing on the nearer animal | the Millfield crofts in the Glassmere countryside | 62/60 | 9.6 s |
| 16 | I finish the wounded boar with a Heavy Slash. | Erzähler | open_run_duration | Finish off Feral Hog A with a heavy attack | the Millfield crofts in the Glassmere countryside | 40/60 | 11.3 s |
| 17 |  | Engine (Menü/Rückfrage) | open_run_duration | Finish Feral Hog A with Heavy Slash | the Millfield crofts in the Glassmere countryside | 40/60 | 5.2 s |
| 18 | I attack Feral Hog A with Heavy Slash again. | Erzähler | open_run_duration | Finish Feral Hog A via the combat panel selection keys | the Millfield crofts in the Glassmere countryside | 28/60 | 11.8 s |
| 19 | I strike Feral Hog B with a Heavy Slash. | Erzähler | open_run_duration | Finish Feral Hog B while easing its damage with a sidestep | the Millfield crofts in the Glassmere countryside | 17/60 | 8.8 s |
| 20 | Heavy Slash on Feral Hog B. | Erzähler |  | Finish Feral Hog B | the Millfield crofts in the Glassmere countryside | 5/60 | 15.6 s |
| 21 |  | Erzähler |  | Finish Feral Hog B with Heavy Slash before it guts me | the Millfield crofts in the Glassmere countryside | 5/60 | 8.4 s |
| 22 | #assign VIT 6 STR 4 | System (Befehl) | open_run_duration | Spend level-up stat points on survivability and damage | the Millfield crofts in the Glassmere countryside | 5/60 | 3.3 s |
| 23 | I use a healing potion if I have one in my pack, then eat a bite of food and start walking back toward the Millfield village and the Adventu… | Erzähler | open_run_duration | Recover from 5 HP and return to Guild to turn in the quest and sell loot | Adventurers' Guild hall, Glassmere | 5/60 | 14.0 s |
| 24 | I hand the clerk the contract slip and report both feral hogs defeated, asking to turn in the quest. | Erzähler | open_run_duration | Turn in hog quest at Guild desk | Adventurers' Guild hall, Glassmere | 5/60 | 15.0 s |
| 25 | I follow the clerk's directions to the physicker on Copper Lane with the green door and ask him to stitch my leg wound and recommend a tonic… | Erzähler | open_run_duration | Get healed at the physicker | the physicker's house on Copper Lane | 5/60 | 10.5 s |
| 26 | I accept the physicker's offer — stitching and the tonic for eight gold. | Erzähler |  | Pay for stitching and tonic | the physicker's house on Copper Lane | 5/60 | 9.4 s |
| 27 | I take a first spoonful of the tonic as directed, thank her, and step out slowly — I need a bed and a good rest today. I check the rest tab … | Erzähler | open_run_duration | Start recovery; find lodging to rest and regain HP | Glassmere | 5/60 | 15.2 s |
| 28 | I take a bed at the Lens and Ladle for 5 gold, then go up to the room and sleep until morning. | Erzähler |  | Get lodging and rest to recover HP | The Lens and Ladle | 5/60 | 18.9 s |
| 29 | I pay the innkeeper five gold for the cot and breakfast, then lie down on the cot and sleep until morning. | Erzähler | open_run_duration | Book lodging and rest to recover HP | The Lens and Ladle | 5/60 | 8.7 s |
| 30 | I accept the total of five gold for the cot and breakfast, pay it, then go up and sleep until morning. | Erzähler | open_run_duration | Book the cot, pay, and rest to recover HP | the cot upstairs | 5/60 | 10.3 s |
| 31 | I book the cot for the night at five gold, pay the innkeeper, then sleep until morning. | Erzähler | open_run_duration | Book lodging properly and rest | the cot upstairs | 5/60 | 12.4 s |
| 32 | I accept your offer: five gold total for the cot upstairs and breakfast in the morning — here is the five gold. | Erzähler | open_run_duration | Accept the named five-gold offer to book the cot | the cot upstairs | 5/60 | 8.2 s |
| 33 |  | Erzähler | open_run_duration | Use the rest tab to actually sleep until morning and recover HP | the cot upstairs | 150/60 | 9.6 s |
| 34 | Downstairs at breakfast, I lean over to the carters: "Morning — that wax going missing at the Shambles gate sounds odd. Sealed, you say? Any… | Erzähler | open_run_duration | Ask the carters about the wax mystery over breakfast | the cot upstairs | 150/60 | 13.0 s |
| 35 | I finish my breakfast, then head for the Guild hall to check the board for that wax-theft notice and the purse. | Erzähler | open_run_duration | Investigate the wax mystery via the Guild notice | Adventurers' Guild hall, Glassmere | 150/60 | 23.8 s |
| 36 | "Morning, clerk. I'll take the marsh adder contract at the North Road Culvert — two grown adders for 45 gold suits me fine." | Erzähler | open_run_duration | Accept a novice hunting contract | Adventurers' Guild hall, Glassmere | 150/60 | 15.6 s |
| 37 | Contract confirmed active. I take my slip and head out the north gate toward the North Road Culvert, half a mile past the gate, listening fo… | Erzähler | open_run_duration | Travel to the culvert to hunt marsh adders | the verge where the north road crosses the culvert | 150/60 | 14.4 s |
| 38 | I examine the fresh slide-marks and scan the reed edge at the waterline for any adders lying flat among the reeds. | Erzähler | open_run_duration | Hunt the marsh adders | the verge where the north road crosses the culvert | 150/60 | 21.0 s |
| 39 | I move to the culvert mouth and peer into the dark under the arch, listening for any splashing or sliding in the water there. | Erzähler | open_run_duration | Look for the adders inside the culvert | the verge where the north road crosses the culvert | 150/60 | 17.4 s |
| 40 | I wade carefully into the culvert mouth with my spear ready, following the polished belly-groove into the dark toward whatever made that dra… | Erzähler | open_run_duration | Enter the culvert to hunt the marsh adders | the verge where the north road crosses the culvert | 150/60 | 18.8 s |
| 41 | I wade back out of the culvert and settle on the bank out of the water, keeping my spear ready and watching the dark mouth and the reed edge… | Erzähler | open_run_duration | Wait in ambush at the culvert mouth instead of fighting blind in the current | the verge where the north road crosses the culvert | 150/60 | 13.6 s |
| 42 | I thrust my spear at the adder in the shallows. | Erzähler | open_run_duration | Attack the adder that emerged | the verge where the north road crosses the culvert | 150/60 | 12.5 s |
| 43 | I step into the shallows and thrust my spear at the adder. | Erzähler | open_run_duration | Close to SHORT range and attack Marsh Adder C | the verge where the north road crosses the culvert | 149/60 | 12.9 s |
| 44 | I step back onto the bank and keep my spear ready, watching the culvert mouth where the second, larger adder is still sliding about — I wait… | Erzähler | open_run_duration | Wait for the bigger adder rather than wade in after it | the verge where the north road crosses the culvert | 149/60 | 19.8 s |
| 45 | I move along the bank downstream, keeping clear of the reed edge, and watch where the grown adder goes — I don't step into the reeds after i… | Erzähler | open_run_duration | Track the grown adder from open ground, keeping 0/2 hunt progress in mind — the young one … | the verge where the north road crosses the culvert | 149/60 | 10.8 s |
| 46 | I follow the fresh slide along the old fence line into the low ground beyond the willows, spear ready, keeping clear of the trough and looki… | Erzähler | open_run_duration | Track the grown adder B along its trail into the willow ground | the verge where the north road crosses the culvert | 149/60 | 9.1 s |
| 47 | With the trail lost, I go back along the fence line to the culvert shallows, collect the dead young adder, and settle in on the bank again t… | Erzähler | open_run_duration | Retrieve the young one and keep watch at the culvert for the grown adder | the verge where the north road crosses the culvert | 149/60 | 20.1 s |
| 48 | The grown one seems to have abandoned this water. I shoulder my spear, collect the dead young adder, and head back along the north road towa… | Erzähler | open_run_duration | Give up waiting and head back to town with the young adder | Adventurers' Guild hall, Glassmere | 149/60 | 12.7 s |
| 49 | I set the young adder on the desk. "No, it's a lost afternoon and a hungry adder — I killed one grown one? No, only this young one. The grow… | Erzähler | open_run_duration | Report to the clerk and ask about the contract status | Adventurers' Guild hall, Glassmere | 149/60 | 16.7 s |
| 50 | I take the young adder back over my shoulder and head for the Shambles to find the skin-buyer. | Erzähler | open_run_duration | Sell the young adder hide to the skin-buyer in the Shambles | the crooked house (skin-buyer's) | 149/60 | 16.6 s |
| 51 | "Twelve gold suits me. Sold — the young adder hide for twelve gold." | Erzähler | open_run_duration | Accept the skin-buyer's offer of 12 gold for the young adder hide | the crooked house (skin-buyer's) | 149/60 | 14.3 s |
| 52 | #pay dec.pay.t48.s1 | System (Befehl) | open_run_duration | Complete the adder hide sale | the crooked house (skin-buyer's) | 149/60 | 3.2 s |
| 53 | I step out of the crooked house and head back to the Guild hall to report the day's adder contract results to the clerk. | Erzähler | open_run_duration | Return to the Guild hall as the day winds down, report status and decide on a room for the… | Adventurers' Guild hall, Glassmere | 149/60 | 9.2 s |
| 54 | "Willow flats it is, then — I'll walk the fence lines down there at first light. Can you point me to a cheap bed for the night in the meanti… | Erzähler | open_run_duration | Plan the willow-flat hunt and find lodging | Adventurers' Guild hall, Glassmere | 149/60 | 14.7 s |
| 55 | "I'll take the Anvil Rest at four gold, then. Lead on — I'll walk over now for the night." I take the scrap of paper and head for the Anvil … | Erzähler | open_run_duration | Take the bed at the Anvil Rest | the Anvil Rest | 149/60 | 19.4 s |
| 56 | I look at the trade panel to confirm the bed offer for the Anvil Rest before paying. | Erzähler | open_run_duration | View the pending bed offer and its payment id | the Anvil Rest | 149/60 | 10.3 s |
| 57 | I check the trade panel to confirm and pay Hal's open bed offer. | Erzähler | open_run_duration | Inspect the open bed offer and pay it | the Anvil Rest | 149/60 | 11.7 s |
| 58 | I ask the missus for some cheese with the fresh bread, then head up to bed and sleep until morning. | Erzähler | open_run_duration | Eat a little, then rest for the night before the willow-flat hunt | the cot upstairs | 150/60 | 16.1 s |
| 59 | I take the missus's bread-and-cheese for two gold, then leave through the north way and walk the fence lines at the low willow ground, watch… | Erzähler | open_run_duration | Breakfast, then start the adder hunt | the verge where the north road crosses the culvert | 150/60 | 13.9 s |
| 60 | I try the reed beds and mud flats near the culvert itself, checking the slide-marks for any that are fresh and listening for movement in the… | Erzähler | open_run_duration | Search the culvert mud flats for grown adders | the verge where the north road crosses the culvert | 150/60 | 12.0 s |
| 61 | I tell him I'm here for the serpents — Guild contract — and ask where the big one's likely to be: the culvert mouth, or out by the millpond … | Erzähler | open_run_duration | Talk with the eel trapper about the adder's whereabouts | the verge where the north road crosses the culvert | 150/60 | 10.2 s |
| 62 | I take him up on it — I'll come back at dusk and set on the beast when it leaves the bore to work the shallows, and ask him to keep an eye o… | Erzähler | open_run_duration | Accept the trapper's watch and plan a dusk ambush | the verge where the north road crosses the culvert | 150/60 | 11.3 s |
| 63 | I spend the hours before dusk scouting the far bank reed line for a firm, open spot with a clear view of the shallows — good footing for a f… | Erzähler | open_run_duration | Scout an ambush spot for the dusk wait | the verge where the north road crosses the culvert | 150/60 | 15.2 s |
| 64 | I give up on the far bank and set my ground on the road verge by the culvert itself — dry stone and firm going, back to the road, sword loos… | Erzähler | open_run_duration | Wait for dusk on firm ground at the culvert verge | the verge where the north road crosses the culvert | 150/60 | 13.3 s |
| 65 | I close the distance toward the adder. | Erzähler | open_run_duration | Move into melee range of the marsh adder | the verge where the north road crosses the culvert | 150/60 | 13.0 s |
| 66 | I skin the adder and take the head as proof, collect the fangs and skin, and set off down the north road back toward the Lens and Ladle for … | Erzähler | open_run_duration | Harvest loot and return to the inn for rest | The Lens and Ladle | 150/60 | 13.8 s |
| 67 | I open the door, order supper and a room, and settle in for the night. | Erzähler | open_run_duration | Supper and lodging | The Lens and Ladle | 150/60 | 12.5 s |
| 68 | I take the innkeeper's offer: stew and bread plus the room, eighteen gold, and I'll take that bath before I eat. | Erzähler | open_run_duration | Accept confirmed offer for supper and lodging | The Lens and Ladle | 150/60 | 12.2 s |
| 69 | I eat my stew and bread, then head up to the room and sleep until morning. | Erzähler |  | Supper, then sleep until morning | the room upstairs | 150/60 | 10.9 s |
| 70 | I dress, head down, and walk to the Adventurers' Guild hall to report my two grown adder kills and turn in the cull contract. | Erzähler |  | Turn in the adder cull contract | Adventurers' Guild hall, Glassmere | 150/60 | 14.1 s |
| 71 | I ask the clerk where grown adders have been seen lately, then head back out the north road toward the culvert country to hunt the second gr… | Erzähler | open_run_duration | Hunt the second grown adder | the verge where the north road crosses the culvert | 150/60 | 13.8 s |
| 72 | I walk down the bank to where the eel trapper is working his traps and greet him, asking if he's seen any sign of the big adder today. | Erzähler | open_run_duration | Talk to the eel trapper about adder sign | the verge where the north road crosses the culvert | 150/60 | 16.1 s |
| 73 | I thank him and say: 'I'll go at it now. If it breaks water, hail me.' Then I move carefully downstream along the near bank, stalking the fr… | Erzähler | open_run_duration | Hunt the second grown adder in the willow ground | the willow ground | 150/60 | 25.1 s |
| 74 | I put my free points into PER and INT, then settle in quietly behind the willows to watch the channel, keeping my eyes on the water margins … | Erzähler | open_run_duration | Invest in PER, then wait for the adder to show at the water | the willow ground | 150/60 | 14.0 s |
| 75 | The big adder is at the cut-bank — I start the fight, aim at it, move closer and strike. | Engine (Menü/Rückfrage) | open_run_duration | Engage the grown adder | the willow ground | 150/60 | 6.3 s |
| 76 | I aim at the big adder and move closer to it. | Erzähler |  |  | the willow ground | 150/60 | 12.7 s |
| 77 |  | Erzähler | open_run_duration | Step into engaged range and strike the adder | the willow ground | 150/60 | 11.1 s |
| 78 | I harvest the skin, fang and venom sac from the big adder, then travel back to the Adventurers' Guild and report the culvert contract comple… | Erzähler | open_run_duration | Turn in the completed adder cull contract at the Guild | Adventurers' Guild hall, Glassmere | 150/60 | 21.4 s |
| 79 | #assign STR 2 VIT 2 WIL 1 | System (Befehl) | open_run_duration | Spend free stat points, then take a new contract | Adventurers' Guild hall, Glassmere | 150/60 | 4.0 s |
| 80 | I take the feral hogs contract from the Guild board. | Erzähler | open_run_duration | Accept the next novice contract | Adventurers' Guild hall, Glassmere | 150/60 | 19.1 s |
| 81 | #quests | System (Befehl) |  | Verify the hogs contract is active | Adventurers' Guild hall, Glassmere | 150/60 | 3.8 s |
| 82 | I take the contract slip and travel south to the Millfield crofts, half a morning's walk past the mill fields. | Erzähler | open_run_duration | Travel to the hog contract site | the Millfield crofts in the Glassmere countryside | 150/63 | 17.3 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 2 (notiert vor Zug 3): Creation complete; equipped and 50 gold confirmed. My earlier note about offering wolf pelts was premature — I own none yet.
- zu Zug 9 (notiert vor Zug 10): HUD refused a Basic Attack from MEDIUM distance; stepping closer with the attack.
- zu Zug 10 (notiert vor Zug 11): Quest panel already shows Serpent on the Verge 1/1 defeated — apparently accepted before travel; loot (skin, fang, venom sac) in pouch, sellable later.
- zu Zug 14 (notiert vor Zug 15): No combat controls listed in HUD action draft this turn, so attacking in words.
- zu Zug 16 (notiert vor Zug 17): HUD shows action draft: Heavy Slash selected and a minor sidestep queued; last turn nothing was sent because 'action-send' isn't a listed key.
- zu Zug 17 (notiert vor Zug 18): The words-based Heavy Slash was rejected with a binding error; trying the listed selection keys since no action-send key exists.
- zu Zug 18 (notiert vor Zug 19): The earlier 'Unknown fields in the selection binding' errors seem tied to combining a drafted sidestep with the attack; sending the skill selection alone went through last turn.
- zu Zug 19 (notiert vor Zug 20): Draft already shows Heavy Slash on Feral Hog B; sending via action-send since words alone drafted only.
- zu Zug 22 (notiert vor Zug 23): HP is critical (5/145) and no usable action keys were listed beyond tabs, so travel back and healing take priority over combat.
- zu Zug 26 (notiert vor Zug 27): HP still critical (5/150) after stitching — healing takes time or rest, no instant fix.
- zu Zug 27 (notiert vor Zug 28): HUD still shows 5 free attribute points despite the earlier #assign — stat points seem not to have been recorded.
- zu Zug 30 (notiert vor Zug 31): HUD oddly shows 'the cot upstairs' as location already, but engine says room not booked; also 5 free attribute points still unassigned.
- zu Zug 31 (notiert vor Zug 32): Rest tab says 'Kein gesicherter Innenraum' — the cot may not count as secured interior, which may be why 'room not booked' keeps blocking sleep.
- zu Zug 32 (notiert vor Zug 33): Narration showed waking to morning, but the HUD still reads Day 1, 15:16 and HP 5/150 — rest is not yet confirmed.
- zu Zug 33 (notiert vor Zug 34): Rest finally confirmed: HP/STA fully recovered, now Day 2 08:00.
- zu Zug 36 (notiert vor Zug 37): HUD shows 5 free attribute points and Level 5 despite Guild rank F — worth checking with #status or #assign later.
- zu Zug 40 (notiert vor Zug 41): Inside the culvert: loose stones, strong current, and no sight or hearing — waiting on the bank is more sensible.
- zu Zug 43 (notiert vor Zug 44): Contract counts only grown adders; the young one I just killed does not advance the 0/2. Second adder B is still under the arch.
- zu Zug 44 (notiert vor Zug 45): Contract needs grown adders (L1+) killed in my fights; young one didn't count. Grown adder B left the culvert downstream into the reeds.
- zu Zug 55 (notiert vor Zug 56): Narrator said I counted out the coins, but the engine only shows an open offer — the four gold purchase is not confirmed yet.
- zu Zug 56 (notiert vor Zug 57): Narrator said coins were counted into Hal's palm, but the engine still lists the bed as an open offer; HUD shows 134 gold and the Anvil Rest.
- zu Zug 57 (notiert vor Zug 58): Bed purchase confirmed at 130 gold; HUD coin still shows 130, minor display lag.
- zu Zug 59 (notiert vor Zug 60): Fence-line search failed to find grown adders; contract still 0/2. Metal-ringing bird noted as possible sign.
- zu Zug 63 (notiert vor Zug 64): Far bank search failed — all soft peat and slide-marks; road verge is the only trustworthy footing.
- zu Zug 64 (notiert vor Zug 65): HUD notes the attack would be out of range after the move, so the strike waits for next turn.
- zu Zug 65 (notiert vor Zug 66): Contract shows 1/2 grown adders defeated — one more still needed.
- zu Zug 66 (notiert vor Zug 67): Second adder defeated; contract HUD still shows 1/2, so I may need to report the kills at the Guild tomorrow.
- zu Zug 67 (notiert vor Zug 68): Contract HUD still counts 1/2 adders despite the second kill; will verify at the Guild tomorrow.
- zu Zug 68 (notiert vor Zug 69): Crowd heading toward market square gossiping about a third something this week — possibly tied to the big adder rumors; worth checking tomorrow.
- zu Zug 69 (notiert vor Zug 70): Contract HUD still shows 1/2 despite 2 confirmed kills — possibly only one counted as grown; will see what the Guild says.
- zu Zug 70 (notiert vor Zug 71): Engine confirms the second kill was a young adder; need one more grown one.
- zu Zug 73 (notiert vor Zug 74): Failed search found an odd tally-marked oak post, nothing else. Contract still 1/2; need a grown adder.
- zu Zug 78 (notiert vor Zug 79): Contract closed and paid: 155 gold, XP 395/500, level 5 with 5 free points.
- zu Zug 80 (notiert vor Zug 81): Taking the contract returned only 'Warenangebot (5)' — checking whether it actually activated.
- zu Zug 81 (notiert vor Zug 82): Hogs contract confirmed active: 5 grown hogs, turn-in 80 gold. Also two completed quests awaiting turn-in (adder culvert, two-hog cull).

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t10 | 10 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t14 | 15 | 2 | – | nein | 2 | gewonnen, 460 XP |
| enc.t40 | 43 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t61 | 65 | 1 | – | nein | 1 | gewonnen, 75 XP |
| enc.t72 | 77 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Serpent on the Verge** — active (Zug 6) → completed (Zug 11)
  - Aufgabe: Kill 1 marsh adders on the public roadside verge outside Glassmere at the verge where the north road crosses the culvert. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 marsh adders on the public roadside verge outside Glassmere killed at the verge where the north road crosses the culvert.
- **Feral Hogs in the Millfield Crofts** — active (Zug 12) → completed (Zug 24), READY
  - Aufgabe: Kill 2 feral hogs raiding the croft fields of Millfield at the Millfield crofts in the Glassmere countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 feral hogs raiding the croft fields of Millfield killed at the Millfield crofts in the Glassmere countryside.
- **Goblins at the Lambfolds** — expired (Zug 35)
  - Aufgabe: Kill 3 goblins snaring sheep at the lambfolds of the west hills at the lambfolds above the west hills, a half-day from Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 goblins snaring sheep at the lambfolds of the west hills killed at the lambfolds above the west hills, a half-day from Glassmere.
- **Clear the Outer Grottos of Glimmerdeep** — expired (Zug 35), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **The Charcoal-Burner's Damaged Dossier** — expired (Zug 35)
  - Aufgabe: Clerk Omma Rei left her brass-clasped dossier of charcoal-lease papers behind at the old charcoal-burner's hut when she crouched there through a squall last week. Bring the dossier back to the Guild hall.
  - Endzustand: The dossier is recovered from the old charcoal-burner's hut and returned to the Guild hall.
- **Cull Marsh Adders at the North Road Culvert** — active (Zug 36) → completed (Zug 78)
  - Aufgabe: Kill 2 marsh adders at the verge where the north road crosses the culvert. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 marsh adders killed at the verge where the north road crosses the culvert.
- **Thin the Feral Hogs from the Millfield Crofts** — expired (Zug 70)
  - Aufgabe: Kill 3 feral hogs at the Millfield crofts in the Glassmere countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 feral hogs killed at the Millfield crofts in the Glassmere countryside.
- **Drive Down the Goblin Fold-Raiders** — expired (Zug 70)
  - Aufgabe: Kill 5 goblins at the lambfolds above the west hills, a half-day from Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 5 goblins killed at the lambfolds above the west hills, a half-day from Glassmere.
- **Clear Glimmerdeep Grotto, Level 1** — expired (Zug 70), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Fetch the Burner's Brass Weathercock** — expired (Zug 70)
  - Aufgabe: Her grandfather worked the old charcoal-burner's hut in the countryside before the pits went cold; a brass weathercock from its ridge has been left there ever since. Bring it back to the Guild hall for her.
  - Endzustand: The brass weathercock from the old charcoal-burner's hut is recovered and returned to the Guild hall for the client.
- **Cull Five Feral Hogs at the Millfield Crofts** — active (Zug 80)
  - Aufgabe: Kill 5 feral hogs at the Millfield crofts in the Glassmere countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 5 feral hogs killed at the Millfield crofts in the Glassmere countryside.

## Auffälligkeiten

- Zug 23, Nachricht 45 (planner_repaired): the planner's first answer needed a repair
- Zug 28, Nachricht 55 (planner_repaired): the planner's first answer needed a repair
- Zug 59, Nachricht 117 (planner_repaired): the planner's first answer needed a repair
- Zug 63, Nachricht 125 (planner_repaired): the planner's first answer needed a repair
- Zug 64, Nachricht 127 (planner_repaired): the planner's first answer needed a repair
- Zug 68, Nachricht 135 (planner_repaired): the planner's first answer needed a repair
- Zug 69, Nachricht 137 (planner_repaired): the planner's first answer needed a repair
- Zug 73, Nachricht 145 (planner_repaired): the planner's first answer needed a repair
- Zug 74, Nachricht 147 (stat_words): the player spent Stat Points in words, not with #assign; nothing was assigned (for review: did the story tell them as done?)
- Spieler: 12× keine gültige JSON-Entscheidung (Züge 18, 22, 24, 25, 38, 39, 40, 45, 61, 62, 70, 81)
- Einrichtung: reload restored test chat "Avereth Live 20261210-212047Z-nt_p2_warrior_hud" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: schema 2, knowledge_source 1, world_rule 4, recover 1, ambient 2, offer 8, regard_evidence 2, guild_canon 1, thread_change 2, engine_owned_fact 2, pc_inventory 1, engine_booked 1, thread_source 1, regard_holder 1, attack_commitment 2, quest_count 1, anchor_value 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 12/96 Erstantworten ungültig (12.5 %); 12 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 81 | 8 | 1.4 s | 3.1 s | 14938 | 12800 | 146 | 46 | stop 81 | 0 |
| board | 4 | 1 | 8.0 s | 13.2 s | 3620 | 1536 | 1409 | 246 | stop 4 | 0 |
| narrator | 73 | 0 | 4.1 s | 8.7 s | 12856 | 9216 | 416 | 61 | stop 73 | 0 |
| extract | 73 | 0 | 2.3 s | 5.0 s | 11575 | 8960 | 258 | 124 | stop 73 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 25:09 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 10.0 s) | 0:32 min |
| 82 Züge, Spiel (Senden bis HUD nach der Extraktion) | 17:44 min — Median 12.7 s, p90 19.4 s, max 32.9 s |
| 82 Züge, Spieler-Entscheidung | 2:46 min — Median 1.6 s, 12 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:30 min / 0:33 min / 6:21 min / 3:40 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 15.0 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 10:00 min, 80 Züge ≈ 20:00 min (ohne Einrichtung) |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (374 Dateien, Größe und Zeit): unverändert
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
