# Avereth Live-Test 20261210-172921Z-nt_p2_warrior_hud

## Kurzfassung

- **Ergebnis:** abgebrochen: unerwarteter UI-Zustand — turn 62: no reply after the message
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_warrior_hud („Naturtest Phase 2: free campaign (Warrior) (Mechanik-Naturtest, HUD)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Warrior: a straightforward fighter who likes clear jobs, fair pay and good gear.
- **Züge:** 62 · **Dauer:** 33:11 min · **LLM-Aufrufe der Engine/des Erzählers:** 175
- **Beobachtete Abdeckung:** 8 unterschiedliche gebuchte Reiseziele · 3 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 5
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 407ccc8cd3b3 (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8162, Start 14.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/M3-W-32041-T1/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/M3-W-32041-T1/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-172921Z-nt_p2_warrior_hud“, Seed 32041 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose the Warrior class. | Engine (Menü/Rückfrage) | creation_complete | Pick Warrior as base class in the creation menu | public roadside verge outside Ashbridge | 80/60 | 3.0 s |
| 2 | I pick Heavy Slash and Guard as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish creation with Warrior skills | public roadside verge outside Ashbridge | 85/60 | 2.7 s |
| 3 | I head into Ashbridge and make my way to the Adventurers' Guild to register as a new adventurer. | Erzähler | open_run_duration | Enter town and reach the Guild hall | Adventurers' Guild hall, Ashbridge | 85/60 | 30.4 s |
| 4 | "No questions — go ahead and read the stone." I pay the twenty gold registration fee and sign the ledger. | Erzähler | open_run_duration | Register at the Guild | Adventurers' Guild hall, Ashbridge | 85/60 | 20.6 s |
| 5 | I walk over to the board and read the four Novice notices. | Erzähler | open_run_duration | Check the Novice contract board | Adventurers' Guild hall, Ashbridge | 85/60 | 9.4 s |
| 6 | I take 'The Adder by the Sheepfold' notice and ask Tilda to accept it as an active contract. | Erzähler | open_run_duration | Take the novice adder contract | Adventurers' Guild hall, Ashbridge | 85/60 | 11.9 s |
| 7 | I set out from the south gate and follow the stream toward Betha Coulter's sheepfold, keeping an eye on the reeds and mud as Tilda described… | Erzähler | open_run_duration | Travel to the sheepfold to hunt the adder | the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge | 85/60 | 15.2 s |
| 8 | "That ditch behind the far pen looks right — I'll start there, watching for stillness in the reeds." I walk along the ditch edge with sword … | Erzähler | open_run_duration | Hunt the mire adder at the ditch | the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge | 85/60 | 89.0 s |
| 9 | "Then I'll follow the ditch south toward the flooded pastures, checking the reeds along the way." I walk downstream along the ditch, watchin… | Erzähler | open_run_duration | Follow the ditch toward the flooded pastures to find the adder | the flooded pastures | 85/60 | 14.2 s |
| 10 | I take the bleached egg shells and the half sheep's hoof from the hollow, then keep low and wait at the ramp's foot with sword ready, watchi… | Erzähler | open_run_duration | Gather sign, then ambush the adder at its haul-out | the flooded pastures | 85/60 | 11.9 s |
| 11 | I surge up from the mud and strike at the adder's head before it can decide. | Erzähler | open_run_duration | Start the fight with the mire adder | the flooded pastures | 85/60 | 9.8 s |
| 12 | I stride into the pool and swing at the adder's head. | Erzähler | open_run_duration | Step to ENGAGED and basic attack the adder | the flooded pastures | 84/60 | 10.3 s |
| 13 | I wipe down the sword, take the adder's proof and the contract slip, and walk back to Betha's farmstead to report the kill and collect her p… | Erzähler | open_run_duration | Turn in the adder contract at Betha's | Coulter's farmstead | 84/60 | 14.3 s |
| 14 | "The big mire adder, the one haunting your millpond — I killed it in the flooded pool. It's dead by the ramp there." | Erzähler | open_run_duration | Report the adder kill to Betha and collect the pay | Coulter's farmstead | 84/60 | 119.9 s |
| 15 | "The silver's fair, Betha. And aye to the hot compress — I'll hold still for it." | Erzähler | open_run_duration | Accept Betha's silver offer and her compress for the bite | Coulter's farmstead | 84/60 | 16.6 s |
| 16 | "I'll take the mutton joint if you'll cut it, Betha — and thank you for the compress." | Erzähler | open_run_duration | Accept the mutton and thank Betha before heading back | Coulter's farmstead | 84/60 | 71.8 s |
| 17 | I take the mutton joint and set off north along the track back to Ashbridge. | Erzähler | open_run_duration | Travel back to Ashbridge | Ashbridge | 84/60 | 29.3 s |
| 18 | I walk into the Guild hall and hand the sealed slip and the adder proof across the counter. "Here's the mire adder from Betha's sheepfold, o… | Erzähler | open_run_duration | Turn in the adder contract at the Guild hall | Adventurers' Guild hall, Ashbridge | 84/60 | 13.2 s |
| 19 | #assign VIT 2 WIL 2 STA 1 | System (Befehl) | open_run_duration | Spend the five free attribute points sensibly as a warrior | Adventurers' Guild hall, Ashbridge | 84/60 | 2.8 s |
| 20 | #assign VIT 2 WIL 2 STR 1 | System (Befehl) | open_run_duration | Spend the five free attribute points as a warrior | Adventurers' Guild hall, Ashbridge | 84/60 | 2.7 s |
| 21 | I walk over to the notice board and read the three notices pinned there. | Erzähler | open_run_duration | Look for a new novice-suitable contract | Adventurers' Guild hall, Ashbridge | 84/60 | 11.8 s |
| 22 | "Tilda, I'll take the Charred Ledger job — the burned tollhouse out at the verge. Mark me down for it." | Erzähler | open_run_duration | Accept the tollhouse ledger contract | Adventurers' Guild hall, Ashbridge | 84/60 | 13.5 s |
| 23 | "Just the mutton for now, Tilda. I'll be off to the tollhouse early tomorrow — the job's active and I've the slip. Any road I should ask at … | Erzähler | open_run_duration | Confirm the quest is active and plan the trip | Adventurers' Guild hall, Ashbridge | 84/60 | 11.0 s |
| 24 | I take the slip and head for Tanner's Row to ask the sister's family whether anyone's been poking round the burned tollhouse since the fire. | Erzähler | open_run_duration | Scout the tollhouse situation via the widow's family before travelling out | Tanner's Row | 84/60 | 53.9 s |
| 25 | "Thank you — I'll stop at the Wainwrights' farm on the way out tomorrow. If coin was kept there too, I'll have a careful look round before I… | Erzähler | open_run_duration | Gather details on the tollhouse situation and plan tomorrow's approach | Tanner's Row | 84/60 | 17.3 s |
| 26 | I thank them and head back toward the Guild hall to salt the mutton and get a good night's sleep before the early start. | Erzähler | open_run_duration | Rest and prepare for tomorrow's trip | Adventurers' Guild hall, Ashbridge | 100/68 | 35.3 s |
| 27 | I shoulder my gear and head out the west gate road toward the verge, keeping an eye out for the Wainwrights' farm a quarter mile under the t… | Erzähler | open_run_duration | Travel to the Wainwrights' farm en route to the tollhouse | Wainwrights' farm | 100/68 | 24.7 s |
| 28 | "A carried lantern — that's worth knowing. I'll go up the rise and have a look round the tollhouse, careful. If the family wants anything ca… | Erzähler | open_run_duration | Travel up to the burned tollhouse and scout it before entering | burned-out verge tollhouse | 100/68 | 71.6 s |
| 29 | I take the leather-bound toll ledger and pocket it, then have a closer look at the crouch-height tally on the plaster before checking the st… | Erzähler | open_run_duration | Take the quest ledger and examine the tally | burned-out verge tollhouse | 100/68 | 20.0 s |
| 30 | I take the iron candle-lantern from the hearthstone hollow, then head back down the rise toward the Guild hall to turn in the ledger — calli… | Erzähler | open_run_duration | Take lantern and return with the ledger for quest turn-in | Adventurers' Guild hall, Ashbridge | 100/68 | 30.6 s |
| 31 | "It was wedged under a burnt shelf by the counter — fire-fighting water got the lower third, but the cover's legible. Kept it wrapped, as yo… | Erzähler | open_run_duration | Answer Tilda and assign the 10 free stat points | Adventurers' Guild hall, Ashbridge | 100/68 | 14.8 s |
| 32 | #assign STR 3 VIT 2 INT 2 WIL 3 | System (Befehl) | open_run_duration | Spend the 10 free stat points (HUD still shows them unspent) | Adventurers' Guild hall, Ashbridge | 100/68 | 3.3 s |
| 33 | "Two clean jobs and hungry for a third, aye. Let's see the board." I walk over to the notice rail and read the five new notices, especially … | Erzähler | open_run_duration | Check the new Guild board notices | Adventurers' Guild hall, Ashbridge | 100/68 | 86.9 s |
| 34 | I take the Mire Adder notice off the rail and bring it to Tilda. "One grown adder south of the city suits me fine — sign me on for Coulter's… | Erzähler | open_run_duration | Accept the novice adder hunt contract | Adventurers' Guild hall, Ashbridge | 100/68 | 12.1 s |
| 35 | I pocket the stamped contract slip and head out of the Guild hall southward toward Coulter's sheepfold, keeping an eye on the ditch and reed… | Erzähler | open_run_duration | Travel to the sheepfold for the adder hunt | the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge | 100/72 | 13.6 s |
| 36 | I draw my blade and work my way along the near bank toward the sunning adder, looking for a crossing point or clean casting line. | Erzähler | open_run_duration | Engage the mire adder at the ditch | the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge | 100/72 | 20.1 s |
| 37 | I wade the shin-deep gravel crossing forty paces downstream, then creep back along the far bank toward the sunning adder with my blade ready… | Erzähler | open_run_duration | Cross the ditch and close on the adder | the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge | 100/72 | 18.6 s |
| 38 | I charge the last fifteen paces and strike at the adder's neck with my blade. | Erzähler | open_run_duration | Attack the mire adder | the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge | 99/72 | 16.2 s |
| 39 | "Then mind the dog while I look, or I'll search for the eggs myself — let's see what your pay runs to, or the Guild's." I wade back over the… | Erzähler |  | Search for the adder eggs under the bank | the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge | 99/72 | 57.3 s |
| 40 | I wade the mud off my boots and call across the water: "No eggs on the near bank — forty paces dug over, nothing but an old duck shell. If t… | Erzähler | open_run_duration | Offer to search the far bank where the adder lay, after failing on the near bank | the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge | 99/72 | 11.5 s |
| 41 | "The looking's free — the adder's work is paid, the eggs are yours. Let's walk the far bank together, then, and see what a snake would choos… | Erzähler | open_run_duration | Search far bank with the woman for the nest | the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge | 99/72 | 14.6 s |
| 42 | "A farmer's word is the wisest coin here. Break them, then — all twelve, before they hatch — and the adder's hide is the only trophy I'll ca… | Erzähler | open_run_duration | Agree with the farmer to destroy the adder eggs instead of keeping them | the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge | 99/72 | 16.2 s |
| 43 | "Then hear it plain, Betha: what's your price for skinning the adder's hide off for me at your rock? Name a total and I'll pay it before I c… | Erzähler | open_run_duration | Get a firm price for the skinning service | the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge | 99/72 | 9.6 s |
| 44 | "Six gold it is, Betha — four for the skinning, two for the salting and rolling. I'll hold the tail while you work, and the talk is thrown i… | Erzähler | open_run_duration | Accept the confirmed total price of 6 gold for Betha's skinning and preserving service | the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge | 99/72 | 16.6 s |
| 45 | I keep both hands on the tail and hold it steady while Betha finishes the peeling. | Erzähler | open_run_duration | Assist with the skinning so the hide comes off clean | the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge | 99/72 | 37.7 s |
| 46 | The work's done and the hide lies there for my seeing. I pay Betha the six gold — four for the skinning, two for the salt and roll — and tak… | Erzähler | open_run_duration | Buy the finished hide for the confirmed 6-gold total | the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge | 99/72 | 16.2 s |
| 47 | I set the hide back down and ask plainly: "Betha, name me one binding total with the coin word, so the trade is booked — 'six gold' for the … | Erzähler | open_run_duration | Get a binding offer so the purchase can be booked | the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge | 99/72 | 9.2 s |
| 48 | I say it back: six gold the salted and rolled hide — and I pay her the six gold and take the roll. | Erzähler | open_run_duration | Accept Betha's now-spoken binding total of six gold and pay in person | the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge | 99/72 | 20.4 s |
| 49 | The six gold is counted into her palm and I lift the salted and rolled hide off the rock. | Erzähler | open_run_duration | Complete the purchase and claim the hide | the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge | 99/72 | 14.5 s |
| 50 | #pay dec.pay.t46.1 | System (Befehl) | open_run_duration | Execute the booked 6-gold payment to Betha so the hide is mine | the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge | 99/72 | 3.4 s |
| 51 | The six gold are paid and booked, so I take the salted and rolled hide and thank Betha for the trade. I also gather the adder egg clutch fro… | Erzähler | open_run_duration | Collect the paid hide and the eggs, then return to the Guild | Adventurers' Guild hall, Ashbridge | 99/77 | 22.9 s |
| 52 | I hand Tilda the adder egg clutch and ask whether the Guild board has anything for them, or whether she knows a buyer who'd pay for adder eg… | Erzähler | open_run_duration | Turn in or sell the egg clutch and pick up new work | Adventurers' Guild hall, Ashbridge | 99/77 | 18.0 s |
| 53 | I take the Flooded-Pastures Boar notice from the board and call toward the open back room door, asking one of the clerks to register it for … | Erzähler | open_run_duration | Take the boar cull contract despite the empty desk | Adventurers' Guild hall, Ashbridge | 99/77 | 12.4 s |
| 54 | With the boar contract stamped active, I take the slip and head south out of the city toward the flooded pastures to hunt the tusked boar. | Erzähler | open_run_duration | Travel to the flooded pastures for the boar cull | the flooded pastures | 99/82 | 11.1 s |
| 55 | I follow the churned trail along the causeway toward the alders and reeds, spear ready, keeping to the rutted ground where the boar's prints… | Erzähler | open_run_duration | Hunt the contract boar along its trail | the flooded pastures | 99/82 | 16.8 s |
| 56 | The boar's trail is cold at the reeds, but the cattle east are grazing uneasy — I move that way along the waterline, watching their heads to… | Erzähler | open_run_duration | Read the cattle to locate the boar | the flooded pastures | 99/82 | 12.1 s |
| 57 | I follow the fresh crossing toward the tussock island, spear ready, moving slow and watching the reeds for any movement of the bedded boar. | Erzähler | open_run_duration | Approach the boar's likely bed on the island | the flooded pastures | 99/82 | 12.4 s |
| 58 | I begin the fight with a basic attack at the boar, keeping the spear point low and braced. | Erzähler |  |  | the flooded pastures | 99/82 | 11.0 s |
| 59 | I wade toward the boar, spear ready, closing the distance. | Erzähler | open_run_duration | Step closer to the boar to engage | the flooded pastures | 99/82 | 69.1 s |
| 60 | I step in and strike at the boar with my spear. | Erzähler | open_run_duration | Close to ENGAGED and attack the boar | the flooded pastures | 70/82 | 12.8 s |
| 61 | I take a Guard to protect myself while I recover my footing. | Erzähler | open_run_duration | Defend against the wounded boar's next attack | the flooded pastures | 63/82 | 13.9 s |
| 62 | I strike with Heavy Slash while the boar stands bleeding. | – | open_run_duration | Finish the boar with Heavy Slash | the flooded pastures | 63/82 | 21.0 s **no reply after the message** |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 8 (notiert vor Zug 9): Search failed PER check; Betha hints the ditch runs south to flooded pastures.
- zu Zug 14 (notiert vor Zug 15): Last report line was flagged WORLD TAKEOVER INCOMPLETE; retrying the report.
- zu Zug 20 (notiert vor Zug 21): Note: stat assign failed once because "STA" isn't a stat; corrected to STR.
- zu Zug 29 (notiert vor Zug 30): Quest goal marked done; lantern and splinter nest remain on the ground.
- zu Zug 31 (notiert vor Zug 32): Status bar still shows 10 free points after my last #assign — reissuing it.
- zu Zug 34 (notiert vor Zug 35): Note: the sealed-letter tollhouse notice is still unsigned-up by me; may revisit later.
- zu Zug 39 (notiert vor Zug 40): Search failed (PER check); adder's side of the ditch not yet searched. Tollhouse rumor and Doly request still open.
- zu Zug 41 (notiert vor Zug 42): World takeover incomplete — one line of the engine report unread; the visible results stand.
- zu Zug 42 (notiert vor Zug 43): Engine flags the skinning as an open purchase — a binding total is required before it counts. Eggs counted as destroyed; egg clutch item may still be on the ground despite the scene.
- zu Zug 45 (notiert vor Zug 46): Betha demands payment in person after the work; the trade tab still flags the offer as non-binding.
- zu Zug 46 (notiert vor Zug 47): Engine keeps refusing her stated 'six gold' as non-binding; earlier a payment card in the trade tab was suspected but not confirmed.
- zu Zug 48 (notiert vor Zug 49): Engine result flagged 'sell' rather than pay; the payment itself was not booked. Narrator shows coins taken and hide released; watch whether the trade panel updates before I carry it anywhere.
- zu Zug 49 (notiert vor Zug 50): HUD confirms pay control exists; narrator still blocks handoff until payment executes.
- zu Zug 51 (notiert vor Zug 52): Guild payout of 40 gold is booked (wallet 158).
- zu Zug 52 (notiert vor Zug 53): Tilda vanished mid-transaction after the 40-gold payout was booked; two clerks work the record shelves behind the hall.
- zu Zug 55 (notiert vor Zug 56): Two consecutive WORLD TAKEOVER INCOMPLETE warnings; engine results still stand.
- zu Zug 59 (notiert vor Zug 60): Last turn failed: HUD wanted an explicit target selection; I now select the boar as aim.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t12 | 12 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t35 | 38 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t56 | 60 | 1 | – | nein | – | offen |

## Quests

- **The Adder by the Sheepfold** — active (Zug 6) → completed (Zug 18), READY
  - Aufgabe: Kill 1 the big mire adder that has been taking lambs at Coulter's sheepfold at the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 the big mire adder that has been taking lambs at Coulter's sheepfold killed at the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge.
- **Cull the Quarry Weavers** — expired (Zug 26)
  - Aufgabe: Kill 3 the web-spinning burrow spiders nesting in the old quarry workings at the abandoned Ashbridge quarry cuts off the old quarry track. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 the web-spinning burrow spiders nesting in the old quarry workings killed at the abandoned Ashbridge quarry cuts off the old quarry track.
- **Clear Mossback Warrens, Level 1** — expired (Zug 26), Dungeon loc.mossback_warrens Ebene 1
  - Aufgabe: Clear level 1 of Mossback Warrens. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Mossback Warrens is clear.
- **The Charred Ledger of the Verge Tollhouse** — active (Zug 22) → completed (Zug 30)
  - Aufgabe: Recover a ledger left behind at the burned-out verge tollhouse and bring it back to the Guild hall for the client.
  - Endzustand: The ledger is in the Guild's hands, ready to be returned to the client who owns it.
- **Cull the Mire Adder at Coulter's Sheepfold** — active (Zug 34) → completed (Zug 51)
  - Aufgabe: Kill 1 mire adder at the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 mire adder killed at the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge.
- **Cull the Flooded-Pastures Boar** — active (Zug 53)
  - Aufgabe: Kill 1 old tusked boar at the flooded pastures. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 old tusked boar killed at the flooded pastures.

## Auffälligkeiten

- Zug 62 (Runner/UI): no reply after the message
- Zug 17, Nachricht 33 (planner_repaired): the planner's first answer needed a repair
- Zug 31, Nachricht 61 (stat_words): the player spent Stat Points in words, not with #assign; nothing was assigned (for review: did the story tell them as done?)
- Zug 46, Nachricht 91 (planner_repaired): the planner's first answer needed a repair
- Zug 49, Nachricht 97 (planner_repaired): the planner's first answer needed a repair
- Spieler: 6× keine gültige JSON-Entscheidung (Züge 15, 17, 38, 45, 46, 53)
- Einrichtung: reload restored test chat "Avereth Live 20261210-172921Z-nt_p2_warrior_hud" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon 1, ambient 2, regard_evidence 4, anchor_scope 1, object 1, anchor_absent 1, regard_holder 1, time_authority 1, offer 5, thread_change 3, anchor_value 1, schema 7, pc_inventory 2, world_rule 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 1 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 1 mit Erzähltext, 0 leer, 0 ohne Antwort; 1 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 6/73 Erstantworten ungültig (8.2 %); 6 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 58 | 3 | 1.7 s | 9.3 s | 15091 | 12800 | 128 | 44 | stop 58 | 0 |
| board | 3 | 1 | 10.9 s | 13.3 s | 3536 | 2816 | 1602 | 284 | stop 3 | 0 |
| narrator | 56 | 0 | 4.8 s | 10.7 s | 13652 | 352 | 476 | 70 | stop 56 | 1 |
| extract | 58 | 0 | 3.0 s | 17.9 s | 12022 | 8960 | 394 | 176 | stop 57, error 1 | 1 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 33:11 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 14.5 s) | 0:35 min |
| 62 Züge, Spiel (Senden bis HUD nach der Extraktion) | 23:55 min — Median 14.7 s, p90 57.3 s, max 119.9 s |
| 62 Züge, Spieler-Entscheidung | 5:35 min — Median 1.4 s, 6 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 4:42 min / 0:29 min / 7:25 min / 6:08 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 28.6 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 19:02 min, 80 Züge ≈ 38:04 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spieler | 3 | – | 70.1 s | 1.4 s |
| Spieler | 52 | – | 47.0 s | 1.4 s |
| Spieler | 46 | – | 41.9 s | 1.4 s |
| Spiel | 14 | – | 119.9 s | 14.7 s |
| Spiel | 8 | – | 89.0 s | 14.7 s |
| Spiel | 33 | – | 86.9 s | 14.7 s |
| Provider plan | 28 | 76 | 56.2 s | 1.7 s |
| Provider plan | 39 | 107 | 46.3 s | 1.7 s |
| Provider plan | 59 | 167 | 43.9 s | 1.7 s |
| Provider narrator | 8 | 19 | 73.2 s | 4.8 s |
| Provider narrator | 14 | 37 | 35.9 s | 4.8 s |
| Provider narrator | 33 | 89 | 34.7 s | 4.8 s |
| Provider extract | 14 | 38 | 68.8 s | 3.0 s |
| Provider extract | 16 | 46 | 50.8 s | 3.0 s |
| Provider extract | 33 | 90 | 46.1 s | 3.0 s |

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
