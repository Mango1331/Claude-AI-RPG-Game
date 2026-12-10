# Avereth Live-Test 20261210-163033Z-nt_p2_rogue_hud

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** rogue (rogue.razor_cut, rogue.piercing_thrust) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_rogue_hud („Naturtest Phase 2: free campaign (Rogue) (Mechanik-Naturtest, HUD)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Rogue: a careful, practical adventurer who scouts first, haggles and watches every coin.
- **Züge:** 82 · **Dauer:** 40:12 min · **LLM-Aufrufe der Engine/des Erzählers:** 229
- **Beobachtete Abdeckung:** 15 unterschiedliche gebuchte Reiseziele · 4 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 7
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 5bbdab5e1cc4 (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8162, Start 14.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/M3-R-32043/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/M3-R-32043/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-163033Z-nt_p2_rogue_hud“, Seed 32043 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 82 | 164 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my base class. | Engine (Menü/Rückfrage) | creation_complete | Pick Rogue class | public roadside verge outside Alderwatch | 80/60 | 3.0 s |
| 2 | I pick Razor Cut and Piercing Thrust. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation with two Rogue starter skills | public roadside verge outside Alderwatch | 80/60 | 2.7 s |
| 3 | I head into Alderwatch and make my way to the Adventurers' Guild to register as a new member. | Erzähler | open_run_duration | Enter town and register at the Adventurers' Guild | Adventurers' Guild hall, Alderwatch | 80/60 | 14.0 s |
| 4 | "Alaric," I say, and pay the twenty gold to register. | Erzähler | open_run_duration | Register at the Guild for 20 gold | Adventurers' Guild hall, Alderwatch | 80/60 | 11.1 s |
| 5 | I walk over to the notice board and read the five notices pinned there. | Erzähler | open_run_duration | Read the Guild board for a novice contract | Adventurers' Guild hall, Alderwatch | 80/60 | 12.5 s |
| 6 | I take the Millpond ford wolf notice to the clerk and ask her to make it active for me. | Erzähler | open_run_duration | Accept the novice wolf contract and get it confirmed active | Adventurers' Guild hall, Alderwatch | 80/60 | 24.7 s |
| 7 | I leave the Guild and set out northwest along the road to Millpond ford, taking the notice slip with me. | Erzähler | open_run_duration | Travel to Millpond ford for the wolf contract | Millpond ford | 80/60 | 14.6 s |
| 8 | I follow the ford keeper to the yard and ask him to show me where the wolf has been working. | Erzähler | open_run_duration | Get directions to the wolf's hunting spot | Stone yard behind the wheelhouse | 80/60 | 18.8 s |
| 9 | I take the keeper up on his offer. "If your boy's free, I'd be glad to have him show me where the ewe dropped — that's where I'll start." | Erzähler | open_run_duration | Scout the kill site with the boy's guidance before hunting | Pasture where the ewe dropped | 80/60 | 17.0 s |
| 10 | I look over the carcass and the ground around it for tracks, scat or anything fresher than nine days. If nothing's been back recently, I ask… | Erzähler | open_run_duration | Scout the kill site, then set an ambush by the carcass | Pasture where the ewe dropped | 80/60 | 15.5 s |
| 11 | I settle carefully into the dry grass under the hawthorns, downwind of the carcass, and wait quietly for the wolf — watching the rise withou… | Erzähler | open_run_duration | Set the ambush and wait for the wolf | Pasture where the ewe dropped | 80/60 | 17.4 s |
| 12 | I burst from the grass and strike at the wolf while its head is down on the carcass. | Erzähler | open_run_duration | Ambush the feeding wolf: close and attack | Pasture where the ewe dropped | 80/60 | 14.9 s |
| 13 | I head back along the sheep track to Alderwatch and, on reaching the Adventurers' Guild hall, present the wolf kill and the Guild slip at th… | Erzähler | open_run_duration | Travel to Alderwatch and turn in the wolf cull contract | Adventurers' Guild hall, Alderwatch | 80/60 | 11.3 s |
| 14 | I spend my 5 free stat points on my speed and cunning: #assign AGI 3 WIL 2 | Erzähler | open_run_duration | Assign free stat points after leveling | Adventurers' Guild hall, Alderwatch | 80/60 | 10.3 s |
| 15 | #status | System (Befehl) | open_run_duration | Confirm the stat points were spent and check my sheet before taking new work | Adventurers' Guild hall, Alderwatch | 80/60 | 2.9 s |
| 16 | #assign AGI 3 WIL 2 | System (Befehl) | open_run_duration | Actually spend the 5 free stat points — status still shows them unspent | Adventurers' Guild hall, Alderwatch | 80/60 | 3.0 s |
| 17 | "Wolves out in the hedgerows, three of them — that suits me. What can you teach me before I go looking?" | Erzähler | open_run_duration | Take the veteran up on her offer and hear what she teaches | Adventurers' Guild hall, Alderwatch | 80/60 | 14.3 s |
| 18 | "Then take me up on that, Sera — a second blade for the day sounds fair." I ask the clerk to register the three-wolf hedgerow contract in my… | Erzähler | open_run_duration | Accept Sera's company and register the hedgerow wolf contract | Adventurers' Guild hall, Alderwatch | 80/60 | 20.0 s |
| 19 | I pocket the slip, check my blade, and head out the east gate with Sera toward the two-lane by the millstone track, watching the hedgerow li… | Erzähler | open_run_duration | Travel east with Sera to hunt the hedgerow wolves | Alderwatch countryside | 80/63 | 14.1 s |
| 20 | I follow Sera's read: take the man at the fold's leave to stand watch near his pens, then set an ambush downwind of the gap in the open stub… | Erzähler | open_run_duration | Hunt the denning wolves at the hedge gap | Alderwatch countryside | 80/63 | 11.4 s |
| 21 | I burst from the stubble and drive my dagger at the lead wolf's flank before it can turn to the hedge. | Erzähler | open_run_duration | Ambush strike on the lead wolf | Alderwatch countryside | 58/63 | 9.7 s |
| 22 | I strike at Wolf B with a Piercing Thrust. | Erzähler | open_run_duration | Attack Wolf B with Piercing Thrust while both wolves are engaged | Alderwatch countryside | 52/63 | 11.1 s |
| 23 | I take Sera's advice, sit and bind my wounds, then head back to the Guild hall with her to turn in the contract and the three pelts. | Erzähler | open_run_duration | Turn in the wolf cull contract at the Guild | Adventurers' Guild hall, Alderwatch | 52/66 | 14.4 s |
| 24 | I ask the clerk for the healer's services two doors down, then look for a cheap room for the night nearby. | Erzähler | open_run_duration | Get the leg treated and find lodging | Adventurers' Guild hall, Alderwatch | 52/66 | 19.8 s |
| 25 | I head two doors down to the blue door with the ivy and pay Master Hesen three gold for stitching and a salve on my leg. | Erzähler | open_run_duration | Get wounds treated at the healer | Healer two doors down from the Guild hall | 52/67 | 18.4 s |
| 26 | I take the note from Hesen's counter, then head to the Broken Cart and take a two-gold room if one is offered, to sleep until morning. | Erzähler | open_run_duration | Get lodging and rest overnight | the Broken Cart | 52/68 | 57.1 s |
| 27 | I lay two gold on the counter for the room and hot supper, then take the third door on the left and sleep until morning. | Erzähler | open_run_duration | Book the cheap room and rest overnight | the room, third door on the left | 90/68 | 14.2 s |
| 28 | I eat the porridge, head out to the west road stretch where Sera said she'd be gathering a party, and look for her there. | Erzähler | open_run_duration | Find Sera and join her party | the room, third door on the left | 90/68 | 17.7 s |
| 29 | #assign WIL 2 DEX 2 VIT 1 | System (Befehl) | open_run_duration | Spend the five free stat points as a practical scout | the room, third door on the left | 90/68 | 3.3 s |
| 30 | #assign WIL 2 AGI 2 VIT 1 | System (Befehl) | open_run_duration | Spend five stat points with correct stat names, then head out to find Sera | the room, third door on the left | 90/68 | 3.0 s |
| 31 | I eat the porridge, take Hesen's note, and head out through the western gates to the west road to find Sera. | Erzähler | open_run_duration | Find Sera on the west road and join her party | Alderwatch countryside | 90/71 | 10.9 s |
| 32 | Since Sera isn't here yet, I wait by the hedge gap where the wolf sign is, keeping an eye on the road west for her party. | Erzähler | open_run_duration | Wait for Sera's party at the ambush stretch while scouting the wolf sign | Alderwatch countryside | 90/71 | 9.2 s |
| 33 | I follow the freshest wolf tracks along the hedge bottom westward, scouting quietly to find where the pack is working now. | Erzähler | open_run_duration | Track the wolves to their current ground | Alderwatch countryside | 90/71 | 10.4 s |
| 34 | I scout quietly along the hollow's rim from downwind, staying in cover, just to count the wolves and their den without getting close. | Erzähler | open_run_duration | Scout the den from cover | Alderwatch countryside | 90/71 | 7.3 s |
| 35 | I ease into the hollow along the stream, keeping low and quiet, ready to back out if I see more wolves than I can handle. | Erzähler | open_run_duration | Scout the den from inside cautiously, alone | Wooded hollow beyond the drained pasture | 90/72 | 10.3 s |
| 36 | I back out along the stream the way I came and return to the west road. Four wolves at the den is more than I can handle alone, so I'll come… | Erzähler | open_run_duration | Withdraw from the wolf den and prepare for the night; wait for Sera's party | the west road | 90/73 | 8.3 s |
| 37 | I head back east along the west road to Alderwatch, and once through the gates I look for a cheap tavern with a meal and a room for the nigh… | Erzähler | open_run_duration | Return to Alderwatch for food and lodging before Sera's party meets in the morning | the Broken Cart | 90/76 | 88.6 s |
| 38 | Stew, bread and the corner room at the back, Marta — 21 gold for the lot? | Erzähler | open_run_duration | Accept meal and lodging at the named price | the Broken Cart | 90/76 | 24.5 s |
| 39 | Here's the 21 gold, Marta — stew, bread, the corner room and the porridge as you named it. I count it onto the counter. | Erzähler | open_run_duration | Pay the confirmed inn price of 21 gold | the Broken Cart | 90/76 | 17.9 s |
| 40 | Marta, that suits me — here are the two gold for stew, bread, the corner room and the porridge. I count the two coins onto the counter. | Erzähler | open_run_duration | Pay the corrected 2 gold inn price | the Broken Cart | 90/76 | 9.9 s |
| 41 | I take the bench by the fire for a while, then head up to the corner room and turn in for the night. | Erzähler | open_run_duration | Rest at the inn before meeting Sera in the morning | the room, third door on the left | 95/76 | 15.8 s |
| 42 | I eat the porridge and bread quickly, then take my gear down and head out to the west road to look for Sera's party arriving from the west. | Erzähler | open_run_duration | Meet Sera's party on the west road for the wolf cull | the west road | 95/76 | 12.2 s |
| 43 | I raise a hand and call out, "Sera! Over here — Alaric, from the hedgerow work. Are you gathering for that wolf cull?" | Erzähler | open_run_duration | Greet Sera and join the party on the road | the west road | 95/76 | 25.4 s |
| 44 | "Walking with you suits me, Sera — equal shares, same as before. And if the job's grown to more than three wolves, the pay should too. What'… | Erzähler | open_run_duration | Join Sera's party for the wolf cull and settle terms | the west road | 95/76 | 20.4 s |
| 45 | "Sixty a head, equal shares, gear and pelts with whoever drops them — that suits me plain, Sera. And if it's Dannet's big one, we ask eighty… | Erzähler | open_run_duration | Confirm terms and march toward the ford country | the west road | 95/76 | 69.6 s |
| 46 | "Short version, Sera: registered novice, did the hedgerow cull, got fed and a room at Marta's inn, and here I am — so what's the plan when w… | Erzähler | open_run_duration | Answer Sera and ask about the approach to Dannet's fold | the west road | 95/76 | 24.1 s |
| 47 | "Two things worth saying: that smoke — I'd like a look at it once we've seen Dannet, and I'd rather we walk the last stretch spread out a li… | Erzähler | open_run_duration | Answer Sera, flag the smoke, head for Dannet's gate | Millpond ford | 95/76 | 16.4 s |
| 48 | "Now's the time for that look, Sera — let's cross over to the burn pile while nobody's watching, then go to the gate. | Erzähler | open_run_duration | Inspect the burn pile before approaching Dannet's gate | Dannet's fold | 95/76 | 23.6 s |
| 49 | "Alaric — hired as the sixth, through the Guild road, and Sera will vouch for me. We burned your dead ewe's neighbour for a look before we k… | Erzähler | open_run_duration | Answer Dannet at the gate and share the burn-pile findings | Dannet's fold | 95/76 | 13.0 s |
| 50 | "Terms, Dannet: sixty gold a head, equal shares, gear and pelts to whoever drops them — and if it's your big one, we ask eighty before anyon… | Erzähler | open_run_duration | State the agreed terms to Dannet | Dannet's fold | 95/76 | 21.0 s |
| 51 | "Agreed, Dannet — watch short of the pens, in view, nobody over the wall. We'll stand your watch tonight and mind the half-ear before any ei… | Erzähler | open_run_duration | Seal the watch terms with Dannet | Dannet's fold | 95/76 | 29.4 s |
| 52 | I ask Bramm to show me the shape of the half-ear's tracks before dark, so any of us can call the eighty honestly. | Erzähler | open_run_duration | Prepare for the night watch | Dannet's fold | 95/76 | 53.8 s |
| 53 | I take the daylight hours before the watch to walk the river track a little way below the fold, staying in view of the wall and short of the… | Erzähler | open_run_duration | Scout the boot-print lead before the night watch | the river track below the fold | 95/76 | 18.2 s |
| 54 | I head back up to the fold, eat with the others and rest through the afternoon so I'm fresh for the night watch on the track side. | Erzähler | open_run_duration | Rest before the night watch | Dannet's fold | 95/76 | 15.4 s |
| 55 | I take my post on the track side for the night watch, keeping in view of the wall and short of the pens, eyes on the river track shadows. | Erzähler | open_run_duration | Stand the night watch at the track side | Dannet's fold | 95/76 | 13.0 s |
| 56 | I keep the watch through the night, quiet, eyes on the track. | Erzähler | open_run_duration | Continue the night watch | Dannet's fold | 95/76 | 12.3 s |
| 57 | I go with Bramm to look at the half-ear's prints in the morning light, taking note of the track toward the water and the pens. | Erzähler | open_run_duration | Examine the wolf tracks at first light | Dannet's fold | 95/76 | 13.8 s |
| 58 | I go with Bramm and report the half-ear's tracks to Dannet and Sera — it walked his wall in the night, unhurried, and turned downstream. | Erzähler | open_run_duration | Report the night's find to Dannet and Sera | Dannet's fold | 95/76 | 12.9 s |
| 59 | I ask Liva the total price for the four eggs and the last of the bread, then eat and get ready to head downstream. | Erzähler | open_run_duration | Confirm breakfast price, then plan the den search | Dannet's fold | 95/76 | 13.6 s |
| 60 | I take the lead downstream with Sera and Bramm, searching the wet gravel past the alders for where the trail picks up again. | Erzähler | open_run_duration | Track the half-ear's den downstream | wolf den under the broken shelf | 95/76 | 108.0 s |
| 61 | I ease up the slope to peek under the shelf from the side, checking the fresh sign before deciding whether to wait or crawl in. | Erzähler | open_run_duration | Scout the wolf den carefully before committing | wolf den under the broken shelf | 95/76 | 27.9 s |
| 62 | I tell Sera and Bramm to wait for it here: we set up downwind of the den mouth, out of its line in, and let it walk in to us rather than cra… | Erzähler |  | Set a daylight ambush at the den mouth instead of entering it | wolf den under the broken shelf | 95/76 | 12.9 s |
| 63 | I draw on the wolf where it stands — blades out, closing on it before it bolts. | Erzähler | open_run_duration | Engage the Old Grey Wolf directly at the den mouth | wolf den under the broken shelf | 89/76 | 18.8 s |
| 64 | "Haul him back to Dannet's — let the fold see what's been eating their lambs before we put a blade in him." I help load the carcass on the m… | Erzähler | open_run_duration | Take the carcass back to Dannet's before skinning, keep the deal honest | Dannet's fold | 89/76 | 37.6 s |
| 65 | "That's him — eighty as agreed before skinning. Deal is a deal, Dannet." | Erzähler | open_run_duration | Collect the confirmed eighty-gold payment for the big wolf, keep the deal honest | Dannet's fold | 89/76 | 34.9 s |
| 66 | Agreed? Agreed — eighty at first light, before the knife touches him. Let your dog have his smell now, and take the gate a hand wider: what'… | Erzähler | open_run_duration | Confirm the watch terms, grant the dog's smell, and get a binding price for the offered me… | Dannet's fold | 89/76 | 35.0 s |
| 67 | First light it is — I'll watch the count. | Erzähler |  |  | Dannet's fold | 89/76 | 26.5 s |
| 68 | #pay dec.pay.t63.r1 | System (Befehl) | open_run_duration | Accept Dannet's counted 80 gold for the wolf | Dannet's fold | 89/76 | 4.0 s |
| 69 | "Vess, you'll hear it from me: I dropped him, so the pelt's mine by our word — but that eighty was Dannet's bounty for his dead ewes, not ou… | Erzähler | open_run_duration | Settle the purse question honestly and plan to sell the pelt | Dannet's fold | 89/76 | 54.2 s |
| 70 | I take Dannet's slip with a nod. "We're for the market town — the furrier first, then the Guild to turn in our wolf count. Sera, Vess, Bramm… | Erzähler | open_run_duration | Head south with the party toward the market town with the pelt and slip | Dannet's fold | 89/76 | 20.7 s |
| 71 | We watch the otter a moment, then move on — south along the river road toward the market town, planning to reach Fenner's road-station by ev… | Erzähler | open_run_duration | Continue the journey south toward the market town | Millpond ford | 89/76 | 18.6 s |
| 72 | "We scout before we commit. Sera, lead us upstream — I'll walk the bank ahead and check the ford's bottom and crossing before the mule sets … | Erzähler | open_run_duration | Scout the upstream ford as a crossing option | Millpond ford | 89/76 | 12.4 s |
| 73 | Lead on upstream, Sera — the four of us and the mule walk the creek bank toward your remembered ford, and I'll check the crossing when we re… | Erzähler | open_run_duration | Move to the upstream ford first, then assess it | Millpond ford | 89/76 | 15.2 s |
| 74 | I ready my blades and step up beside Sera to face the lead wolf. | Erzähler | open_run_duration | Open combat with the starved wolves | Millpond ford | 89/76 | 11.8 s |
| 75 | I strike at Starved Wolf A with my blades. | Erzähler | open_run_duration | Fight the starving wolves | Millpond ford | 77/76 | 13.1 s |
| 76 | I press the attack on Starved Wolf B with a Piercing Thrust. | Erzähler | open_run_duration | Finish the last wolf before it can do more harm | Millpond ford | 77/76 | 10.9 s |
| 77 | I spend my level points on agility and vitality, then check the wounded leg before we move on. | Erzähler | open_run_duration | Level up and address wounds before travel | Millpond ford | 77/76 | 11.6 s |
| 78 | #assign AGI 3 VIT 2 | System (Befehl) | open_run_duration | Spend the 5 free stat points | Millpond ford | 77/76 | 3.8 s |
| 79 | I wade to the creek above the ford, wash the wound clean, wrap it tight with the linen and rub in some of the salve. | Erzähler | open_run_duration | Treat the leg wound | Millpond ford | 77/76 | 10.1 s |
| 80 | I get to my feet, test the leg a few steps, and start upstream with the others toward the ford, taking the pace my knee allows. | Erzähler | open_run_duration | Continue the journey toward the ford | ford upstream on the side creek | 77/76 | 10.5 s |
| 81 | I say to Sera, "Let me scout the crossing first — I'll wade it and check the stones before we bring the mule." | Erzähler | open_run_duration | Scout the ford before crossing with the mule | ford upstream on the side creek | 77/76 | 75.0 s |
| 82 | I turn toward the stopped footsteps on the dark track, hand on my blade, and wait quietly to see who or what shows itself before anyone cros… | Erzähler | open_run_duration | Investigate the mysterious footsteps before the mule crossing | ford upstream on the side creek | 77/76 | 13.5 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 2 (notiert vor Zug 3): Character creation complete; starting stats and gear confirmed by System.
- zu Zug 3 (notiert vor Zug 4): World takeover incomplete warning; Warenangebot (1) — likely the registration fee as a payment card.
- zu Zug 5 (notiert vor Zug 6): Board shows 'Annehmen' buttons per notice; will verify ACTIVE status before travelling.
- zu Zug 9 (notiert vor Zug 10): World takeover incomplete warning again; contract tracked as 0/1 with 'killed in his fights' wording.
- zu Zug 11 (notiert vor Zug 12): HUD draft had move:closer already set; adding it explicitly with the attack.
- zu Zug 12 (notiert vor Zug 13): The river and Millpond went silent and invisible for ten breaths — an unexplained glitch noted.
- zu Zug 13 (notiert vor Zug 14): Level 2, 60 gold, contract turned in successfully despite a 'WORLD TAKEOVER INCOMPLETE' status note.
- zu Zug 14 (notiert vor Zug 15): Status bar still shows 5 free points though the assign was narrated — checking for a stale HUD.
- zu Zug 15 (notiert vor Zug 16): The #assign from turn 14 was only narrated, never confirmed; status bar still shows 5 free points.
- zu Zug 20 (notiert vor Zug 21): HUD shows no combat action keys in the draft — only tabs; will re-check next reply.
- zu Zug 22 (notiert vor Zug 23): HUD HP 52/90 vs engine 52/85 mismatch; contract marked READY for turn-in.
- zu Zug 23 (notiert vor Zug 24): HUD shows HP 52/90 but engine says 52/85; five free stat points still unspent.
- zu Zug 26 (notiert vor Zug 27): Engine refused sleep last turn because no room was booked; paying the innkeeper directly now. Hesen's note taken from the counter.
- zu Zug 27 (notiert vor Zug 28): HP restored to 90/90 overnight; still 5 free stat points unspent, will assign soon.
- zu Zug 32 (notiert vor Zug 33): Lead says Sera's party comes up the west road — find her tomorrow if I work this stretch again; two hours of waiting produced no new sign.
- zu Zug 34 (notiert vor Zug 35): Lead says Sera's party comes up the west road tomorrow; entering a den of four wolves alone is a real risk.
- zu Zug 35 (notiert vor Zug 36): Den confirmed empty at midday with sign of four wolves; run leads up the slope out of sight. Lead repeats: Sera's party comes up the west road tomorrow.
- zu Zug 37 (notiert vor Zug 38): Innkeeper named prices: stew and bread 6, room 15; total 21 of 98 gold.
- zu Zug 38 (notiert vor Zug 39): Engine keeps flagging PRICE OPEN until a binding total is accepted; narrator has now named 21 explicitly.
- zu Zug 39 (notiert vor Zug 40): Engine flagged OVERREACH on the 21-gold payment; narrator corrected the price to 2 gold, so I accept that total explicitly. Status still shows 98 gold, confirming nothing was paid yet.
- zu Zug 40 (notiert vor Zug 41): Payment of 2 gold finally accepted. Morning goal: find Sera's party on the west road for the wolf cull.
- zu Zug 42 (notiert vor Zug 43): Party counts Sera plus five others; engine lists only Sera and the mule as present. Sera's HP shows 90/95, not full.
- zu Zug 46 (notiert vor Zug 47): Engine goals still show the old hedgerow cull; the wolf-cull deal is only a promise so far.
- zu Zug 48 (notiert vor Zug 49): HUD shows only Sera and Dannet present; engine goal still lists the old hedgerow cull, not this wolf deal.
- zu Zug 49 (notiert vor Zug 50): Two 'WORLD TAKEOVER INCOMPLETE' notices in a row; proceeding on the narrator's standing results.
- zu Zug 50 (notiert vor Zug 51): Dannet accepted sixty a head; big-one eighty hinges on the half-ear track ID. Engine goal still shows the old hedgerow cull.
- zu Zug 51 (notiert vor Zug 52): HUD goal still shows the old hedgerow cull, not the wolf-watch deal; boot-print lead unresolved.
- zu Zug 54 (notiert vor Zug 55): WORLD TAKEOVER INCOMPLETE notice again; proceeding on the standing results. Daylight search for the small man's turn-off failed.
- zu Zug 56 (notiert vor Zug 57): HUD still shows Day 3, 22:00 night despite the narrated dawn; watch result not engine-confirmed.
- zu Zug 57 (notiert vor Zug 58): HUD still shows Day 3, 22:25 night despite narrated dawn; watch and track-search results came through as engine results, so proceeding on those.
- zu Zug 58 (notiert vor Zug 59): HUD clock still stuck at Day 3, 22:25 night despite narrated dawn; engine results keep coming through regardless.
- zu Zug 62 (notiert vor Zug 63): Combat scene is active but combat hasn't started in the HUD; opening it and targeting the wolf.
- zu Zug 64 (notiert vor Zug 65): Engine reported a partial world takeover; latest system results stand, HUD still at Dannet's fold past midnight.
- zu Zug 70 (notiert vor Zug 71): HUD still reads Day 4, 00:05 at Dannet's fold while narration has us on the morning road south — narration and HUD disagree on time/place. HUD atmo controls show German labels and no media files found (atmo:list says none).
- zu Zug 71 (notiert vor Zug 72): HUD time/location is stale (Day 4, 00:35, Millpond ford) while narration has us mid-morning south on the river road; latest ENGINE RESULT also showed a partial takeover. Named 'Tam' in a lead though I'm Alaric — possibly the game's internal name for my character.
- zu Zug 72 (notiert vor Zug 73): Last action refused as 'needs step 1' — likely it tried to bundle travel and scouting; split into walking there first.
- zu Zug 73 (notiert vor Zug 74): Last turn's empty message confirms combat-start must be opened before attack controls work.
- zu Zug 74 (notiert vor Zug 75): Combat controls are now live; Wolf A is ENGAGED, B and C still SHORT in cover.
- zu Zug 77 (notiert vor Zug 78): The status bar shows 5 free points; the previous #assign result only confirmed received bandage and salve, so spending may still be pending.
- zu Zug 81 (notiert vor Zug 82): The footsteps stopped and the track is empty; the small night-walker is a known mystery figure, not a confirmed threat.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t12 | 12 | 1 | – | nein | 1 | gewonnen, 75 XP |
| enc.t19 | 21 | 3 | – | nein | 3 | gewonnen, 150 XP |
| enc.t59 | 63 | 1 | – | nein | 1 | gewonnen, 30 XP |
| enc.t70 | 75 | 3 | – | nein | 3 | gewonnen, 90 XP |

## Quests

- **Cull one wolf at Millpond ford** — active (Zug 6) → completed (Zug 13), READY
  - Aufgabe: Kill 1 wolf at Millpond ford. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 wolf killed at Millpond ford.
- **Cull Three Wolves in the Countryside Hedgerows** — active (Zug 18) → completed (Zug 23), READY
  - Aufgabe: Kill 3 wolves at Alderwatch countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 wolves killed at Alderwatch countryside.

## Auffälligkeiten

- Zug 14, Nachricht 27 (stat_words): the player spent Stat Points in words, not with #assign; nothing was assigned (for review: did the story tell them as done?)
- Zug 23, Nachricht 45 (planner_repaired): the planner's first answer needed a repair
- Zug 26, Nachricht 51 (planner_repaired): the planner's first answer needed a repair
- Zug 27, Nachricht 53 (planner_repaired): the planner's first answer needed a repair
- Zug 65, Nachricht 129 (planner_repaired): the planner's first answer needed a repair
- Zug 66, Nachricht 131 (planner_repaired): the planner's first answer needed a repair
- Zug 77, Nachricht 153 (stat_words): the player spent Stat Points in words, not with #assign; nothing was assigned (for review: did the story tell them as done?)
- Spieler: 14× keine gültige JSON-Entscheidung (Züge 13, 18, 26, 34, 46, 50, 53, 61, 65, 66, 69, 70, 79)
- Einrichtung: reload restored test chat "Avereth Live 20261210-163033Z-nt_p2_rogue_hud" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 1 Chat-Completion-Aufruf(e) ohne Engine-Block und ohne Engine-Rolle (Nr. 42): hat SillyTavern den Engine-Block weggekürzt (Kontextgröße) oder lief eine fremde Generierung?

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: schema 20, engine_owned_fact 2, ambient 6, regard_holder 1, world_rule 6, thread_source 1, time_authority 8, pc_decision 1, pc_inventory 3, regard_evidence 8, party_decision 9, anchor_first_contact 5, thread_change 8, offer 7, plan_evidence 2, anchor_scope 2, engine_recovery 1, anchor_value 2, attack_commitment 7, engine_owned_combat 1, recover 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 13/91 Erstantworten ungültig (14.3 %); 14 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 79 | 5 | 1.3 s | 4.4 s | 14663 | 12800 | 164 | 73 | stop 79 | 0 |
| board | 1 | 0 | 5.3 s | 5.3 s | 3328 | 0 | 1083 | 40 | stop 1 | 0 |
| narrator | 74 | 0 | 4.3 s | 14.3 s | 13675 | 9216 | 569 | 84 | stop 74 | 0 |
| extract | 74 | 0 | 3.3 s | 15.9 s | 11399 | 8960 | 530 | 293 | stop 74 | 0 |
| other | 1 | 0 | 0.6 s | 0.6 s | 269 | 0 | 36 | 9 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 40:12 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 14.0 s) | 0:37 min |
| 82 Züge, Spiel (Senden bis HUD nach der Extraktion) | 27:10 min — Median 14.3 s, p90 35.0 s, max 108.0 s |
| 82 Züge, Spieler-Entscheidung | 8:15 min — Median 1.4 s, 14 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 4:08 min / 0:05 min / 8:29 min / 9:25 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 25.9 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 17:17 min, 80 Züge ≈ 34:33 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spieler | 53 | – | 110.3 s | 1.4 s |
| Spieler | 51 | – | 76.6 s | 1.4 s |
| Spieler | 9 | – | 41.3 s | 1.4 s |
| Spiel | 60 | – | 108.0 s | 14.3 s |
| Spiel | 37 | – | 88.6 s | 14.3 s |
| Spiel | 81 | – | 75.0 s | 14.3 s |
| Provider plan | 81 | 224 | 61.7 s | 1.3 s |
| Provider extract | 60 | 167 | 86.0 s | 3.3 s |
| Provider extract | 45 | 122 | 52.4 s | 3.3 s |
| Provider extract | 37 | 98 | 44.2 s | 3.3 s |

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
