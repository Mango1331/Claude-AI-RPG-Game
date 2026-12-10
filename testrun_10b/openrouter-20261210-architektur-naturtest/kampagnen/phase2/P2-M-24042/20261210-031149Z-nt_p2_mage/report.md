# Avereth Live-Test 20261210-031149Z-nt_p2_mage

## Kurzfassung

- **Ergebnis:** abgebrochen: unerwarteter UI-Zustand — turn 66: no reply after the message
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** mage (mage.arcane_bolt, mage.arcane_ward) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_mage („Naturtest Phase 2: free campaign (Mage)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Mage: a curious scholar-adventurer who explores, asks questions and uses magic with care.
- **Züge:** 66 · **Dauer:** 22:12 min · **LLM-Aufrufe der Engine/des Erzählers:** 181
- **Beobachtete Abdeckung:** 7 unterschiedliche gebuchte Reiseziele · 4 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 4
- **Profil unverändert:** **nein** · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | d75211cebfd5 (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8162, Start 11.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/P2-M-24042/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/P2-M-24042/api/v1/models: 439 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-031149Z-nt_p2_mage“, Seed 24042 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Mage as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select Mage class in creation menu | public roadside verge outside Glassmere | 80/60 | 2.8 s |
| 2 | I choose Arcane Bolt and Arcane Ward as my two skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation with two starter skills | public roadside verge outside Glassmere | 80/72 | 2.7 s |
| 3 | I walk into Glassmere and head to the Adventurers' Guild to register as a new adventurer. | Erzähler | open_run_duration | Enter town and register at the Guild | Adventurers' Guild hall, Glassmere | 80/72 | 34.2 s |
| 4 | "Yes, I'll go ahead — here is twenty gold, and the name is Alaric." I pay and sign the ledger. | Erzähler | open_run_duration | Register at the Guild (20 gold) | Adventurers' Guild hall, Glassmere | 80/72 | 21.7 s |
| 5 | I walk to the notice board and read the five Novice-level notices. | Erzähler | open_run_duration | Read the contract board | Adventurers' Guild hall, Glassmere | 80/72 | 15.4 s |
| 6 | I'll take the Bent Milestone contract — I say to the clerk, "The Bent Milestone by the Cleft Road looks right for me. I'll accept it." | Erzähler | open_run_duration | Accept the Bent Milestone delivery contract | Adventurers' Guild hall, Glassmere | 80/72 | 15.4 s |
| 7 | "Just the one, thank you — I'm off to the Northgate now." I take the contract slip and leave the Guild, heading out through the Northgate on… | Erzähler | open_run_duration | Travel north to the Bent Milestone | Bent Milestone on the Cleft Road | 80/72 | 11.6 s |
| 8 | I examine the milestone's worn lettering and the treeline briefly, then walk back south along the Cleft Road through the Northgate to the Gu… | Erzähler | open_run_duration | Return to the Guild and turn in the Bent Milestone contract | Adventurers' Guild hall, Glassmere | 80/72 | 14.2 s |
| 9 | "Thanks. I'll glance at the board again before heading out — maybe something with a bit more to it this time." I walk over and read the five… | Erzähler | open_run_duration | Take a second contract from the board | Adventurers' Guild hall, Glassmere | 80/72 | 14.1 s |
| 10 | "The wolf cull suits me — four heads at Millhollow. I'll accept the Cull the Millhollow Wolf Pack contract," I say to the clerk. | Erzähler | open_run_duration | Accept the Millhollow wolf cull contract | Adventurers' Guild hall, Glassmere | 80/72 | 11.1 s |
| 11 | I take the slip and head out through the Northgate, taking the west road past the sheep-folds toward Millhollow. | Erzähler | open_run_duration | Travel west toward Millhollow for the wolf cull | Millhollow pastures at the edge of the Glassmere countryside | 80/72 | 20.0 s |
| 12 | I ask the shepherd, "Show me where the tracks head into the gully — and have you seen how many, roughly?" | Erzähler | open_run_duration | Gather wolf details before hunting | Millhollow pastures at the edge of the Glassmere countryside | 80/72 | 13.2 s |
| 13 | "Then evening it is. While I wait, I'll scout up the gully to the fork and see the caves for myself — I'll keep clear of anything that looks… | Erzähler | open_run_duration | Scout the gully by daylight, then wait for evening | old peat-cutting caves in the west bank of the gully | 80/72 | 18.9 s |
| 14 | The caves tell me nothing at noon. I climb back out of the gully and go to the shepherd's barn to wait out the afternoon with the dogs until… | Erzähler | open_run_duration | Take shelter until evening hunt | the shepherd's barn by the mill | 80/72 | 13.9 s |
| 15 | I settle on the straw with the dogs and ask Wynn, "Your father said six heads? What makes you think four or less?" — I'll stay at the barn u… | Erzähler | open_run_duration | Pass the afternoon at the barn and learn more, then hunt at dusk | old peat-cutting caves in the west bank of the gully | 80/72 | 11.7 s |
| 16 | I move away from the caves and take cover downwind at the fork, listening for the dogs and watching the trail as dusk settles in. | Erzähler | open_run_duration | Wait in ambush at dusk for the pack | old peat-cutting caves in the west bank of the gully | 80/72 | 13.0 s |
| 17 | I cast my bolt spell at the alert third wolf. | Erzähler | open_run_duration | Open combat on the wolf that spotted me | old peat-cutting caves in the west bank of the gully | 37/62 | 9.2 s |
| 18 | I cast Arcane Bolt at Grey Wolf B, the big one biting my shoulder. | Erzähler | open_run_duration | Kill the pack leader | old peat-cutting caves in the west bank of the gully | 29/52 | 8.2 s |
| 19 | I strike Grey Wolf A with my staff, aiming a Basic Attack at its head to break its grip. | Erzähler | open_run_duration | Continue the last wolf | old peat-cutting caves in the west bank of the gully | 21/52 | 10.9 s |
| 20 | I cast Arcane Bolt at Grey Wolf A to finish it. | Erzähler | open_run_duration | Kill the last wolf | old peat-cutting caves in the west bank of the gully | 21/42 | 9.7 s |
| 21 | #assign VIT 3 WIL 2 | System (Befehl) | open_run_duration | Spend level-up points to shore up durability after the fight | old peat-cutting caves in the west bank of the gully | 21/42 | 3.0 s |
| 22 | I stay alert at the fork, staff in hand, watching the trail toward the fold-line in case a fourth wolf comes down. | Erzähler | open_run_duration | Hunt the fourth wolf for the contract | old peat-cutting caves in the west bank of the gully | 21/42 | 12.2 s |
| 23 | I cast Arcane Bolt at the big wolf on the ridge above the gully. | Erzähler | open_run_duration | Hunt the fourth wolf for the contract | old peat-cutting caves in the west bank of the gully | 21/42 | 8.0 s |
| 24 | I advance up the west arm toward the big wolf, closing into range before casting Arcane Bolt. | Erzähler | open_run_duration | Close distance so the LONG-range wolf can be engaged | old peat-cutting caves in the west bank of the gully | 21/32 | 13.2 s |
| 25 | I gather the pelts and fangs from all four wolves, then head back down the trail toward Millhollow to turn in the contract. | Erzähler | open_run_duration | Collect loot and return to the Guild for turn-in | Millhollow pastures at the edge of the Glassmere countryside | 21/33 | 14.7 s |
| 26 | "All four of them," I tell the old shepherd. "They're dead by the stream up the west arm. Is there somewhere warm I can rest here tonight, o… | Erzähler | open_run_duration | Report the kill to the shepherd and ask about shelter before heading to the Guild | Millhollow pastures at the edge of the Glassmere countryside | 21/33 | 18.6 s |
| 27 | I hold my ground beside the old shepherd, staff in hand, keeping between the young wolf and Wynn, and wait to see what it does. | Erzähler | open_run_duration | Face the new wolf threat carefully at the fold | Millhollow pastures at the edge of the Glassmere countryside | 21/33 | 15.8 s |
| 28 | "A warm night and broth sound welcome — what's the total price for the wool-shed and the meal?" I follow the shepherd inside once the wolf i… | Erzähler | open_run_duration | Confirm lodging price, then rest safely at the fold | the shepherd's barn by the mill | 21/34 | 17.2 s |
| 29 | I finish the broth and bread, thank Wynn and the shepherd, put a few coins in the crock by the door, then settle onto the straw bed and slee… | Erzähler | open_run_duration | Rest overnight at the wool-shed before turning in the contract at Millhollow | the shepherd's barn by the mill | 105/80 | 10.9 s |
| 30 | I thank Wynn and the shepherd for the hospitality, then take the track toward Millhollow to turn in the wolf contract at the Guild. | Erzähler | open_run_duration | Travel to Millhollow and report the completed contract | Adventurers' Guild hall, Glassmere | 105/80 | 53.4 s |
| 31 | I take the plate back and read the five fresh notices on the board, looking for what's posted and what each pays. | Erzähler | open_run_duration | Review the new Guild board before choosing a next contract | Adventurers' Guild hall, Glassmere | 105/80 | 16.4 s |
| 32 | "Tell me about the Chandler's Ladle job — what's the desk know on those peat caves?" | Erzähler | open_run_duration | Learn about the ladle contract before accepting it | Adventurers' Guild hall, Glassmere | 105/80 | 14.6 s |
| 33 | "Then I'll take the Chandler's Ladle contract." I accept it at the counter and check it shows as active. | Erzähler | open_run_duration | Accept the ladle retrieval contract | Adventurers' Guild hall, Glassmere | 105/80 | 11.8 s |
| 34 | I pocket the slip, check my supplies and gear one last time, and head out the drove gate toward the west bank of the gully to find the broke… | Erzähler | open_run_duration | Travel out to the peat-cutting caves for the ladle contract | old peat-cutting caves in the west bank of the gully | 105/80 | 14.7 s |
| 35 | I follow the peat track down toward the nearest gallery mouth and search inside for the copper ladle, watching the flooded cuttings as I go. | Erzähler | open_run_duration | Explore the workings for the ladle | old peat-cutting caves in the west bank of the gully | 105/80 | 22.8 s |
| 36 | I carry the ladle out of the gallery and head back along the peat track toward Millhollow to turn in the contract at the Guild counter. | Erzähler | open_run_duration | Return to Millhollow and turn in the ladle contract | Adventurers' Guild hall, Glassmere | 105/80 | 26.2 s |
| 37 | #bag | System (Befehl) | open_run_duration | Verify what the engine records as held after the contradictory turn-in | Adventurers' Guild hall, Glassmere | 105/80 | 3.1 s |
| 38 | #quests | System (Befehl) | open_run_duration | Check the ladle contract's recorded state after the turn-in | Adventurers' Guild hall, Glassmere | 105/80 | 3.1 s |
| 39 | I take the ladle back from the counter and head out the drove gate again toward the old peat-cutting caves by the broken sluice; on arrival,… | Erzähler | open_run_duration | Reach the recorded peat caves properly so the turn-in can register, then search for the la… | old peat-cutting caves in the west bank of the gully | 105/80 | 19.0 s |
| 40 | I carry the ladle back along the peat track to Millhollow and, at the Guild counter, hand over the copper tallow ladle to complete the Chand… | Erzähler | open_run_duration | Turn in the ladle contract with the ladle in hand after properly reaching the caves | Adventurers' Guild hall, Glassmere | 105/80 | 15.3 s |
| 41 | I pick the ladle back up, accept that the contract is closed as the clerk says, and ask if I can take the Cull the Reed-Bank Serpents contra… | Erzähler | open_run_duration | Move past the blocked turn-in and take a new novice contract | Adventurers' Guild hall, Glassmere | 105/80 | 15.8 s |
| 42 | "Yes, I'll take the Cull the Reed-Bank Serpents contract. Please log it and stamp the slip in my name." | Erzähler | open_run_duration | Accept the serpents cull contract at the counter | Adventurers' Guild hall, Glassmere | 105/80 | 13.6 s |
| 43 | I take the stamped slip and head out the river gate, following the outflow stream down to the south mere's east shore to find the water-ward… | Erzähler | open_run_duration | Travel to the serpent cull site and meet the water-warden | the reed banks along the Glassmere outflow stream | 105/80 | 19.7 s |
| 44 | I ask Tewson to point me to the punt and row it out toward the reed line to begin the cull. | Erzähler | open_run_duration | Reach the reed beds by punt to hunt the serpents | the reed banks along the Glassmere outflow stream | 105/80 | 13.4 s |
| 45 | I brace against the bow and cast a Frost Bolt at the rising serpent's head as it closes on the hull. | Erzähler | open_run_duration | Engage the engaged serpent from the punt | the reed banks along the Glassmere outflow stream | 105/80 | 11.3 s |
| 46 | I swing the push-pole two-handed at the serpent's head as it strikes at the hull. | Erzähler | open_run_duration | Defend the punt and fight the engaged serpent with a held weapon since Frost Bolt is unkno… | the reed banks along the Glassmere outflow stream | 97/80 | 13.8 s |
| 47 | I cast Arcane Bolt at the serpent to finish it off. | Erzähler | open_run_duration | Kill the nearly dead serpent with the confirmed stronger attack | the reed banks along the Glassmere outflow stream | 97/70 | 15.8 s |
| 48 | I call back to Tewson that one is down and ask if the second has been spotted near the eel traps, then pole the punt back toward the reed li… | Erzähler | open_run_duration | Continue the cull: report to Tewson and hunt the second serpent | the reed banks along the Glassmere outflow stream | 97/70 | 12.0 s |
| 49 | I pole back to shore and land where Tewson is, then ask him to help me haul the dead serpent in and take its skin and fang as proof for the … | Erzähler | open_run_duration | Secure the kill and report to Tewson | the reed banks along the Glassmere outflow stream | 97/70 | 17.8 s |
| 50 | I ask Tewson whether the Guild counts a full cull at two kills or whether one more is enough, and mention I'll give the reeds another sweep … | Erzähler | open_run_duration | Clarify cull count and hunt the remaining serpent | the reed banks along the Glassmere outflow stream | 97/70 | 17.6 s |
| 51 | I thank the courier for the tip and pole out toward the warm shallows by the second stile to hunt the last serpent before the light goes. | Erzähler | open_run_duration | Hunt the remaining serpent at the second stile shallows | the reed banks along the Glassmere outflow stream | 97/70 | 21.1 s |
| 52 | I hold the punt steady and cast Arcane Bolt at the serpent as it charges the hull. | Erzähler | open_run_duration | Fight the second serpent with the ranged spell before it can board | the reed banks along the Glassmere outflow stream | 93/61 | 11.9 s |
| 53 | I pole back to Tewson and land, then ask him to help me haul in this second carcass before I head back to the Guild to turn in the cull. | Erzähler | open_run_duration | Secure the second kill and head toward turn-in | the reed banks along the Glassmere outflow stream | 93/61 | 25.1 s |
| 54 | I rinse the bite at the well bucket and wrap it, then take the towpath up to Glassmere and turn in the cull at the Adventurers' Guild desk. | Erzähler | open_run_duration | Treat the bite and travel to the Guild to turn in the serpent cull | Adventurers' Guild hall, Glassmere | 93/65 | 15.6 s |
| 55 | I ask the clerk what contracts she has on the board suitable for a mage of my standing, and whether she's heard anything of the missing merc… | Erzähler | open_run_duration | Look for a new novice-suitable contract and ask about the courier rumor | Adventurers' Guild hall, Glassmere | 93/65 | 20.0 s |
| 56 | I take the Millhollow wolf cull contract from the clerk, then ask if lodging can be had nearby since the light is nearly gone. | Engine (Menü/Rückfrage) | open_run_duration | Accept novice wolf hunt and find lodging for the night | Adventurers' Guild hall, Glassmere | 93/65 | 10.9 s |
| 57 | Yes, take the board's new 'Thin the Wolf Pack at Millhollow' contract, then ask the clerk where lodging can be had nearby. | Erzähler | open_run_duration | Accept the new wolf cull contract and find a bed | Adventurers' Guild hall, Glassmere | 93/65 | 29.8 s |
| 58 | I ask the clerk to confirm the wolf contract is ACTIVE in her ledger, then take the towpath to the Chandler's Rest and ask for a room for th… | Erzähler | open_run_duration | Verify quest active and secure lodging | The Chandler's Rest | 93/66 | 29.4 s |
| 59 | I take the room for one gold and the hot joint supper for two, and pay the innkeeper three gold. | Erzähler | open_run_duration | Buy room and supper at the confirmed prices | The Chandler's Rest | 93/66 | 21.2 s |
| 60 | I eat the supper when it arrives, then go up to the room and sleep until morning. | Erzähler | open_run_duration | Eat and rest overnight | The Chandler's Rest | 115/80 | 22.2 s |
| 61 | I buy the porridge if the innkeeper names a price, eat it, then set out for the pastures past the drove gate at Millhollow to hunt the wolve… | Erzähler | open_run_duration | Breakfast, then travel to the wolf cull grounds | Millhollow pastures at the edge of the Glassmere countryside | 115/80 | 15.6 s |
| 62 | I cast Flame Lance at the wolf at the fence. | Erzähler | open_run_duration | Attack the spotted wolf | Millhollow pastures at the edge of the Glassmere countryside | 115/80 | 12.4 s |
| 63 | #skills | System (Befehl) | open_run_duration | Find out which attack spells I actually know | Millhollow pastures at the edge of the Glassmere countryside | 115/80 | 3.4 s |
| 64 | I cast Arcane Bolt at the wolf at the fence corner. | Engine (Menü/Rückfrage) | open_run_duration | Attack the wolf with a known spell | Millhollow pastures at the edge of the Glassmere countryside | 115/80 | 4.2 s |
| 65 | I follow the fresh wolf tracks along the peat track toward the gully, staff ready, looking for the wolf to reappear. | Erzähler | open_run_duration | Track and hunt wolves toward 3/3 | Millhollow pastures at the edge of the Glassmere countryside | 115/80 | 23.7 s |
| 66 | I keep the gully rim between us, take aim from the slope's edge, and cast Arcane Bolt at Grey Wolf J, the young one. | – | open_run_duration | Open the wolf fight at range against the weakest target | Millhollow pastures at the edge of the Glassmere countryside | 115/80 | 29.7 s **no reply after the message** |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 3 (notiert vor Zug 4): Engine result showed a 'Warenangebot (1)' — possibly an offer panel appeared; will check.
- zu Zug 4 (notiert vor Zug 5): Warenangebot (1) engine result seen earlier was unresolved; registration confirmed instead.
- zu Zug 12 (notiert vor Zug 13): Shepherd warns the pack (6–8, one large leader) dens in peat caves on the west bank and hunts only at evening; noon approach risks cornered-wolf fights.
- zu Zug 13 (notiert vor Zug 14): PER search of the caves failed — no den confirmed; pack location still unknown beyond the gully.
- zu Zug 14 (notiert vor Zug 15): ACTION NOT POSSIBLE earlier was 'arrival pending' — barn reached this turn; waiting for evening still unconfirmed.
- zu Zug 17 (notiert vor Zug 18): Wolf C is dead; B and A have engaged bites, taking heavy damage — HP 37/85.
- zu Zug 20 (notiert vor Zug 21): Combat won: 3 wolves, +360 XP, Level 3; contract shows 3/4 kills so one more wolf needed; HP 21/85, MP 42/72.
- zu Zug 21 (notiert vor Zug 22): #assign consumed 5 points but reports 5 left — HUD next turn will clarify.
- zu Zug 23 (notiert vor Zug 24): Engine confirms the wolf is at LONG range; Arcane Bolt only reaches MEDIUM, so I must move first.
- zu Zug 26 (notiert vor Zug 27): ENGINE shows a new combat scene active (Grey Wolf E, LONG, HP 32) and an open price for the wool-shed lodging that I must ask for once safe.
- zu Zug 27 (notiert vor Zug 28): Engine still lists Grey Wolf E as an active scene despite the narration having it leave; the lodging price remains unnamed and must be asked for explicitly.
- zu Zug 28 (notiert vor Zug 29): The shepherd refuses payment for the lodging outright; the engine still has not resolved the young wolf as a threat, though the scene seems over.
- zu Zug 29 (notiert vor Zug 30): HP/MP fully restored overnight; contract shows 4/4 defeated, turn-in still pending at the Guild.
- zu Zug 33 (notiert vor Zug 34): Contract confirmed active; two miles out the drove gate, signpost is a broken sluice; wolf sign reported in the gully this week.
- zu Zug 34 (notiert vor Zug 35): HUD REACH part seems satisfied by arrival; the unresolved young-wolf threat entry persists.
- zu Zug 36 (notiert vor Zug 37): Narrator and clerk completed the turn-in and paid 55, but the ENGINE RESULT refused it: ladle not found and location not reached; a WORLD TAKEOVER INCOMPLETE warning suggests a sync failure.
- zu Zug 38 (notiert vor Zug 39): Engine still lists the contract active and both parts open despite the clerk completing the turn-in; ladle and coins remain in the bag. I am carrying the ladle back out to satisfy the REACH condition.
- zu Zug 39 (notiert vor Zug 40): Search of the flooded cuttings failed but the ladle is already held; REACH part still shows open despite arrival.
- zu Zug 40 (notiert vor Zug 41): Engine still shows the ladle contract active with both parts open despite two cave visits and a stamped turn-in; the clerk confirmed payment and closure. Treating the clerk's ledger as settled and moving on.
- zu Zug 41 (notiert vor Zug 42): Clerk explicitly requires saying so at the counter before logging; engine still shows ladle contract active despite clerk's closure — treating it as settled unless it blocks again.
- zu Zug 42 (notiert vor Zug 43): Serpent contract now ACTIVE (0/2). Ladle contract still shows both parts open in HUD despite clerk's confirmed closure; treating as settled.
- zu Zug 45 (notiert vor Zug 46): Frost Bolt is not a known skill; must use confirmed abilities or weapons only.
- zu Zug 46 (notiert vor Zug 47): A second wake is approaching; Arcane Bolt is a known skill (27–33).
- zu Zug 54 (notiert vor Zug 55): Cull turned in for 40 gold; peat caves lead partially progressed but ladle not recovered.
- zu Zug 56 (notiert vor Zug 57): System clarified my earlier wolf-cull wording; confirmed the intent is the new Novice contract.
- zu Zug 60 (notiert vor Zug 61): The hot joint supper was paid but never delivered/eaten — purchase stands at -3 gold despite the engine's 'not in that amount' refusals.
- zu Zug 62 (notiert vor Zug 63): Flame Lance cast failed — not a known skill; need to check real skill list before fighting.
- zu Zug 65 (notiert vor Zug 66): Three wolves now aware at the gully; search succeeded on PER 5 vs 6.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t17 | 17 | 3 | – | nein | 3 | gewonnen, 360 XP |
| enc.t23 | 24 | 1 | – | nein | 1 | gewonnen, 75 XP |
| enc.t43 | 46 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t49 | 52 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Marsh Serpent at the Reed Banks** — expired (Zug 30)
  - Aufgabe: Kill 1 marsh serpent at the reed banks along the Glassmere outflow stream. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 marsh serpent killed at the reed banks along the Glassmere outflow stream.
- **Cull the Millhollow Wolf Pack** — active (Zug 10) → completed (Zug 30), READY
  - Aufgabe: Kill 4 grey wolf at Millhollow pastures at the edge of the Glassmere countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 grey wolf killed at Millhollow pastures at the edge of the Glassmere countryside.
- **Tusker Trouble in the South Orchards** — expired (Zug 30)
  - Aufgabe: Kill 3 wild boar at the south orchards and hedgerows outside Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 wild boar killed at the south orchards and hedgerows outside Glassmere.
- **Clear Glimmerdeep Grotto, Level 1** — expired (Zug 30), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **The Bent Milestone by the Cleft Road** — active (Zug 6) → completed (Zug 8), READY
  - Aufgabe: Walk the cleft road north toward Glimmerdeep and reach the old bent milestone where the road leaves the stream.
  - Endzustand: A Guild adventurer has stood at the bent milestone on the cleft road and reported back from it.
- **Cull the Reed-Bank Serpents** — active (Zug 42) → completed (Zug 54), READY
  - Aufgabe: Kill 2 marsh serpent at the reed banks along the Glassmere outflow stream. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 marsh serpent killed at the reed banks along the Glassmere outflow stream.
- **Thin the Wolf Pack at Millhollow** — active (Zug 57)
  - Aufgabe: Kill 3 grey wolf at Millhollow pastures at the edge of the Glassmere countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 grey wolf killed at Millhollow pastures at the edge of the Glassmere countryside.
- **The Chandler's Ladle in the Peat Caves** — active (Zug 33)
  - Aufgabe: Odric left his copper tallow ladle behind while sheltering from a storm in the old peat-cutting caves in the west bank of the gully; bring it back to the Guild hall.
  - Endzustand: The copper tallow ladle is recovered from the old peat-cutting caves and returned to the Guild hall for Odric Salt-Tallow.

## Auffälligkeiten

- Zug 66 (Runner/UI): no reply after the message
- Zug 4, Nachricht 7 (planner_repaired): the planner's first answer needed a repair
- Seitenfehler: Service Unavailable     at sendOpenAIRequest (http://127.0.0.1:8162/scripts/openai.js:3199:19)     at async sendGenerationRequest (http://127.0.0.1:8162/script.js:6118:16)
- Hinweis (error): API returned an errorService Unavailable
- Spieler: 13× keine gültige JSON-Entscheidung (Züge 8, 10, 18, 23, 35, 39, 40, 44, 51, 54, 60, 62, 65)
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
- Einrichtung: reload restored test chat "Avereth Live 20261210-031149Z-nt_p2_mage" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: engine_owned_fact 4, regard_evidence 3, ambient 1, schema 5, world_rule 4, time_authority 1, offer 2, pc_inventory 2, engine_owned_combat 1, quest_goal 5, quest_count 1, object 1, attack_commitment 2, thread_change 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 13/66 Erstantworten ungültig (19.7 %); 13 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 61 | 1 | 1.9 s | 4.8 s | 15022 | 12800 | 119 | 51 | stop 61 | 0 |
| board | 4 | 2 | 11.1 s | 13.6 s | 4023 | 2624 | 1296 | 191 | stop 4 | 0 |
| narrator | 58 | 0 | 5.0 s | 6.7 s | 13354 | 8960 | 470 | 63 | stop 57 | 0 |
| extract | 58 | 0 | 4.3 s | 11.0 s | 11658 | 8960 | 356 | 171 | stop 58 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 22:12 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 11.5 s) | 0:30 min |
| 66 Züge, Spiel (Senden bis HUD nach der Extraktion) | 17:13 min — Median 14.6 s, p90 25.1 s, max 53.4 s |
| 66 Züge, Spieler-Entscheidung | 1:47 min — Median 1.3 s, 13 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:30 min / 0:43 min / 5:02 min / 5:02 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 17.3 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 11:31 min, 80 Züge ≈ 23:02 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 30 | – | 53.4 s | 14.6 s |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach **verändert: /tmp/avereth-st-sandbox/SillyTavern/data/default-user/settings.json (content changed), /tmp/avereth-st-sandbox/SillyTavern/data/default-user/OpenAI Settings/Avereth Narrator V4.json (time changed), /tmp/avereth-st-sandbox/SillyTavern/data/default-user/characters/Avereth V4.png (content changed), /tmp/avereth-st-sandbox/SillyTavern/data/default-user/worlds/Avereth World Lore v0.15.json (time changed)**.
- Profilordner insgesamt (386 Dateien, Größe und Zeit): **Unterschiede**: 59 neu, 23 entfernt, 164 geändert (/tmp/avereth-st-sandbox/SillyTavern/data/default-user/backups/chat_avereth_v4_20261210-032521.jsonl, /tmp/avereth-st-sandbox/SillyTavern/data/default-user/backups/chat_avereth_v4_20261210-032531.jsonl, /tmp/avereth-st-sandbox/SillyTavern/data/default-user/backups/chat_avereth_v4_20261210-032542.jsonl, /tmp/avereth-st-sandbox/SillyTavern/data/default-user/backups/chat_avereth_v4_20261210-032553.jsonl, /tmp/avereth-st-sandbox/SillyTavern/data/default-user/backups/chat_avereth_v4_20261210-032604.jsonl, /tmp/avereth-st-sandbox/SillyTavern/data/default-user/backups/chat_avereth_v4_20261210-032615.j…). Lief dein eigenes SillyTavern parallel? Der Runner schreibt dort nie.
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
