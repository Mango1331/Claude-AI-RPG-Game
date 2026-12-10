# Avereth Live-Test 20261210-041603Z-nt_p2_warrior

## Kurzfassung

- **Ergebnis:** planner_failed — turn 78: the semantic Planner failed before story generation (commands[0] (move): sprint must be true or null)
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_warrior („Naturtest Phase 2: free campaign (Warrior)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Warrior: a straightforward fighter who likes clear jobs, fair pay and good gear.
- **Züge:** 78 · **Dauer:** 32:33 min · **LLM-Aufrufe der Engine/des Erzählers:** 229
- **Beobachtete Abdeckung:** 7 unterschiedliche gebuchte Reiseziele · 2 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 1 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 10
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 2d7332eae05d (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8182, Start 12.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/P2-K13-W-24063/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/P2-K13-W-24063/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 46 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-041603Z-nt_p2_warrior“, Seed 24063 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose the Warrior base class. | Engine (Menü/Rückfrage) | creation_complete | Pick Warrior class in the creation menu | public roadside verge outside Alderwatch | 80/60 | 2.9 s |
| 2 | I pick Heavy Slash and Guard as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation with two legal Warrior skills | public roadside verge outside Alderwatch | 85/60 | 2.7 s |
| 3 | I shoulder my longsword and walk to the Adventurers' Guild in Alderwatch, then ask at the counter about registering as a new adventurer. | Erzähler | open_run_duration | Travel to Alderwatch and start Guild registration | Adventurers' Guild hall, Alderwatch | 85/60 | 23.6 s |
| 4 | I pay the twenty gold and sign the ledger line. | Erzähler | open_run_duration | Complete Guild registration | Adventurers' Guild hall, Alderwatch | 85/60 | 11.1 s |
| 5 | I walk over to the novice board and read the five notices posted there. | Erzähler | open_run_duration | Inspect available novice contracts | Adventurers' Guild hall, Alderwatch | 85/60 | 9.8 s |
| 6 | "The Henhouse Lynx contract, please — stamp it for me." I check its details on the board first. | Erzähler | open_run_duration | Take a novice-suitable quest | Adventurers' Guild hall, Alderwatch | 85/60 | 10.9 s |
| 7 | I leave the Guild and head through the south gate to the Verge, looking for Maren's yard — the third from the crossroads, with the white gat… | Erzähler | open_run_duration | Travel to the Verge and talk to Goodwife Maren about the lynx | smallhold with the white gate post | 85/60 | 18.5 s |
| 8 | "I'm here for the lynx. Show me that fresh print at the henhouse step, and tell me — does it ever come back to the same yard twice in a row?… | Erzähler | open_run_duration | Get tracking details from Maren | smallhold with the white gate post | 85/60 | 10.4 s |
| 9 | I take the dead hen for tracking or bait, then ask Maren, "Point me to the Hollis place, and is Tam Swale about? I'd like to hear where his … | Erzähler | open_run_duration | Gather lynx trail info and loot the carcass | smallhold with the white gate post | 85/60 | 9.6 s |
| 10 | I carry the dead hen down the road to Tam Swale's place — third yard back toward the crossroads, brick ends and a millstone by the gate — an… | Erzähler | open_run_duration | Interview Tam Swale about the lynx | Tam Swale's place | 85/60 | 13.2 s |
| 11 | I ask Swale, "It'll hit the Hollis place next by that count — will you sit the lane with me tonight past midnight? Two lamps beat one." | Erzähler |  | Recruit Swale for a night ambush in the hedgerow lane | Tam Swale's place | 85/60 | 10.6 s |
| 12 | I shake his hand. "Alaric. I'll be back at dusk." I use the hours until then to check the Hollis yard and its henhouse for fresh prints, the… | Erzähler | open_run_duration | Agree on the night watch and scout Hollis's yard meanwhile | the Hollis place | 85/60 | 13.3 s |
| 13 | I knock at the Hollis door and tell the woman inside about the fresh prints and tonight's watch, then head to eat. | Erzähler | open_run_duration | Inform Hollis and wait for dusk | the Hollis place | 85/60 | 14.9 s |
| 14 | I check my gear over with #equipment, then return to Swale's hedge gap at dusk as agreed. | Erzähler | open_run_duration | Prepare for the night watch and report to Swale at dusk | the Hollis place | 85/60 | 14.0 s |
| 15 | I pick up the dead hen and return to Tam Swale's hedge gap at dusk as agreed, taking the dark side of the lane for the night watch. | Erzähler | open_run_duration | Keep the appointment with Swale for the night ambush | Tam Swale's place | 85/60 | 10.9 s |
| 16 | "Nothing crossed on my side all night," I say to Swale as the lamp dies. "Did you see or hear anything? If not, we move the hen bait closer … | Erzähler | open_run_duration | Debrief the watch with Swale and plan a second night closer to the coop | Tam Swale's place | 85/60 | 10.9 s |
| 17 | "That suits me — you carry the hen and set it where I judge near the coop. I'll take the first position with the lamp at her gatepost, and i… | Erzähler | open_run_duration | Agree to Swale's terms and move the bait and lamp to the Hollis yard for tonight's watch | Tam Swale's place | 85/60 | 20.0 s |
| 18 | I settle in at the gatepost with the lantern, keeping still and watching the worn path for the whole night. | Erzähler | open_run_duration | Keep the ambush watch at the Hollis coop | Tam Swale's place | 85/60 | 11.5 s |
| 19 | "It came twice and circled the hen, but wouldn't approach while the lantern burned," I say to Swale and the farmwife at dawn. "Tomorrow nigh… | Erzähler | open_run_duration | Debrief the watch and propose a new tactic for the next night | Tam Swale's place | 85/60 | 16.1 s |
| 20 | "First this mark troubles me," I say to Swale. "Do you know anyone who might paint a sign like that on a man's gate — a tinker, a peddler, a… | Erzähler | open_run_duration | Investigate the fresh mark on the Hollis gatepost with Swale | Tam Swale's place | 85/60 | 11.8 s |
| 21 | "That contract's mine and Swale's," I say to the gray-coated man. "Two nights of watching on this cat already. Why does a dealer in furs com… | Erzähler | open_run_duration | Confront the arriving guildsmen and question their claim on the lynx contract | Tam Swale's place | 85/60 | 19.0 s |
| 22 | "A shared kill and a shared watch, then," I say to the gray-coated man. "You and your partner join us at the channel tonight — and between u… | Engine (Menü/Rückfrage) | open_run_duration | Accept the share offer and prepare a combined watch, probing who posted the notice | Tam Swale's place | 85/60 | 4.2 s |
| 23 | "Who pays the reward, though?" I ask the guildsman. "And while we've the day — let's see that notice or the contract paper you carry." | Erzähler | open_run_duration | Learn who posted the reward and see the guildsman's paperwork before tonight's shared watc… | Tam Swale's place | 85/60 | 10.4 s |
| 24 | I set my shoulder to the fallen elm with the two guildsmen, helping to shift it clear of the footway planks. | Erzähler | open_run_duration | Clear the blocked stream crossing toward Alderwatch | Tam Swale's place | 85/60 | 9.4 s |
| 25 | "Let's use your cord and a lever — the splintered rail or a stout branch makes a lever against the root butt," I say to the younger guildsma… | Erzähler | open_run_duration | Shift the fallen elm using rope leverage instead of raw strength | Tam Swale's place | 85/60 | 12.2 s |
| 26 | "The crossing's clear and the day's ours," I say. "Let's set the watch positions before dark — I'll take the channel by the coop tonight. Fi… | Erzähler | open_run_duration | Verify the bounty at the Alderwatch branch and prepare the night watch | Tam Swale's place | 85/60 | 14.9 s |
| 27 | I follow the older guildsman down the lane toward Alderwatch, keeping an eye on the hedge line as we walk, and on arrival I ask him to show … | Erzähler | open_run_duration | Travel to Alderwatch with the guildsman and verify the lynx bounty at the branch board | Alderwatch | 85/60 | 17.4 s |
| 28 | I turn to the clerk. "I'll take the Henhouse Lynx contract — forty gold, the cull. Please put it in my name and mark it active." | Erzähler | open_run_duration | Accept the lynx bounty at the Guild desk and confirm it is active | Alderwatch | 85/60 | 15.2 s |
| 29 | "I'd take your help tonight at a fair share — a man who knows where it drinks is worth it. Let's settle terms and positions, then I'll see t… | Erzähler | open_run_duration | Accept the older guildsman's offer of help for tonight's watch and agree a share | Alderwatch | 85/60 | 32.7 s |
| 30 | "The forty buys the cat dead, Corr — that's the Guild's way, not mine to hand over at this counter," I say. "But when it's done, I'll walk o… | Erzähler | open_run_duration | Defuse the drover and offer a fair follow-up at the farm without pledging the bounty | Alderwatch | 85/60 | 17.0 s |
| 31 | "Mendel's first, then," I say, walking with him to the well. At the store I ask for lamp oil, a stub of cord and whatever a night watch in t… | Erzähler | open_run_duration | Gear up at Mendel's for tonight's watch | Mendel's general store | 85/60 | 25.5 s |
| 32 | I'll take the lamp oil, the cord stub and the lantern — nine gold for the three. | Engine (Menü/Rückfrage) |  | Buy watch gear at Mendel's | Mendel's general store | 85/60 | 11.7 s |
| 33 | I buy from Mendel: the quart of lamp oil at two gold, the three-pace hemp cord stub at one gold, and the flat horn lantern at six gold — nin… | Erzähler | open_run_duration | Clarify and complete the purchase at Mendel's | Mendel's general store | 85/60 | 21.3 s |
| 34 | I take the hand-warner and the blanket too, Mendel — seven gold more for those two. | Erzähler | open_run_duration | Buy the hand-warner and blanket at Mendel's | Mendel's general store | 85/60 | 13.5 s |
| 35 | I take the paw print clue and tell the guildsman: "Let's walk Wilkins' farm before dusk and see where the cat's been coming in — I'd rather … | Erzähler | open_run_duration | Examine the lynx trail at daylight and prep for the night watch | Mendel's general store | 85/60 | 11.9 s |
| 36 | "The word's said — off to Wilkins' farm by the mill road, then," I say, and walk out with the guildsman for the south stretch. | Erzähler | open_run_duration | Travel to Wilkins' farm with the guildsman to scout the lynx's approach by daylight | Wilkins' farm | 85/60 | 12.3 s |
| 37 | "We are," I say. "Show me the loose wire and the sill where it sits, and I'll set my snares at both ways in before we hide up for the night.… | Erzähler | open_run_duration | Set the snare line at the coop with Wilkins | Wilkins' farm | 85/60 | 19.8 s |
| 38 | #skills | System (Befehl) | open_run_duration | Check what snare or trapping craft I actually know before rigging the coop gap | Wilkins' farm | 85/60 | 3.1 s |
| 39 | Since I have no snaring craft, I tell Wilkins and the guildsman: "No snare from me — I'll sit up tonight by that sill instead, lantern shutt… | Erzähler | open_run_duration | Set up the night ambush instead of a snare, per Wilkins' terms | Wilkins' farm | 85/60 | 16.3 s |
| 40 | I take the tawny hair tuft from the coop wire, then tell the guildsman: "We eat at midday and you keep the watch clock — I'll sleep a few ho… | Erzähler | open_run_duration | Collect the clue and prep for the night watch | Wilkins' farm | 85/60 | 12.2 s |
| 41 | "Three hours," I say, lying down on the tarp. "Shake my shoulder at three, then we eat." | Erzähler | open_run_duration | Sleep three hours to be sharp for the night ambush | Wilkins' farm | 85/60 | 11.9 s |
| 42 | "Three hours is done and I'm ready for food," I tell the guildsman, and go to Wilkins' wife at the house to offer her a coin for a fair bite… | Erzähler | open_run_duration | Buy the midday meal at Wilkins' fire before the night watch | Wilkins' farm | 85/60 | 10.6 s |
| 43 | "A gold apiece, agreed," I say to Wilkins' wife, and pay her two gold for the meal and the fire for the two of us. | Erzähler | open_run_duration | Buy the meal at the agreed price of two gold | Wilkins' farm | 85/60 | 16.3 s |
| 44 | "We split the watch — you take first sleep while I hold the sill till the small hours, then shake me if it shows or wake me at midnight," I … | Erzähler | open_run_duration | Plan the watch split and gather lantern supplies | Wilkins' farm | 85/60 | 17.2 s |
| 45 | I take the lantern, water jug, and bread, then walk the yard with the guildsman to show him the corners and the coop corner where I'll sit. | Erzähler | open_run_duration | Settle the watch positions before the night ambush | Wilkins' farm | 85/60 | 13.3 s |
| 46 | I walk the guildsman back to the kitchen door, then settle at the coop corner with the lantern and wait for dark. | Erzähler | open_run_duration | Hold the sill watch until the lynx shows or midnight | Wilkins' farm | 85/60 | 14.5 s |
| 47 | I stay put at the coop corner, eyes on the wire gap, and hold the sill watch toward midnight — shaking the guildsman only if the lynx shows. | Erzähler | open_run_duration | Continue the sill watch until the lynx appears or midnight, then wake the guildsman | Wilkins' farm | 85/60 | 16.3 s |
| 48 | I grip the spear and strike at the lynx as it comes at the wire gap. | Erzähler | open_run_duration | Attack the lynx at the coop | Wilkins' farm | 85/60 | 12.4 s |
| 49 | I stand fast at the coop corner, spear ready, and let the lynx come on to the wire gap — striking the moment it comes within reach. | Erzähler | open_run_duration | Wait for the lynx to reach ENGAGED range, then strike | Wilkins' farm | 85/60 | 11.8 s |
| 50 | I drive the spear into the lynx's low shoulder as it turns for the wire gap. | Erzähler | open_run_duration | Strike the engaged lynx with the spear | Wilkins' farm | 79/60 | 15.0 s |
| 51 | I press the attack and swing my Heavy Slash at the wounded lynx before it can recover. | Erzähler |  | Finish the lynx with a Heavy Slash | Wilkins' farm | 79/60 | 17.4 s |
| 52 | I wake the guildsman in the kitchen and tell him the lynx is dead at the coop — killed with the spear, pelt and claws intact. | Erzähler | open_run_duration | Report the lynx kill to the guildsman | Wilkins' farm | 79/60 | 24.3 s |
| 53 | I take up the spear and step out with the guildsman to confront the second lynx at the yard's edge, keeping the lantern's light between us a… | Erzähler | open_run_duration | Fight the second lynx alongside the guildsman | Wilkins' farm | 79/60 | 17.4 s |
| 54 | "Follow it come morning," I whisper back. "Two kills pay the same as one, and I'd rather not bleed twice in one night. We watch the coop til… | Erzähler | open_run_duration | Choose to let the second lynx go and track it at first light; hold watch at the coop | Wilkins' farm | 79/60 | 17.7 s |
| 55 | I keep the watch quietly from the lantern's light, spear ready, letting the lynx watch the coop — moving only to stay warm, and striking onl… | Erzähler | open_run_duration | Hold the night watch at the coop as agreed | Wilkins' farm | 79/60 | 12.7 s |
| 56 | I bandage my arm from the satchel roll, then sleep inside as agreed until the guildsman wakes me at dawn. | Erzähler | open_run_duration | Treat the claw wounds and rest until dawn for the morning track | Wilkins' farm | 85/60 | 13.7 s |
| 57 | "My read is we trail it once the sun warms it and it moves off — with the frost still on the ground its tracks will show. We follow it back … | Erzähler | open_run_duration | Answer the guildsman: trail the lynx at dawn to its den and kill it | Wilkins' farm | 85/60 | 21.4 s |
| 58 | "Den's up there between the slabs — we take it at its bed, as we said at dawn. I'll climb with the spear, you cover my back from below; it h… | Erzähler | open_run_duration | Propose the den attack plan and begin the assault on the lynx at its den | Wilkins' farm | 85/60 | 14.2 s |
| 59 | I thrust the spear hard into the dark gap at the sound of the purring, aiming for the body I can feel rather than see. | Erzähler | open_run_duration | Spear the lynx in its den | Wilkins' farm | 85/60 | 10.1 s |
| 60 | I head back down with the guildsman and make for the Guild hall in Alderwatch to report both lynx dead and turn in the contract. | Erzähler | open_run_duration | Turn in the completed lynx cull at the Guild | Adventurers' Guild hall, Alderwatch | 85/60 | 24.4 s |
| 61 | "Which kill does the roll want, then? The two beasts I took at the farm don't count — is there a third cat, and what proof does the contract… | Erzähler | open_run_duration | Clarify why the turn-in reads 0/1 and what proof the contract needs | Adventurers' Guild hall, Alderwatch | 85/60 | 33.0 s |
| 62 | I report the kills plain to the clerk: both beasts are dead — the big one at Wilkins' coop and the second in its den up the gorse. Enter wha… | Erzähler | open_run_duration | Report both kills plainly and let the desk enter them against the contract | Adventurers' Guild hall, Alderwatch | 85/60 | 24.3 s |
| 63 | #quest Cull the Henhouse Lynx | System (Befehl) | open_run_duration | Inspect the quest panel to see why the seal reads 0/1 | Adventurers' Guild hall, Alderwatch | 85/60 | 3.4 s |
| 64 | "Corr — the beast that raided that coop: was it a scarred old cat, grey about the muzzle? If the paper wants one specific lynx and neither o… | Erzähler |  | Determine whether the contract targets a specific lynx that may still be alive | Adventurers' Guild hall, Alderwatch | 85/60 | 20.7 s |
| 65 | To the guildsman: "Then we sit the sill tonight — settle the watch now as you proposed, and if a third cat shows at the wire, it dies on my … | Erzähler | open_run_duration | Agree to the evening watch for a third lynx and settle the watch plan with the guildsman; … | Adventurers' Guild hall, Alderwatch | 85/60 | 20.0 s |
| 66 | "Aye, walk it with me now while the light's good — I'll show you the drop behind the pen and every blind corner before we sit it." I take hi… | Erzähler | open_run_duration | Walk the coop grounds with the guildsman before dark as requested | Adventurers' Guild hall, Alderwatch | 85/60 | 18.5 s |
| 67 | To Wilkins: "Aye, we sit it. Two things before dark — mend that last stretch of wire if you mean it, and tell me straight: where would a thi… | Erzähler | open_run_duration | Set terms with Wilkins and press the farmer for local knowledge of the third cat before th… | Adventurers' Guild hall, Alderwatch | 85/60 | 23.9 s |
| 68 | To Wilkins and the guildsman: "Wire's shut, good. While the light's strong, let's walk Mendel's lane and read those prints — I'd rather find… | Erzähler | open_run_duration | Follow the prints on Mendel's lane toward the third lynx's den before the evening watch | Adventurers' Guild hall, Alderwatch | 85/60 | 18.4 s |
| 69 | "Both — the lane first, for the track, then over the rise to the top field before noon blurs everything. A light under the ground that isn't… | Erzähler | open_run_duration | Walk Mendel's lane reading prints, then cross to the top field light | Adventurers' Guild hall, Alderwatch | 85/60 | 24.2 s |
| 70 | To the guildsman: "Den found — we mark it and come back before dusk. Wilkins is owed his report tonight anyway." I head back down the lane w… | Erzähler | open_run_duration | Report the den to Wilkins and prepare for the dusk watch | Wilkins' farm | 85/60 | 21.4 s |
| 71 | To Wilkins: "Stand with us, then — sharpen that scythe and bar your gate come dusk. We'll watch the den approach first and fall back to your… | Erzähler | open_run_duration | Accept Wilkins' offer to stand with us at dusk and plan the watch before eating | Wilkins' farm | 85/60 | 18.0 s |
| 72 | To the guildsman: "Your shape of it stands — darkness over an extra light, and the coop as the trap. One change: before we scatter to our po… | Erzähler | open_run_duration | Confirm the dusk plan and set a signal before the bread and the watch | Wilkins' farm | 85/60 | 21.9 s |
| 73 | I take the second watch turn after the guildsman — asking him to wake me at mid-afternoon — and meanwhile help Wilkins see to the coop yard:… | Erzähler | open_run_duration | Rest in turns and finish dusk preparations | Wilkins' farm | 85/60 | 18.8 s |
| 74 | I take the watch from the guildsman through mid-afternoon until dusk, keeping eyes on the den approach from the tarp spot — and take a slice… | Erzähler | open_run_duration | Hold the afternoon watch at the coop yard until dusk | Wilkins' farm | 85/60 | 18.8 s |
| 75 | I hold still behind the woodpile, watching the lane bend and listening for the hens or Wilkins' two knocks — no lights, no noise, letting th… | Erzähler | open_run_duration | Hold the dusk watch for the cat's approach | Wilkins' farm | 85/60 | 35.4 s |
| 76 | I grip my spear and wait for Wilkins' light to come off the shutter — then move to cover the blind corner and take the cat if it bolts my wa… | Erzähler | open_run_duration | Follow the agreed plan and intercept the lynx at the blind corner | Wilkins' farm | 85/60 | 19.4 s |
| 77 | I thrust the spear at the lynx's chest as it bunches to spring. | Erzähler | open_run_duration | Kill the lynx at the blind corner | Wilkins' farm | 85/60 | 76.0 s |
| 78 | I move the last stride and thrust the spear at the lynx's chest, closing into reach to engage it. | – | open_run_duration | Engage and kill the lynx at close range | Wilkins' farm | 85/60 | 218.5 s **no reply after the message** |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 2 (notiert vor Zug 3): Creation is complete; starting stats and gear confirmed, 50 gold on hand.
- zu Zug 3 (notiert vor Zug 4): A 'Warenangebot (1)' notice appeared in the last engine result, possibly a pending offer; will check if it resurfaces.
- zu Zug 5 (notiert vor Zug 6): The previous merchant pelt-sale note from last turn no longer applies — I'm still at the Guild; no merchant present.
- zu Zug 7 (notiert vor Zug 8): WORLD TAKEOVER warning: one line of an earlier report unread, but current results stand.
- zu Zug 14 (notiert vor Zug 15): Narrator says dusk has fallen but the HUD still reads Day 1, 11:15 morning at the Hollis place — a timing contradiction to watch.
- zu Zug 15 (notiert vor Zug 16): HUD still reads Day 1, 13:30 midday while narration gave a full night watch — timing contradiction persists.
- zu Zug 16 (notiert vor Zug 17): HUD time (Day 1, 13:35 midday) still contradicts the narrated full night watch and dawn.
- zu Zug 18 (notiert vor Zug 19): HUD time (Day 2, 06:00) now roughly matches the narrated second night watch; earlier contradiction resolved.
- zu Zug 20 (notiert vor Zug 21): The gray-coated man looks like the fur dealer Swale described, and the fresh gate mark is suspiciously near their arrival — worth watching.
- zu Zug 22 (notiert vor Zug 23): Party panel shows 'null joined the party' — the join recorded no proper name, and present count (3) ignores the farmwife.
- zu Zug 24 (notiert vor Zug 25): Direct push failed on the rotted trunk; guildsmen themselves offered the cord/leverage option.
- zu Zug 26 (notiert vor Zug 27): The 'Runner' in the party panel is presumably the younger guildsman carrying the notice; present count still ignores the farmwife.
- zu Zug 28 (notiert vor Zug 29): Contract was already active from yesterday — no re-acceptance needed; the pencil note about 'first proof' was removed by the clerk.
- zu Zug 35 (notiert vor Zug 36): Drop in the leads: a hide-buyer already in the cat's path, and the footway rail rumor — leave for later.
- zu Zug 38 (notiert vor Zug 39): Skills panel shows only martial basics — no trapping craft, so the snare plan was rightly refused as unavailable craft material.
- zu Zug 46 (notiert vor Zug 47): The ENGINE RESULT flagged overreach on eating the bread, though the narration later showed it happening — treating the watch position as confirmed.
- zu Zug 50 (notiert vor Zug 51): Lynx at 10/30 HP after my spear thrust; it clawed my arm twice for 6 total damage.
- zu Zug 53 (notiert vor Zug 54): World takeover incomplete flagged last turn — results stood, but combat round data may need a re-check. Active quest still shows 0/1 defeated despite two lynx killed; may only count at Guild turn-in.
- zu Zug 54 (notiert vor Zug 55): Quest still shows 0/1 despite one dead lynx; second beast lingering but not attacking.
- zu Zug 59 (notiert vor Zug 60): Quest panel still shows 0/1 despite two dead lynx; will verify at turn-in.
- zu Zug 60 (notiert vor Zug 61): Quest counts only its own target; two farm lynx dead but roll at 0/1 — a third beast or different proof may be required.
- zu Zug 62 (notiert vor Zug 63): The clerk cannot enter the kill; the contract's own target may not be the farm cats — checking the quest details before answering Corr.
- zu Zug 63 (notiert vor Zug 64): Contract counts only engine-recorded kills of its own population; the two farm lynx may be a different population or the roll may be at fault.
- zu Zug 64 (notiert vor Zug 65): Quest panel notes the contract's beast may be one of the two already dead — roll may catch up by noon; HUD flags a strange bird cry and someone interested in the hide.
- zu Zug 66 (notiert vor Zug 67): Wilkins present now; his terms bar poison and baited hooks in the yard. Corr's hint says ask Wilkins at dusk, but he's here in daylight — cheaper to press now.
- zu Zug 68 (notiert vor Zug 69): The quest still reads 0/1; wife adds a strange under-light in the top field some nights.
- zu Zug 69 (notiert vor Zug 70): OVERREACH last turn was not applied — the den discovery happened in narration but my travel decision was refused; the HUD still shows Guild hall as location, so travel back needs confirming.
- zu Zug 71 (notiert vor Zug 72): WORLD TAKEOVER INCOMPLETE noted again — narrator lines partly unread, but engine results stand and the plan appears as a promise, not settled fact. Waiting through the day until the dusk watch is the next long step.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t47 | 50 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t56 | 59 | 1 | – | nein | 1 | gewonnen, 30 XP |

## Quests

- **Cull the Greyfang Pack** — expired (Zug 60)
  - Aufgabe: Kill 4 grey timber wolves at Hollowpine Meadow, a day's walk north of Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 grey timber wolves killed at Hollowpine Meadow, a day's walk north of Alderwatch.
- **Drive the Goblins from the Old Toll Shrine** — expired (Zug 60)
  - Aufgabe: Kill 3 road goblins squatting in the ruined toll shrine at the Old Toll Shrine on the west road from Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 road goblins squatting in the ruined toll shrine killed at the Old Toll Shrine on the west road from Alderwatch.
- **Cull the Henhouse Lynx** — active (Zug 6)
  - Aufgabe: Kill 1 a scarred old lynx that takes chickens by night at the roadside verge outside Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 a scarred old lynx that takes chickens by night killed at the roadside verge outside Alderwatch.
- **Secure the Upper Galleries of Old Crown Catacombs** — expired (Zug 60), Dungeon loc.old_crown_catacombs Ebene 1
  - Aufgabe: Clear level 1 of Old Crown Catacombs. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Old Crown Catacombs is clear.
- **The Burnt Sledge at the Charcoal-Burner's Hut** — expired (Zug 60)
  - Aufgabe: Old Tam fled his charcoal-burner's hut in the countryside when the woods behind it began smoking, and left his iron-shod sledge standing by the kiln. Bring it back to the Guild hall.
  - Endzustand: The sledge is recovered from the hut and returned to the Guild hall for Old Tam.

## Auffälligkeiten

- Zug 78 (Runner/UI): no reply after the message
- Zug 4, Nachricht 7 (planner_repaired): the planner's first answer needed a repair
- Zug 32, Nachricht 63 (planner_repaired): the planner's first answer needed a repair
- Zug 43, Nachricht 85 (planner_repaired): the planner's first answer needed a repair
- Zug 46, Nachricht 91 (planner_repaired): the planner's first answer needed a repair
- Zug 58, Nachricht 115 (planner_repaired): the planner's first answer needed a repair
- Zug 73, Nachricht 145 (planner_repaired): the planner's first answer needed a repair
- Zug 78, Nachricht 155 (planner_failed): the planner failed: commands[0] (move): sprint must be true or null
- Zug 78, Nachricht 155 (planner_repaired): the planner's first answer needed a repair
- Hinweis (error): NOT EXECUTED — planner failed: the engine could not safely understand this input. No action, time or combat round was booked. Decide again or regenerate this input.
- Spieler: 30× keine gültige JSON-Entscheidung (Züge 10, 11, 13, 14, 16, 17, 19, 20, 21, 24, 30, 32, 34, 38, 39, 46, 47, 48, 49, 57, 59, 60, 62, 63, 64, 68, 70, 71, 74, 78)
- Server: Chat completion request error:  Payment Required {"error":{"message":"budget guard refused the call (group p2k13: 0.3997 + this call 0.0031 >= 0.4 USD)","code":402}}
- Einrichtung: reload restored test chat "Avereth Live 20261210-041603Z-nt_p2_warrior" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 1 Chat-Completion-Aufruf(e) ohne Engine-Block und ohne Engine-Rolle (Nr. 62): hat SillyTavern den Engine-Block weggekürzt (Kontextgröße) oder lief eine fremde Generierung?

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: schema 7, engine_owned_fact 1, regard_evidence 3, plan_evidence 4, time_authority 6, pc_inventory 2, ambient 4, party_decision 4, thread_change 3, anchor_first_contact 1, promise_evidence 1, regard_holder 1, offer 1, quest_count 3, anchor_value 3, engine_owned_combat 1, anchor_scope 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 2 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 2 mit Erzähltext, 0 leer, 0 ohne Antwort; 2 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 30/78 Erstantworten ungültig (38.5 %); 30 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 81 | 7 | 1.2 s | 3.0 s | 14995 | 12800 | 136 | 58 | stop 80 | 0 |
| board | 3 | 1 | 7.7 s | 9.9 s | 3704 | 2816 | 1785 | 495 | stop 3 | 0 |
| narrator | 73 | 0 | 4.9 s | 9.0 s | 13638 | 9216 | 556 | 76 | stop 73 | 2 |
| extract | 71 | 0 | 3.8 s | 10.3 s | 11653 | 8960 | 408 | 221 | stop 71 | 0 |
| other | 1 | 0 | 0.6 s | 0.6 s | 339 | 0 | 48 | 15 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 32:33 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 12.5 s) | 0:34 min |
| 78 Züge, Spiel (Senden bis HUD nach der Extraktion) | 24:54 min — Median 15.1 s, p90 24.3 s, max 218.5 s |
| 78 Züge, Spieler-Entscheidung | 3:45 min — Median 1.5 s, 30 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 6:23 min / 0:23 min / 7:05 min / 6:11 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 22.0 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 14:41 min, 80 Züge ≈ 29:23 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spieler | 78 | – | 85.4 s | 1.5 s |
| Spiel | 78 | – | 218.5 s | 15.1 s |
| Spiel | 77 | – | 76.0 s | 15.1 s |
| Provider plan | 78 | 228 | 134.7 s | 1.2 s |
| Provider plan | 77 | 225 | 64.2 s | 1.2 s |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (422 Dateien, Größe und Zeit): unverändert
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
