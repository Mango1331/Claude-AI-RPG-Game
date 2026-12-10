# Avereth Live-Test 20261210-043007Z-nt_p2_mage

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** mage (mage.arcane_bolt, mage.arcane_ward) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_mage („Naturtest Phase 2: free campaign (Mage)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Mage: a curious scholar-adventurer who explores, asks questions and uses magic with care.
- **Züge:** 82 · **Dauer:** 35:57 min · **LLM-Aufrufe der Engine/des Erzählers:** 244
- **Beobachtete Abdeckung:** 8 unterschiedliche gebuchte Reiseziele · 4 Kämpfe · 2 Verkäufe (21 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 12
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | d75211cebfd5 (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8172, Start 12.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/P2-M-24051-T1/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/P2-M-24051-T1/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-043007Z-nt_p2_mage“, Seed 24051 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 82 | 164 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose the Mage base class. | Engine (Menü/Rückfrage) | creation_complete | Select Mage class in character creation | public roadside verge outside Ashbridge | 80/60 | 2.8 s |
| 2 | I pick Arcane Bolt and Arcane Ward as my two starter skills. | Engine (Menü/Rückfrage) | open_run_duration | Finish character creation | public roadside verge outside Ashbridge | 80/72 | 2.7 s |
| 3 | I gather my staff and set off along the road toward Ashbridge, looking for the Adventurers' Guild hall to register as a new adventurer. | Erzähler | open_run_duration | Begin campaign: reach the Guild in Ashbridge | Adventurers' Guild hall, Ashbridge | 80/72 | 37.1 s |
| 4 | I take the sheet and confirm to the clerk: "Yes, registration for a new adventurer. Twenty gold, correct?" I hand over the parchment with 20… | Erzähler | open_run_duration | Register at the Guild for 20 gold | Adventurers' Guild hall, Ashbridge | 80/72 | 17.5 s |
| 5 | I pocket the plate, thank the clerk, and go read the five Novice papers on the board. | Erzähler | open_run_duration | Browse the novice contract board | Adventurers' Guild hall, Ashbridge | 80/72 | 12.9 s |
| 6 | I take the serpent contract from the board and bring it to the clerk, asking her to mark it active. | Erzähler | open_run_duration | Accept the Reedlow Ford serpent contract | Adventurers' Guild hall, Ashbridge | 80/72 | 10.7 s |
| 7 | I leave the Guild and set off east along the mill stream road toward Reedlow Ford. | Erzähler | open_run_duration | Travel to the serpent contract site | Reedlow Ford on the mill stream | 80/72 | 11.2 s |
| 8 | I ask the ferryman for his advice: "Where and how would you set on her? And what's the toll for a footman's crossing?" | Erzähler | open_run_duration | Talk with the ferryman about the serpent and the crossing | Reedlow Ford on the mill stream | 80/72 | 9.4 s |
| 9 | I pay the ferryman his two gold toll and step aboard the barge. "Pole me over. I'll take her in her own reeds — but let's do it quiet, as if… | Erzähler | open_run_duration | Cross by ferry to the serpent's reeds | Reedlow Ford on the mill stream | 80/72 | 17.2 s |
| 10 | I step off the barge onto the mud shelf, thank the ferryman quietly, and move into the reeds toward the bald patch where Pella's yard path c… | Erzähler | open_run_duration | Enter the serpent's reed ground at Pella's yard path | Reedlow Ford on the mill stream | 80/72 | 16.2 s |
| 11 | "Thank you, Pella. I'll try the deep water by the mill race wall, then." I ask her whether the race wall is safe to walk on, and whether her… | Erzähler | open_run_duration | Move the hunt to the deep water at the mill race wall | Reedlow Ford on the mill stream | 80/72 | 11.4 s |
| 12 | I follow Tam upstream to the spot below the race wall where Bess lost her kid, then ask him to head straight back to his mother while I take… | Erzähler | open_run_duration | Get to the serpent's strike spot and set up the hunt | Reedlow Ford on the mill stream | 80/72 | 10.4 s |
| 13 | I take position at the strike spot and prepare a lure: I cast a small splash-making spell, or failing that toss clods of mud and stones, int… | Erzähler | open_run_duration | Lure the serpent from the deep water | Reedlow Ford on the mill stream | 80/72 | 12.7 s |
| 14 | I cast my attacking spell at the serpent's head from the top of the wall, aiming just above the waterline where it holds. | Erzähler | open_run_duration | Strike the risen serpent with magic from the wall | Reedlow Ford on the mill stream | 75/62 | 8.5 s |
| 15 | I pick up my staff and look to the willows as the barking dog approaches, ready to greet whoever comes with it. | Erzähler | open_run_duration | Wait for the approaching figure and greet them | Reedlow Ford on the mill stream | 75/62 | 16.5 s |
| 16 | I climb down past the wobbling middle stones and follow Pella to the yard, thanking her for the offer of clean water and a rag for the bite. | Erzähler | open_run_duration | Get the bite cleaned at Pella's yard | Reedlow Ford on the mill stream | 75/62 | 14.2 s |
| 17 | "I did. It came at me from the race wall and I hit it point-blank." I show Tam the bite, unroll the serpent skin from my pouch, and ask Pell… | Erzähler | open_run_duration | Show off the kill, offer the hide to the farmer | Reedlow Ford on the mill stream | 75/62 | 21.9 s |
| 18 | "It does — there's a Guild contract on it. I'll report the kill when I'm back in Ashbridge." I thank Pella for the hide and water, then ask … | Erzähler | open_run_duration | Wrap up at the ford and plan to report the serpent kill at the Guild | Reedlow Ford on the mill stream | 75/62 | 26.5 s |
| 19 | I agree to the crossing and pay the two gold to the ferryman, asking him to pole me up to the Ashbridge road so I can report the serpent kil… | Erzähler | open_run_duration | Cross back by barge and return to Ashbridge to report the contract | Reedlow Ford on the mill stream | 75/62 | 13.3 s |
| 20 | I travel from the Reedlow Ford landing along the Ashbridge road to the Adventurers' Guild hall, and if I arrive, I report the serpent kill a… | Erzähler | open_run_duration | Return to the Guild and report the serpent kill | Adventurers' Guild hall, Ashbridge | 75/62 | 13.1 s |
| 21 | "Then I'll need to establish the kill properly. Before I go back — could the fangs I kept serve as proof, or must the contract seal show the… | Erzähler | open_run_duration | Ask the clerk how to establish the kill for the contract | Adventurers' Guild hall, Ashbridge | 75/62 | 15.7 s |
| 22 | I pocket the slip and head back down the Ashbridge road to Reedlow Ford, to kill a serpent there with the contract paper on me this time. | Erzähler | open_run_duration | Return to the Ford and redo the kill with the slip | Reedlow Ford on the mill stream | 75/63 | 16.3 s |
| 23 | I lift the straw mat over the dead serpent and take its fangs and head as proof, with the contract slip in my pocket this time. |  | open_run_duration | Establish the kill properly with the paper on me | Reedlow Ford on the mill stream | 75/63 | 6.8 s |
| 24 | I lift the straw mat to check the dead serpent for salvageable parts, and ask Pella whether anyone has claimed the skin yet. | Erzähler | open_run_duration | Salvage loot from the dead serpent | Reedlow Ford on the mill stream | 75/63 | 13.4 s |
| 25 | "That's fair, Pella — the hide's yours." I leave the carcass and head back up the Ashbridge road to the Adventurers' Guild with the slip and… | Erzähler | open_run_duration | Report the properly established serpent kill at the Guild | Adventurers' Guild hall, Ashbridge | 75/64 | 12.6 s |
| 26 | I take the slip back and head down the Ashbridge road to Reedlow Ford, and if I arrive, I go to the weir path by the black pool with the sli… | Erzähler | open_run_duration | Hunt the second serpent at the Ford with the contract slip | Reedlow Ford on the mill stream | 75/65 | 16.7 s |
| 27 | "Pella, where did the serpent take Bess the goat — and what drew it up? Does it come to bleating, or blood in the water?" | Erzähler | open_run_duration | Learn the serpent's strike pattern to bait the second kill | Reedlow Ford on the mill stream | 75/65 | 9.0 s |
| 28 | I go to the bald patch at the gravel shallows, catch or buy a small fish and gut it at the water's edge, then sit back and keep utterly quie… | Erzähler | open_run_duration | Bait the serpent at the bald patch with gutted fish and silence | Reedlow Ford on the mill stream | 75/65 | 13.5 s |
| 29 | I ask Pella if I can borrow a goat kid to stand bleating at the bald patch shallows as bait, while I hide nearby with my staff ready to stri… | Erzähler | open_run_duration | Bait the serpent with a bleating kid while lying in wait | Reedlow Ford on the mill stream | 75/65 | 15.5 s |
| 30 | "I accept your terms, Pella. If the beast takes the kid, you get the hide or the thirty gold; Tam comes along to bring it back after. I'll k… | Erzähler | open_run_duration | Accept Pella's terms and bait the serpent with the kid at the bald patch | Reedlow Ford on the mill stream | 75/65 | 16.6 s |
| 31 | I move the bait plan to where the strike was witnessed: I bring Tam and the kid to the mill race wall by the weir, tether the kid on the ban… | Erzähler | open_run_duration | Bait the serpent at its witnessed strike spot by the weir | Reedlow Ford on the mill stream | 75/65 | 15.8 s |
| 32 | I pull Tam down flat behind the bank and go utterly still and silent, waiting for the serpent to come back up the gravel line in the quiet, … | Erzähler | open_run_duration | Ambush Serpent B when it returns to the bait | Reedlow Ford on the mill stream | 75/65 | 15.3 s |
| 33 | I bring my staff down hard on the serpent's skull as it swings at the kid, then fall back over the bank, ready to cast if the blow doesn't f… | Erzähler | open_run_duration | Strike Serpent B the moment it commits to the bait | Reedlow Ford on the mill stream | 75/65 | 10.5 s |
| 34 | I take the dead serpent from under the straw mat. | Erzähler | open_run_duration | Claim the serpent kill for the cull contract | Reedlow Ford on the mill stream | 75/65 | 17.1 s |
| 35 | I turn to Pella, keeping one eye on the restless water. "Your kid's safe and unharmed — but there's still a live serpent in the shallows bel… | Erzähler | open_run_duration | Warn Pella and hold position until the water settles or the live serpent shows | Reedlow Ford on the mill stream | 75/65 | 48.0 s |
| 36 | I wait for the serpent's pale belly to rise again in the shallows, staff in hand, ready to strike or cast the moment it commits to the grave… |  | open_run_duration | Ambush Serpent B from the bank | Reedlow Ford on the mill stream | 75/65 | 17.2 s |
| 37 | I strike Serpent B with my staff the moment it's fully committed on the gravel, then fall back ready to cast Flame Lance if it lives. | Engine (Menü/Rückfrage) | open_run_duration | Kill the second serpent as it beaches on the gravel line | Reedlow Ford on the mill stream | 75/65 | 15.8 s |
| 38 | Basic Attack — I strike Serpent B with my staff the moment it's fully committed on the gravel, then fall back ready to cast Flame Lance if i… | Erzähler | open_run_duration | Kill the second serpent with a staff strike, Flame Lance as fallback | Reedlow Ford on the mill stream | 70/65 | 16.8 s |
| 39 | "That's both of them, Pella — I'll want the hide or the thirty gold we agreed on once it's on your line. Let me just see what the Guild says… | Erzähler | open_run_duration | Settle with Pella and check cull contract status | Reedlow Ford on the mill stream | 70/65 | 35.5 s |
| 40 | "The hide is yours then, Pella — hang it with the first. But the Guild's slip still counts none dead, so I mean to have a look at that deep … | Erzähler | open_run_duration | Take the hide as payment and scout the mill race deep water for a third serpent | Reedlow Ford on the mill stream | 70/65 | 133.0 s |
| 41 | I keep to the mill's shadow and creep along the wall to close the gap, then strike Serpent C with my staff from its blind side — Flame Lance… |  | open_run_duration | Ambush the unaware serpent at the strike spot | Reedlow Ford on the mill stream | 70/65 | 10.0 s |
| 42 | I strike Serpent C with my staff from its blind side. | Erzähler | open_run_duration | Kill the third serpent to satisfy the contract | Reedlow Ford on the mill stream | 70/65 | 8.9 s |
| 43 | I wade in and drag the dead serpent to the gravel bank, then call down to Pella that this was her mill race beast — the one from the deep wa… | Erzähler | open_run_duration | Secure the third carcass and sort out the contract mismatch | Reedlow Ford on the mill stream | 70/65 | 20.7 s |
| 44 | I walk back to the Adventurers' Guild hall in Ashbridge and ask the clerk why the cull slip still reads 0/1 when I've killed three serpents … | Erzähler | open_run_duration | Sort out the contract mismatch at the Guild hall | Adventurers' Guild hall, Ashbridge | 70/66 | 12.6 s |
| 45 | "Plainly, then: I've killed three serpents at Reedlow Ford today and carried the proof with me — two hides and six fangs, the third hide pro… | Erzähler | open_run_duration | Turn in the serpent cull with physical proof | Adventurers' Guild hall, Ashbridge | 70/66 | 15.8 s |
| 46 | "Then at first light I'll hunt the reed banks for the contract's beast. Before that — please have the broker price these two hides and six f… | Erzähler | open_run_duration | Sell serpent loot, then return at dawn for the reed-bank beast | Adventurers' Guild hall, Ashbridge | 70/66 | 17.3 s |
| 47 | "Fourteen it is — I'll carry them round front myself." I accept her offer and sell two serpent hides and six fangs for fourteen gold. | Engine (Menü/Rückfrage) | open_run_duration | Sell serpent loot to Ede at her higher price | Adventurers' Guild hall, Ashbridge | 70/66 | 8.1 s |
| 48 | Yes — fourteen gold, as Ede offered if I carry them round the front myself. | Engine (Menü/Rückfrage) | open_run_duration | Accept the corrected offer at 14 gold | Adventurers' Guild hall, Ashbridge | 70/66 | 6.2 s |
| 49 | I sell 2 serpent hides and 6 serpent fangs to Ede for her 13 gold standing bid. | Erzähler | open_run_duration | Complete the material sale at the confirmed price | Adventurers' Guild hall, Ashbridge | 70/66 | 16.9 s |
| 50 | I ask the clerk to recommend a cheap inn with a bed and a hot meal for the night, since I mean to leave for Reedlow before first light. | Erzähler | open_run_duration | Find lodging and rest before the dawn hunt | Adventurers' Guild hall, Ashbridge | 70/66 | 12.6 s |
| 51 | I take the rolled map to the Fatted Duck on the market square's north corner and pay two gold for a bed and a hot pot with bread for the nig… | Erzähler | open_run_duration | Buy lodging and a hot meal, then sleep until before first light | The Fatted Duck | 70/67 | 14.9 s |
| 52 | I eat the hot pot and bread, then go up to the room and sleep until before first light. | Erzähler | open_run_duration | Rest at the inn before the dawn hunt | The Fatted Duck | 85/72 | 13.6 s |
| 53 | I buy the wrapped loaf for a gold, then set out south and east on the ford road toward Reedlow Ford, leaving before the horn. | Erzähler | open_run_duration | Buy travel bread and leave for Reedlow before first light | Reedlow Ford on the mill stream | 85/72 | 14.9 s |
| 54 | I greet the net-mender and ask if the serpent at the mill race wall has struck again since yesterday, and whether the reed banks across the … | Erzähler | open_run_duration | Scout the serpent hunt with the ferryman before crossing | Reedlow Ford on the mill stream | 85/72 | 11.2 s |
| 55 | I tell Pella I'm about to cross to the reed banks now, and that her kid bait is welcome if she and Tam still want it, then I pay the ferryma… | Erzähler | open_run_duration | Cross to the reed banks with the bait offer to hunt the contract serpent | the reed banks of Reedlow Ford on the mill stream | 85/72 | 20.6 s |
| 56 | I set up at the bald patch above the waterline with a clear line to the race wall, tell Tam to keep behind me and hold the kid's rope, and w… | Erzähler | open_run_duration | Ambush the contract serpent at the mill race wall using the kid bait | the reed banks of Reedlow Ford on the mill stream | 85/72 | 13.6 s |
| 57 | I cast my bolt spell at the serpent's head while it hangs over the gravel. | Erzähler | open_run_duration | Strike first at the engaged serpent | the reed banks of Reedlow Ford on the mill stream | 80/62 | 11.3 s |
| 58 | I tell Tam it's done and my leg can wait, then shout the ferryman for the ride back with the kid, meaning to bring the whole skin to Ede bef… | Erzähler | open_run_duration | Return across the ford and deliver the whole skin to Ede per her request | the reed banks of Reedlow Ford on the mill stream | 80/62 | 17.5 s |
| 59 | I accept the net-mender's confirmed offer and pay him two gold for the poled ride back across the ford with Tam, the kid, and the whole skin… | Erzähler | open_run_duration | Pay the ferry and return to Ede with the skin | the reed banks of Reedlow Ford on the mill stream | 80/62 | 11.8 s |
| 60 | I follow the Ashbridge road toward Ede, intending to hand her the whole serpent skin first as promised, then get my leg washed and bound. | Erzähler | open_run_duration | Deliver the whole skin to Ede, then treat the leg | Ashbridge | 80/65 | 13.2 s |
| 61 | "Eight gold, and she's yours whole — first offer, as promised," I say, and accept her price, then ask where I can get this leg washed and bo… | Engine (Menü/Rückfrage) | open_run_duration | Sell the whole second serpent skin to Ede for her offered eight gold, then treat the leg | Ashbridge | 80/65 | 6.3 s |
| 62 | I am selling the whole mill-race serpent skin to Ede for eight gold total, as she offered. After she pays, I ask her where I can get this le… | Erzähler | open_run_duration | Complete the confirmed sale of the skin to Ede and get the leg treated | Ashbridge | 80/65 | 14.7 s |
| 63 | I walk to Halloran the apothecary at the green pestle sign, two doors off the corn row, and ask her to wash and bind the serpent bite on my … | Erzähler | open_run_duration | Get the leg treated at the apothecary | Halloran's apothecary, the green pestle | 80/66 | 12.6 s |
| 64 | "Two gold it is — wash, salve, and binding proper," I say, and hold out the coins. | Erzähler | open_run_duration | Buy the full two-gold wound treatment from Halloran | Halloran's apothecary, the green pestle | 80/66 | 16.5 s |
| 65 | I head to the Ashbridge Adventurers' Guild hall to turn in the completed serpent cull contract, showing my recorded 1/1. | Erzähler | open_run_duration | Turn in the finished serpent contract at the Guild | Adventurers' Guild hall, Ashbridge | 80/67 | 17.9 s |
| 66 | I ask the clerk to read me the four new postings on the board, since my leg can take a look but not a march. | Erzähler | open_run_duration | Review the fresh Guild postings | Adventurers' Guild hall, Ashbridge | 80/67 | 15.3 s |
| 67 | I tell the clerk I'll take the ewe contract on the downs, then ask him to take me to the desk and make it ACTIVE before I leave. | Erzähler | open_run_duration | Accept the ewe contract at the desk | Adventurers' Guild hall, Ashbridge | 80/67 | 11.9 s |
| 68 | I leave the Guild hall and walk toward the downs past Hollowmere to find the Woolhouse fold; on arrival I ask for whoever is missing the Bla… | Erzähler | open_run_duration | Travel to the client and learn where the ewes are lost | Woolhouse fold | 80/71 | 17.3 s |
| 69 | "Yes, Col — I'm the Guild man for it," I say, and show the sealed slip. "Show me where the last ewe went missing and anything strange you've… | Erzähler | open_run_duration | Investigate the ewe losses with Col | Woolhouse fold | 80/71 | 16.1 s |
| 70 | I ask Col who the woman on the rock with the sling is, and whether she's seen anything up by the gorse. | Erzähler | open_run_duration | Question Col about the watching shepherdess | Woolhouse fold | 80/71 | 13.7 s |
| 71 | Merrin, walk me up as far as the gorse and show me that hollow from a safe spot — I want to read the ground in daylight before anything come… | Erzähler | open_run_duration | Scout the gorse hollow with Merrin in daylight | Woolhouse fold | 80/71 | 18.2 s |
| 72 | Merrin, keep watch from here with your sling ready — I'm going down into the hollow while the sun holds. If anything shows on the ridge, blo… | Erzähler | open_run_duration | Enter the hollow to read the ground up close while Merrin covers from the rim | the hollow behind the dark gorse stand on the west side | 80/72 | 12.8 s |
| 73 | I pick up one of the pale pellets to examine it, study the bones and the greasy center without disturbing them, then climb back up to Merrin… | Erzähler | open_run_duration | Read the hollow's clues and report to Merrin | the hollow behind the dark gorse stand on the west side | 80/72 | 13.7 s |
| 74 | "Not a wolf — it flies, Merrin. The bones are whole, stripped clean, and those pellets are casts bigger than any owl's. We go back down to C… | Erzähler | open_run_duration | Report findings and withdraw to warn Col | the hollow behind the dark gorse stand on the west side | 80/72 | 16.8 s |
| 75 | "Pen them close to the house tonight, Col — lanterns, the dog inside, nobody on the heath after dark. I'm for the Guild at first light with … | Erzähler | open_run_duration | Advise Col to secure the flock overnight, plan to report to Guild | the hollow behind the dark gorse stand on the west side | 80/72 | 16.0 s |
| 76 | Supper and a roof suit me well, Col — I'll not be on the heath when the light's gone. And I'll carry your question to the Guild with my repo… | Erzähler | open_run_duration | Accept lodging at Col's overnight, then head to the Guild at first light | the hollow behind the dark gorse stand on the west side | 80/72 | 17.5 s |
| 77 | I stay inside the lantern light by the house door, staff ready, and cast Flame Lance at the wolf on the wall if it comes down at the pen. | Erzähler | open_run_duration | Defend the fold from the wolves without leaving the yard's light | the hollow behind the dark gorse stand on the west side | 80/72 | 16.2 s |
| 78 | I see the night through inside the house and turn in, then set out for the Guild at first light as agreed. | Erzähler | open_run_duration | Rest overnight at the fold, then leave for the Guild at first light | Adventurers' Guild hall, Ashbridge | 90/72 | 17.5 s |
| 79 | I go up to the front counter, lay down the contract slip and the pale pellet, and report the cull plain: the hollow bones are whole, strippe… | Erzähler | open_run_duration | Report the cull findings and Col's question at the Guild counter | Adventurers' Guild hall, Ashbridge | 90/72 | 25.1 s |
| 80 | To Hesk, plainly: "I keep the slip live — the wolves are still on the moor and those four on the wall will count toward the paper. But recor… | Erzähler | open_run_duration | Keep the wolf-cull contract live and report findings | Adventurers' Guild hall, Ashbridge | 90/72 | 18.5 s |
| 81 | I take the pale pellet to keep, then read the four new notices on the Guild board. | Erzähler | open_run_duration | Pick up the pellet and check the new contracts | Adventurers' Guild hall, Ashbridge | 90/72 | 14.6 s |
| 82 | I take the Gorse-Hollow Charm notice down and accept it at the counter — forty gold for the brooch suits a novice, and I know that hollow al… | Erzähler | open_run_duration | Accept the Gorse-Hollow Charm contract | Adventurers' Guild hall, Ashbridge | 90/72 | 12.8 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 3 (notiert vor Zug 4): Engine takeover was incomplete, but the turn's narration and HUD stand; registration not yet confirmed, must check System answer.
- zu Zug 4 (notiert vor Zug 5): Registration confirmed by engine: -20 gold, plate issued. Five novice contracts posted.
- zu Zug 14 (notiert vor Zug 15): Serpent A defeated at point-blank cost of a bite; loot auto-stored in pouch (skin, 2 fangs).
- zu Zug 16 (notiert vor Zug 17): Quest still shows 0/1 defeated; may need to report or confirm the kill with the Guild.
- zu Zug 17 (notiert vor Zug 18): Quest still 0/1 despite the kill; earlier overreach note cleared — the hide only changed hands in dialogue, not booked.
- zu Zug 18 (notiert vor Zug 19): Quest panel still shows 0/1; the actual report at the Guild should settle it.
- zu Zug 19 (notiert vor Zug 20): Quest still shows 0/1 despite confirmed kill; the dead serpent and 2 fangs were left behind at the ford — proof may need to be salvaged.
- zu Zug 20 (notiert vor Zug 21): Turn-in refused: seal shows nothing, roll counts 0/1 despite the confirmed kill; narrator suggested redoing the kill with paper in pocket or other proof.
- zu Zug 24 (notiert vor Zug 25): Fangs already mine; skin claimed by Pella for Bess the goat; quest panel still 0/1 until reported.
- zu Zug 25 (notiert vor Zug 26): Clerk: seal reads nothing; contract likely wants its own kill at the reed banks — signs point to a second serpent there.
- zu Zug 26 (notiert vor Zug 27): Two hours of watching the black pool showed nothing; seal still reads 0/1.
- zu Zug 29 (notiert vor Zug 30): Pella's rumor says the serpent struck from the race wall near the weir, not the bald patch — the bait plan may need to adapt if nothing shows.
- zu Zug 32 (notiert vor Zug 33): Narrator says I swung but the result and serpent HP are not confirmed yet; scene still shows 20/20.
- zu Zug 34 (notiert vor Zug 35): Quest still shows 0/1 defeated; the carcass under the mat was apparently not a counted kill — or a second serpent may still be alive.
- zu Zug 37 (notiert vor Zug 38): System required a named skill for the strike; Basic Attack was free — nothing rolled yet.
- zu Zug 38 (notiert vor Zug 39): Level-up +5 free stat points pending; two dead serpents yield duplicate skin/fang loot.
- zu Zug 39 (notiert vor Zug 40): Contract slip stays ACTIVE at 0/1 despite two confirmed kills — Pella suggests a third serpent or the Guild's beasts are separate.
- zu Zug 43 (notiert vor Zug 44): Pella took the third hide; I carry two hides and six fangs. Contract slip still ACTIVE 0/1 despite three confirmed kills.
- zu Zug 44 (notiert vor Zug 45): Clerk confirms the slip is active and payable if the seal answers, regardless of exact location within Reedlow Ford.
- zu Zug 45 (notiert vor Zug 46): Clerk confirms contract beast (broad head, bare seam) still lives on the reed banks; seal requires a kill there.
- zu Zug 49 (notiert vor Zug 50): Sale booked at 13 gold; coin 39. Clerk reiterates the reed-bank seal and advises leaving before the gate horn.
- zu Zug 52 (notiert vor Zug 53): HP 85, MP 72 after resting.
- zu Zug 54 (notiert vor Zug 55): Net-mender says the pale-seamed beast is a different one than the fish-chaser already culled; contract still 0/1.
- zu Zug 58 (notiert vor Zug 59): Combat panel showed only one serpent defeated; quest now 1/1 but turn-in at the Guild still pending. Leg wound unbandaged (HP 80).
- zu Zug 61 (notiert vor Zug 62): System asked for clarification; restating the sale explicitly with direction, goods and price.
- zu Zug 62 (notiert vor Zug 63): Pouch holds 48 gold after the skin sale. Pella's payment terms for the second serpent remain pending.
- zu Zug 64 (notiert vor Zug 65): Leg now properly treated by Halloran (2 gold, pouch 38). Told to rest it and return in three days if it worsens.
- zu Zug 65 (notiert vor Zug 66): Contract turned in and paid: +30 gold, pouch 68. Clerk mentions two hunts, a Level-1 dungeon clearance, and one other posting.
- zu Zug 66 (notiert vor Zug 67): Goal panel still shows Ede's request; ignored as settled at the sale.
- zu Zug 67 (notiert vor Zug 68): The ewe contract was accepted and made ACTIVE by the clerk. Goal panel still shows Ede's settled skin request; likely a stale panel.
- zu Zug 75 (notiert vor Zug 76): HUD still shows midday at the hollow while narration says dusk; NPC timeline is ahead of the HUD.
- zu Zug 76 (notiert vor Zug 77): Narration says night at the fold while the HUD still shows Day 2, 13:05 midday at the hollow — the HUD is consistently behind the NPC timeline.
- zu Zug 77 (notiert vor Zug 78): HUD still lags: shows midday at the hollow while narration has moved to night at the fold. Wolves behaved like an organized watch, contradicting the simple cull contract.
- zu Zug 78 (notiert vor Zug 79): HUD says nobody is present while narration shows a manned counter; also a stale goal says bring a serpent skin to Ede first — I hold no serpent skin, so I ignore it.
- zu Zug 80 (notiert vor Zug 81): Goal still lists the stale serpent-skin-to-Ede task even though I hold no serpent skin.
- zu Zug 81 (notiert vor Zug 82): The charm contract points at the same hollow as the wolf slip and the raptor casts — one trip can serve several papers.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t14 | 14 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t36 | 38 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t39 | 42 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t52 | 57 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Cull 3 Wolves Prowling the Hollowmere Sheepwalks** — expired (Zug 65)
  - Aufgabe: Kill 3 grey moor wolves at the sheepwalks and open heath around Hollowmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 grey moor wolves killed at the sheepwalks and open heath around Hollowmere.
- **Cull 4 Giant Wasps at the Old Quarry Face** — expired (Zug 65)
  - Aufgabe: Kill 4 giant yellowjacket wasps at the old quarry face off the quarry track east of Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 giant yellowjacket wasps killed at the old quarry face off the quarry track east of Ashbridge.
- **Clear Mossback Warrens, Level 1** — expired (Zug 65), Dungeon loc.mossback_warrens Ebene 1
  - Aufgabe: Clear level 1 of Mossback Warrens. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Mossback Warrens is clear.
- **Cull one serpent at the reed banks of Reedlow Ford on the mill stream** — active (Zug 6) → completed (Zug 65)
  - Aufgabe: Kill 1 serpent at the reed banks of Reedlow Ford on the mill stream. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 serpent killed at the reed banks of Reedlow Ford on the mill stream.
- **Reach Coldburn Shieling** — expired (Zug 65)
  - Aufgabe: The Coldburn family left their high summer shieling when a rockslide closed the drover's path, and no one has set eyes on the hut since. Walk the drover's path past the slide and reach Coldburn Shieling.
  - Endzustand: A Guild-recognized visit to Coldburn Shieling has been made and reported back at the Ashbridge Guild hall.
- **Cull the Grey Moor Wolf Pack** — active (Zug 67)
  - Aufgabe: Kill 4 grey moor wolves at the sheepwalks and open heath around Hollowmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 grey moor wolves killed at the sheepwalks and open heath around Hollowmere.
- **Smash the Yellowjacket Nest at the Old Quarry Face** — expired (Zug 79)
  - Aufgabe: Kill 6 giant yellowjacket wasps at the old quarry face off the quarry track east of Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 6 giant yellowjacket wasps killed at the old quarry face off the quarry track east of Ashbridge.
- **Clear Mossback Warrens, Level 1** — expired (Zug 79), Dungeon loc.mossback_warrens Ebene 1
  - Aufgabe: Clear level 1 of Mossback Warrens. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Mossback Warrens is clear.
- **The Crook Off the Ford Stones** — expired (Zug 79)
  - Aufgabe: Widow Marget lost her brass-topped herding crook while crossing the mill stream at Reedlow Ford; she asks the Guild to find it among the ford and reed banks and bring it back to the Guild hall for her.
  - Endzustand: The brass-topped herding crook is recovered from the Reedlow Ford area and returned to the Adventurers' Guild hall for Widow Marget.
- **The Gorse-Hollow Charm** — active (Zug 82)
  - Aufgabe: Grandmother Eves lost her carved gorse-wood charm brooch in the hollow behind the dark gorse stand on the west side while fleeing a fright there; it is to be found and brought back to the Guild.
  - Endzustand: The carved gorse-wood charm brooch is found in the hollow behind the dark gorse stand and returned to the Guild for Grandmother Eves.

## Auffälligkeiten

- Zug 9, Nachricht 17 (planner_repaired): the planner's first answer needed a repair
- Zug 13, Nachricht 25 (planner_repaired): the planner's first answer needed a repair
- Zug 19, Nachricht 37 (planner_repaired): the planner's first answer needed a repair
- Zug 23, Nachricht 45 (planner_failed): the planner failed: $.commands[0] (take): .object: matches none of anyOf
- Zug 23, Nachricht 45 (planner_repaired): the planner's first answer needed a repair
- Zug 41, Nachricht 81 (planner_failed): the planner failed: A quiet movement is not a free hide/move/attack or skill combination. Clarify the separate main action instead of dropping the movement or granting another action.
- Zug 41, Nachricht 81 (planner_repaired): the planner's first answer needed a repair
- Zug 47, Nachricht 93 (planner_repaired): the planner's first answer needed a repair
- Zug 48, Nachricht 95 (planner_repaired): the planner's first answer needed a repair
- Zug 51, Nachricht 101 (planner_repaired): the planner's first answer needed a repair
- Zug 53, Nachricht 105 (planner_repaired): the planner's first answer needed a repair
- Zug 61, Nachricht 121 (planner_repaired): the planner's first answer needed a repair
- Spieler: 34× keine gültige JSON-Entscheidung (Züge 6, 7, 10, 12, 13, 14, 15, 16, 22, 23, 24, 27, 29, 31, 34, 35, 36, 37, 40, 44, 46, 51, 52, 57, 58, 65, 67, 68, 69, 71, 72, 73, 76, 80)
- Server: Chat completion request error:  Service Unavailable <!DOCTYPE html>
- Server:         <div class="cf-alert cf-alert-error cf-cookie-error" id="cookie-alert" data-translate="enable_cookies">Please enable cookies.</div>
- Server:         <div id="cf-error-details" class="cf-error-details-wrapper">
- Server:             <div class="cf-wrapper cf-header cf-error-overview">
- Server:                     <span class="cf-error-type" data-translate="error">Error</span>
- Server:                     <span class="cf-error-code">1102</span>
- Server:                             <p>You've requested a page on a website (openrouter.ai) that is on the <a href="https://www.cloudflare.com/5xx-error-landing?utm_source=error_100x" target="_blank">Cloudflare</a> network. An unknown error occurred while rendering the page.</p>
- Server:             <div class="cf-error-footer cf-wrapper w-240 lg:w-full py-10 sm:py-4 sm:px-8 mx-auto text-center sm:text-left border-solid border-0 border-t border-gray-300">
- Server:       <span class="cf-footer-item sm:block sm:mb-1"><span>Performance &amp; security by</span> <a rel="noopener noreferrer" href="https://www.cloudflare.com/5xx-error-landing" id="brand_link" target="_blank">Cloudflare</a></span>
- Server:   </div><!-- /.error-footer -->
- Einrichtung: reload restored test chat "Avereth Live 20261210-043007Z-nt_p2_mage" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 4, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon 2, schema 7, regard_evidence 10, world_rule 2, time_authority 4, met_without_arrival 1, thread_change 3, quest_count 7, pc_inventory 3, object 1, engine_owned_fact 2, ambient 6, party_decision 1, regard_value 1, anchor_absent 1, guild_payout 1, anchor_first_contact 1, engine_recovery 1, regard_holder 2, engine_booked 2, engine_owned_combat 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 1 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 1 mit Erzähltext, 0 leer, 0 ohne Antwort; 1 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 34/82 Erstantworten ungültig (41.5 %); 34 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 90 | 10 | 1.3 s | 3.7 s | 14698 | 12800 | 131 | 46 | stop 90 | 0 |
| board | 4 | 1 | 6.3 s | 15.5 s | 3606 | 896 | 1316 | 188 | stop 4 | 0 |
| narrator | 75 | 0 | 4.6 s | 6.6 s | 13776 | 9216 | 530 | 71 | stop 75 | 1 |
| extract | 75 | 0 | 4.8 s | 8.3 s | 11573 | 8960 | 550 | 264 | stop 74 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 35:57 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 12.0 s) | 0:33 min |
| 82 Züge, Spiel (Senden bis HUD nach der Extraktion) | 22:41 min — Median 14.9 s, p90 20.6 s, max 133.0 s |
| 82 Züge, Spieler-Entscheidung | 7:53 min — Median 1.6 s, 34 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 3:23 min / 0:31 min / 6:40 min / 8:39 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 22.4 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 14:55 min, 80 Züge ≈ 29:49 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spieler | 37 | – | 131.0 s | 1.6 s |
| Spieler | 38 | – | 64.8 s | 1.6 s |
| Spieler | 41 | – | 63.4 s | 1.6 s |
| Spiel | 40 | – | 133.0 s | 14.9 s |
| Spiel | 35 | – | 48.0 s | 14.9 s |
| Provider extract | 40 | 116 | 77.4 s | 4.8 s |
| Provider extract | 36 | 106 | 76.4 s | 4.8 s |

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
