# Avereth Live-Test 20261210-163143Z-nt_p2_mage_hud

## Kurzfassung

- **Ergebnis:** abgebrochen: unerwarteter UI-Zustand — turn 81: Weltabgleich läuft; Text bleibt als Entwurf erhalten
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** mage (mage.arcane_bolt, mage.flame_lance) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_mage_hud („Naturtest Phase 2: free campaign (Mage) (Mechanik-Naturtest, HUD)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Mage: a curious scholar-adventurer who explores, asks questions and uses magic with care.
- **Züge:** 81 · **Dauer:** 38:18 min · **LLM-Aufrufe der Engine/des Erzählers:** 233
- **Beobachtete Abdeckung:** 9 unterschiedliche gebuchte Reiseziele · 2 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 6
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 5bbdab5e1cc4 (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8163, Start 14.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/M3-M-32045/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/M3-M-32045/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-163143Z-nt_p2_mage_hud“, Seed 32045 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose the Mage class. | Engine (Menü/Rückfrage) | creation_complete | Select Mage as base class | public roadside verge outside Glassmere | 80/60 | 2.8 s |
| 2 | I choose Arcane Bolt and Flame Lance as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation by picking two Mage skills | public roadside verge outside Glassmere | 80/72 | 2.7 s |
| 3 | I walk into Glassmere and look for the Adventurers' Guild to register as a new adventurer. | Erzähler | open_run_duration | Enter town and head for the Adventurers' Guild | Adventurers' Guild hall, Glassmere | 80/72 | 16.8 s |
| 4 | "No questions — here's the twenty gold for the fee." I pay the clerk and sign the slip to register as a Novice. | Engine (Menü/Rückfrage) | open_run_duration | Register at the Adventurers' Guild | Adventurers' Guild hall, Glassmere | 80/72 | 4.8 s |
| 5 | I pay the 20 gold registration fee to the clerk and sign the slip on the line. | Engine (Menü/Rückfrage) | open_run_duration | Register at the Adventurers' Guild (resolve the clarifying question) | Adventurers' Guild hall, Glassmere | 80/72 | 46.4 s |
| 6 | I buy the Guild registration from the Guild Registration Clerk at the counter for a total price of 20 gold: I hand her the 20 gold and sign … | Engine (Menü/Rückfrage) | open_run_duration | Pay the 20 gold registration fee explicitly as a purchase from the clerk | Adventurers' Guild hall, Glassmere | 80/72 | 11.6 s |
| 7 | I check the trade tab to find the pending offer with the Guild Registration Clerk. | Erzähler | open_run_duration | Inspect the trade panel to resolve the pending registration purchase | Adventurers' Guild hall, Glassmere | 80/72 | 7.8 s |
| 8 | I take the printed registration slip from the counter. | Erzähler | open_run_duration | Take the slip and inspect the trade tab to resolve the pending registration purchase | Adventurers' Guild hall, Glassmere | 80/72 | 15.9 s |
| 9 | I look at the trade tab to see the pending offer with the clerk. | Erzähler | open_run_duration | Inspect the pending trade offer for the Guild registration | Adventurers' Guild hall, Glassmere | 80/72 | 10.7 s |
| 10 | I pay the clerk 20 gold for the registration, sign the name line 'Alaric' with the pen and ink, and then touch the gray measuring stone thro… | Erzähler | open_run_duration | Complete Guild registration and use the measuring stone | Adventurers' Guild hall, Glassmere | 80/72 | 10.5 s |
| 11 | "Yes, please point out which notices are which." I walk over to the board and read the five notices. | Erzähler | open_run_duration | Get the clerk's guidance and read the contract board | Adventurers' Guild hall, Glassmere | 80/72 | 14.5 s |
| 12 | I take the wolf notice and accept the contract "Cull one wolf at north farm fields along the Glassmere countryside roads" at the board. | Erzähler | open_run_duration | Accept the novice-level wolf contract | Adventurers' Guild hall, Glassmere | 80/72 | 9.7 s |
| 13 | I set out from the Guild hall onto the Fenwardy road, heading north toward the farm fields past the second milestone. | Erzähler | open_run_duration | Travel toward the wolf contract grounds | north farm fields along the Glassmere countryside roads | 80/72 | 18.8 s |
| 14 | I greet the woman at the hut and ask whether she has seen the wolf, and where it might be hiding. | Erzähler | open_run_duration | Ask the local farmer about the wolf's whereabouts | north farm fields along the Glassmere countryside roads | 80/72 | 13.0 s |
| 15 | I thank her and walk across to the Henderson fold under the rowan, to ask about the weak lamb they want rid of as a lure. | Erzähler | open_run_duration | Get the lure lamb at the Henderson fold | north farm fields along the Glassmere countryside roads | 80/72 | 11.4 s |
| 16 | "I'll take the lamb for bait, then. Where's the best spot to set it and stay out of sight until dusk?" I go to the pen and pick up the weak … | Erzähler | open_run_duration | Get the lure lamb and ask where to set it | north farm fields along the Glassmere countryside roads | 80/72 | 12.1 s |
| 17 | I carry the lamb to the gap in the stone wall by the rowan and set it against the wall where the ground turns wet, then take my place behind… | Erzähler | open_run_duration | Set up the bait and ambush spot before dusk | north farm fields along the Glassmere countryside roads | 80/72 | 9.2 s |
| 18 | I keep still behind the stone, holding my watch and waiting for the wolf to come down along the wall to the lamb. | Erzähler | open_run_duration | Wait out the wolf's approach | north farm fields along the Glassmere countryside roads | 80/72 | 7.0 s |
| 19 | I stay frozen behind the stone, staff ready, and let it come around the bend — the moment it steps into view past the wall's corner, I cast … | Engine (Menü/Rückfrage) | open_run_duration | Ambush the wolf at the bend and strike first | north farm fields along the Glassmere countryside roads | 80/72 | 4.5 s |
| 20 | I wait until the wolf has fully stepped around the bend into view, then cast Arcane Bolt at the wolf itself, right before me in the field. | Engine (Menü/Rückfrage) | open_run_duration | Establish the wolf as the scene target before casting | north farm fields along the Glassmere countryside roads | 80/72 | 3.9 s |
| 21 | I check the present tab to see the known wolf and register it as my target. | Erzähler | open_run_duration | Inspect scene targets so the wolf can be attacked | north farm fields along the Glassmere countryside roads | 80/72 | 20.4 s |
| 22 | I ask the shepherdess about the old quarry past the gorse rise, then head that way along the tracks toward the Hendersons' farm. | Erzähler | open_run_duration | Follow the tracks to the quarry where the wolf lairs, hoping it becomes a present target t… | north farm fields along the Glassmere countryside roads | 80/72 | 15.8 s |
| 23 | I cast Arcane Bolt at Wolf A. | Erzähler | open_run_duration | Attack the wolf, now a registered scene target | north farm fields along the Glassmere countryside roads | 80/62 | 11.4 s |
| 24 | I tell the farmer the wolf is dead, then head back toward the Glassmere Adventurers' Guild to turn in the wolf cull contract — if I arrive w… | Erzähler | open_run_duration | Turn in the wolf cull at the Guild | Adventurers' Guild hall, Glassmere | 80/65 | 11.6 s |
| 25 | I check the Guild board for a new novice-suitable contract. | Erzähler | open_run_duration | Pick next contract from the board | Adventurers' Guild hall, Glassmere | 80/65 | 50.7 s |
| 26 | I accept the contract to recover the Academy's relief-slab chisel at the cleft mouth of Glimmerdeep Grotto, and ask the clerk whether the gr… | Erzähler | open_run_duration | Take the level-1 chisel recovery contract | Adventurers' Guild hall, Glassmere | 80/65 | 12.4 s |
| 27 | I pick up a waterskin of water at the market if one is cheap, then head out the north gate toward the stream farms, following the track up t… | Erzähler | open_run_duration | Travel north to the cleft mouth for the chisel contract | cleft mouth of Glimmerdeep Grotto | 80/69 | 15.6 s |
| 28 | I search the cleft mouth for the academy mason's chisel, checking among the abandoned survey gear and the fern-choked edges. | Erzähler | open_run_duration | Recover the chisel at the cleft mouth | cleft mouth of Glimmerdeep Grotto | 80/69 | 11.2 s |
| 29 | I take a few careful steps into the grotto mouth toward the glitter, searching the near passages for the chisel before the light fails. | Erzähler | open_run_duration | Search inside the grotto mouth before dark | Glimmerdeep Grotto | 80/72 | 16.9 s |
| 30 | I take the academy mason's chisel from the gravel spit at the stream's edge, then withdraw from the grotto mouth to the open cleft outside, … | Erzähler | open_run_duration | Recover the chisel and pull out before dark | cleft mouth of Glimmerdeep Grotto | 80/72 | 9.5 s |
| 31 | I set off down the track through the stream farms toward Glassmere, aiming to reach the farmer with the weak lamb before full dark, or faili… | Erzähler | open_run_duration | Return toward the farms and shelter before dark | Glassmere | 80/72 | 15.7 s |
| 32 | Before I leave the farm gate, I ask the farmer the total price for the meal of porridge and mutton with better tea, and take it if it's fair… | Erzähler | open_run_duration | Settle the promised meal price with the farmer before heading into town | Glassmere | 80/72 | 10.2 s |
| 33 | "Four gold the lot — agreed." I pay the farmer four gold and come in to eat, and let him hand the lamb to his wife. | Erzähler | open_run_duration | Buy the meal and chair by the stove for the agreed four gold | farmhouse kitchen | 80/72 | 12.1 s |
| 34 | "That same cleft. The chisel's safe, and one college man may come back poorer than he left." I eat while I talk, then ask him what the colle… | Erzähler | open_run_duration | Answer the farmer's question and learn what the academy men wanted | farmhouse kitchen | 80/72 | 33.6 s |
| 35 | "Just talk, likely. The forehall told a plainer story — boot-marks all one way, out, and a chalk arrow warning folk off the deeper crossing.… | Erzähler | open_run_duration | Share what the grotto showed and learn more of the college men | farmhouse kitchen | 80/72 | 100.6 s |
| 36 | "No deeper than the arrow — I took the chisel and came out, and thank you for the stove till morning." I accept the second cup and settle in… | Erzähler | open_run_duration | Accept shelter for the night and dig for leads on the college men | farmhouse kitchen | 85/72 | 16.4 s |
| 37 | I eat the offered breakfast with thanks, then set out for Glassmere to deliver the recovered mason's chisel and turn in the contract. | Erzähler | open_run_duration | Turn in the chisel contract at the Guild | Adventurers' Guild hall, Glassmere | 85/72 | 28.6 s |
| 38 | I take the chisel and slip back and ask the clerk's advice made plain — heading for the academy in the north quarter to have them verify the… | Erzähler | open_run_duration | Travel to the academy for chisel verification | Adventurers' Guild hall, Glassmere | 85/72 | 12.1 s |
| 39 | "Delivery, of a kind — a chisel I found at the Glimmerdeep cleft. I'm asking for whoever keeps the mason's roll, to have it attested as the … | Erzähler | open_run_duration | Ask Hobb at the gate for the keeper of the mason's roll | Adventurers' Guild hall, Glassmere | 85/72 | 14.7 s |
| 40 | I place the chisel in Drev's dusty palm and tell him where I took it from — the cleft mouth at Glimmerdeep — and what was lying around it: b… | Erzähler | open_run_duration | Hand the chisel to Magister Drev for attestation | Adventurers' Guild hall, Glassmere | 85/72 | 24.6 s |
| 41 | "Ask Hobb why nobody will say it. As for the road — the marks at the cleft ran out, not in. The salt will cost you what the apothecary pays … | Erzähler |  | Answer the apprentice honestly about Glimmerdeep and let the conversation finish | Adventurers' Guild hall, Glassmere | 85/72 | 17.9 s |
| 42 | "Alone, yes — and back down the same way. Though if your survey crew met something worth keeping quiet about, I'd hear it before I go up aga… | Erzähler | open_run_duration | Answer Hobb honestly and press for what the crew saw | Adventurers' Guild hall, Glassmere | 85/72 | 28.4 s |
| 43 | I check the trade offer shown before deciding my next move. | Erzähler | open_run_duration | Inspect the pending trade offer | Adventurers' Guild hall, Glassmere | 85/72 | 20.9 s |
| 44 | "Not yet — Drev wants the morning to stand at the academy's mason's roll before writing any word. I'll come back when he's given it. Until t… | Erzähler | open_run_duration | Report the attestation is pending and look for another novice contract | Adventurers' Guild hall, Glassmere | 85/72 | 14.0 s |
| 45 | "The Ledger Correction suits me while I wait on the academy — give me that one and make it active." | Erzähler | open_run_duration | Take the Ledger Correction contract at the Guild desk | Adventurers' Guild hall, Glassmere | 85/72 | 24.6 s |
| 46 | "Just spoken with, I'm afraid — Drev only asked me to come back to the third yard for his word on the chisel. Strike that one from my name a… | Erzähler | open_run_duration | Decline the Ledger Correction honestly and take the hornet nest contract instead | Adventurers' Guild hall, Glassmere | 85/72 | 20.3 s |
| 47 | I sit on a bench and wait for the clerk to read the warden's notice into the roll, and when she calls me back I'll take whatever hornet nest… | Erzähler | open_run_duration | Wait for the clerk to verify and activate the hornet nest contract | Adventurers' Guild hall, Glassmere | 85/72 | 15.0 s |
| 48 | "I take it as read." I sign along the line for the hornet nest contract — ten gold, no fire, by the sixth day. | Erzähler | open_run_duration | Accept and activate the hornet nest contract | Adventurers' Guild hall, Glassmere | 85/72 | 95.0 s |
| 49 | "Then show me the three proper Guild-posted hunts on the board — one of those will suit my morning instead." | Erzähler | open_run_duration | Ask for one of the three real hunts and get it made active | Adventurers' Guild hall, Glassmere | 85/72 | 21.9 s |
| 50 | "The wolf suits me — one beast, north farm fields, forty gold. Make that one active." | Erzähler | open_run_duration | Activate the wolf hunt contract | Adventurers' Guild hall, Glassmere | 85/72 | 40.9 s |
| 51 | I set out through the north gate and walk the farm fields and hedgerows of Northfields, watching for the lone wolf. | Erzähler | open_run_duration | Travel to the north farm fields and hunt the wolf | north farm fields along the Glassmere countryside roads | 85/72 | 104.8 s |
| 52 | I set the lamb behind me and ready my staff — I cast Flame Lance at the wolf. | Erzähler | open_run_duration | Start the fight and target the wolf | north farm fields along the Glassmere countryside roads | 85/56 | 20.1 s |
| 53 | I carry the pelt and fang and the lamb back through the north gate to the Guild hall and hand in the wolf contract slip for the forty gold. | Erzähler | open_run_duration | Turn in the wolf contract | Adventurers' Guild hall, Glassmere | 85/59 | 12.7 s |
| 54 | "Read out what's left on the board — and who's the farmer that lost this lamb? I'd like to return it." | Erzähler | open_run_duration | Ask about board jobs and return the lamb | Adventurers' Guild hall, Glassmere | 85/59 | 11.2 s |
| 55 | I take the gauge-pendant finder's job from the board — the widow Tull quarry contract — and then head out the north gate toward the Henderso… | Erzähler | open_run_duration | Accept quarry quest, return lamb to Henderson farm | Henderson farm | 85/63 | 14.3 s |
| 56 | "The gray one's dead — I took its pelt and fang to the Guild. Your lamb's here safe, and I owed it a walk back." I hand the lamb over toward… | Erzähler | open_run_duration | Return the lamb and report the wolf dead | Henderson farm | 85/63 | 14.3 s |
| 57 | I walk up to the house with him. "The gray one went down to Flame Lance, near the fold — but what's this about college men and the quarry?" | Erzähler | open_run_duration | Accept the promised meal and ask about the college men | farmhouse kitchen | 85/64 | 15.4 s |
| 58 | I take the offered seat and the meal, and ask them plainly: "What do you know of the widow Tull and her husband — was he one of the college … | Erzähler | open_run_duration | Learn more about the missing surveyor | farmhouse kitchen | 85/64 | 13.5 s |
| 59 | "Thank you for the meal and the warnings. I'll head down the cleft track by daylight and mind the flooded cuttings — the quarry, and whateve… | Erzähler | open_run_duration | Head for the old quarry | the old quarry past the gorse rise | 85/65 | 97.9 s |
| 60 | I approach the pale, squarish slab on the upper shelf, examining it and any carvings on it, and search around it carefully without stepping … | Erzähler | open_run_duration | Inspect the carved slab and search the quarry | the old quarry past the gorse rise | 85/65 | 11.1 s |
| 61 | I reach into the gorse and take the brass gauge-pendant, then pocket it carefully. | Erzähler | open_run_duration | Recover the quest item | the old quarry past the gorse rise | 85/65 | 11.9 s |
| 62 | I head back up the quarry track toward the farm while the light holds, aiming to reach the farmhouse before dark. | Erzähler | open_run_duration | Return toward the farmhouse with the pendant before nightfall | Henderson farm | 85/65 | 11.3 s |
| 63 | I show her the brass gauge-pendant. "Found this in the gorse by a carved slab on the upper shelf — fresh-disturbed ground, like someone prie… | Erzähler | open_run_duration | Report the find and learn what the pendant is | Henderson farm | 85/65 | 16.8 s |
| 64 | "Supper and the stove would be kind — I'll walk to Glassmere at first light and show the pendant at the Guild hall. And thank you: I'll say … | Erzähler | open_run_duration | Accept lodging and supper, plan Guild turn-in at dawn | Henderson farm | 85/65 | 19.9 s |
| 65 | I thank the farmwife and set out for Glassmere by the track — left at the rowan, straight along the fields. If I reach the city by midmornin… | Erzähler | open_run_duration | Travel to Glassmere and turn in the pendant quest | Glassmere | 85/69 | 27.5 s |
| 66 | I answer the clerk: "Past the gorse rise, in the gorse by a carved slab on the upper shelf of the old quarry — fresh-turned ground around it… | Erzähler | open_run_duration | Turn in the pendant at the Guild desk | Glassmere | 85/69 | 15.4 s |
| 67 | "Yes — book it as my turn-in, please. The pendant recovered and the quarry reached." I slide the pendant across the counter to her. | Erzähler | open_run_duration | Claim the fifty-five gold turn-in for the pendant quest | Glassmere | 85/69 | 26.1 s |
| 68 | "Book the partial, then — twenty-seven for the pendant, quarry searched but unreached. Close it out." | Erzähler | open_run_duration | Take the 27-gold partial turn-in | Glassmere | 85/69 | 13.7 s |
| 69 | I pat through my pouch and take out the printed contract slip from the board, laying it on the counter. "There's the slip. Mark it spent — t… | Erzähler | open_run_duration | Provide the contract slip so the clerk can close the partial payout | Glassmere | 85/69 | 23.8 s |
| 70 | #bag | System (Befehl) | open_run_duration | Check whether the real contract slip is in my bag | Glassmere | 85/69 | 3.9 s |
| 71 | I take the contract slip — the one with the accepting clerk's initials and contract number — from my pouch and lay it on the counter. "This … | Erzähler | open_run_duration | Turn in the quest with the correct contract slip | Glassmere | 85/69 | 69.5 s |
| 72 | I nod. "Flag it and send it up, then — the discrepancy and the pendant both. And while I'm here: that hornet-nest job for the wardens, ten g… | Erzähler | open_run_duration | Accept the clerk's flagging of the slip dispute and take the hornet-nest contract | Glassmere | 85/69 | 19.9 s |
| 73 | "That was the lot, thank you. I'll come back when the wardens' coin shows — unless there's other stamped, payable work on the board?" | Erzähler | open_run_duration | Ask for other available contracts before leaving the desk | Glassmere | 85/69 | 11.4 s |
| 74 | I step over toward the market woman and the young man. "The desk can settle this — the clerk's right there. Tell her about the purse." | Erzähler | open_run_duration | Help with the dispute at the door | Glassmere | 85/69 | 12.0 s |
| 75 | While the watchman handles it, I turn back to the clerk's desk. "The boar cull on Millbrook Commons — stamp that one for me, please. Four bo… | Erzähler | open_run_duration | Take the boar cull contract as stamped payable work | Glassmere | 85/69 | 11.2 s |
| 76 | I wait in the hall while the inquiry is written down, and once the book is shut, I return to the clerk's desk. "The boar cull on Millbrook C… | Erzähler | open_run_duration | Turn in and accept the boar cull contract after the inquiry closes | Glassmere | 85/69 | 19.0 s |
| 77 | "Then sign me the wardens' hornet work — that one I'll take now. And the raptor at the Old Gibbet Cross as well, if the deposit's standing. … | Erzähler | open_run_duration | Accept the hornet-nest contract and the raptor contract | Glassmere | 85/69 | 14.3 s |
| 78 | I ask the clerk to pay out the partial on the quarry pendant — twenty-seven gold, as it stands. | Erzähler | open_run_duration | Take the partial payout on the pendant contract | Glassmere | 85/69 | 16.3 s |
| 79 | "Since the counter's quiet, I'll not linger. Point me to the wardens' office in the Gate Quarter — I'll ask after their ten gold myself, and… | Erzähler | open_run_duration | Ask where the wardens' office is and head there about the hornet job | Wardens' office in the Gate Quarter | 85/70 | 14.4 s |
| 80 | I knock and step into the wardens' office. "Goodman — I'm the one who asked at the Guild after your hornet-nest job. Has the ten-gold deposi… | Erzähler | open_run_duration | Ask at the wardens' office about the hornet-job deposit | Wardens' office in the Gate Quarter | 85/70 | 13.6 s |
| 81 | "Aye, just now — fist-sized and bigger, up by the third bracket, with a haze of wings about it. I'll come back when the board says paid. Is … | – | open_run_duration | Confirm the nest's state, promise to return for the hornet job when paid, ask for other av… |  |  | 0.0 s **Weltabgleich läuft; Text bleibt als Entwurf erhalten** |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zum Start (notiert vor Zug 1): HUD shows no listed class-selection control; tabs are closed during creation, so I pick via message.
- zu Zug 2 (notiert vor Zug 3): HUD tabs are all closed/available; German labels in status bar despite English game text.
- zu Zug 3 (notiert vor Zug 4): There was a 'Warenangebot' and an incomplete world-takeover notice this turn; will check the result.
- zu Zug 4 (notiert vor Zug 5): System asked to clarify payment with whom and at what price; repeating the offer explicitly.
- zu Zug 5 (notiert vor Zug 6): The System's clarify prompt demands explicit buyer/seller, goods and total price; my earlier payments were not framed that way, so nothing changed hands yet.
- zu Zug 6 (notiert vor Zug 7): The System keeps returning CLARIFY even for fully specified buys; the HUD shows a trade tab and the turn was not sent ('Gespeichert'), so I'll look at the offer there.
- zu Zug 8 (notiert vor Zug 9): The trade tab shows 1 pending entry; the registration has not gone through yet.
- zu Zug 10 (notiert vor Zug 11): Registration purchase finally confirmed: 20 gold paid, plate issued, Power Rank F. The status bar still shows the German UI, which may have caused earlier sending problems.
- zu Zug 19 (notiert vor Zug 20): System refused the attack: active scene is still 'Shepherdess At The North Fields Hut \| Farmer'; the wolf is known but not a registered scene target.
- zu Zug 20 (notiert vor Zug 21): System insists the active scene is 'Shepherdess At The North Fields Hut \| Farmer' while the wolf is only 'known' — the ambush may need scene registration via the present tab.
- zu Zug 21 (notiert vor Zug 22): Narrator garbled badly (repeated 'sustained' text) but readable content: I crossed the ford; shepherdess says the wolf's den is in the old quarry past the gorse rise. System still shows wolf as 'known' only, not present — scene may need travel to the quarry.
- zu Zug 22 (notiert vor Zug 23): Wolf A is now the active scene target with HP 23/23, so the earlier targeting problem is resolved.
- zu Zug 27 (notiert vor Zug 28): Waterskin not bought (no agreed offer); travel to the cleft succeeded anyway. 5 free stat points remain unassigned.
- zu Zug 29 (notiert vor Zug 30): The search already found the chisel wedged in the gravel spit past the first bend; the doubled glass-note and the cloak-shaped thing wait deeper, so retreating after taking it.
- zu Zug 30 (notiert vor Zug 31): Turn 29's takeover left turn 30's chisel pickup confirmed; dungeon gate offer (10 gold) seen but unused. Wolf lead still open at the farm.
- zu Zug 31 (notiert vor Zug 32): Narrator pushed Alaric to Glassmere, but HUD still shows farmer present and price open, so I address the meal first.
- zu Zug 33 (notiert vor Zug 34): Arrival at the kitchen was confirmed by narration after the purchase; HUD still listed the kitchen as location, consistent. 5 free stat points still unassigned.
- zu Zug 34 (notiert vor Zug 35): Meal purchase confirmed at 4 gold (coin 56). The two robed men went down into the grotto itself in spring and are a standing mystery lead.
- zu Zug 36 (notiert vor Zug 37): Recovery confirmed overnight: HP 85/85, MP 72, 56 gold, 5 free stat points still unassigned.
- zu Zug 37 (notiert vor Zug 38): Contract turn-in refused: roll cannot match this chisel to the lost one; clerk points to the academy in the north quarter for attestation.
- zu Zug 38 (notiert vor Zug 39): HUD still lists Guild hall as location though narration has me at the academy gate speaking with Hobb — consistent with prior lag pattern.
- zu Zug 40 (notiert vor Zug 41): HUD lags again, still showing Guild hall while we are at the academy; quest still shows open though Drev promised attestation word.
- zu Zug 42 (notiert vor Zug 43): Warenangebot (1) panel appeared; HUD still lags, showing Guild hall while we are at the academy.
- zu Zug 43 (notiert vor Zug 44): Warenangebot (5) panel exists but the clerk finds no trade logged against me — likely a display oddity; will check tab-trade once before relying on it.
- zu Zug 44 (notiert vor Zug 45): The board offers five jobs; the hornet nest is cheapest and the ledger correction fits my ties to the academy and Drev.
- zu Zug 45 (notiert vor Zug 46): The Ledger Correction cannot be accepted by the engine — the board notice does not exist there; answered the clerk honestly instead.
- zu Zug 48 (notiert vor Zug 49): Hornet nest is not activatable: no client deposit behind it — clerk keeps the notice and will stamp it if the money turns up.
- zu Zug 49 (notiert vor Zug 50): Board panel shows quests as Warenangebot with Annehmen buttons — the wolf and gauge-pendant jobs are within my level; the two big hunts warn L4+.
- zu Zug 50 (notiert vor Zug 51): Wolf contract is confirmed ACTIVE; the overreach notice means I must do the travel myself.
- zu Zug 51 (notiert vor Zug 52): My earlier Flame Lance attempt was rejected — no such HUD control, combat not yet opened; opening it now.
- zu Zug 56 (notiert vor Zug 57): World takeover flagged incomplete last turn; possible swapped turn content — will watch for consistency.
- zu Zug 58 (notiert vor Zug 59): WORLD TAKEOVER INCOMPLETE flag again on turn 57 — report partially unread; results otherwise consistent.
- zu Zug 61 (notiert vor Zug 62): Quest marked READY for turn-in despite odd 'cannot be recovered' partial text; pendant confirmed pocketed.
- zu Zug 67 (notiert vor Zug 68): Engine called the turn-in 'not at a Guild hall' despite the desk scene; the clerk now offers the partial booking.
- zu Zug 68 (notiert vor Zug 69): Engine keeps refusing quest.turn_in with 'not at a Guild hall' even mid-desk scene; the slip may be the missing record — checking inventory would confirm it.
- zu Zug 69 (notiert vor Zug 70): The clerk wants the issued contract slip, not the board notice; quest shows READY for turn-in but the engine keeps refusing 'not at a Guild hall'.
- zu Zug 71 (notiert vor Zug 72): The slip isn't standing in Alaric's name; payout goes to the front office for days. Payout is logged as a debt lead; nest job must be done by day six.
- zu Zug 74 (notiert vor Zug 75): Hornet-nest job still blocked on the wardens' deposit; two contracts are stampable now.
- zu Zug 75 (notiert vor Zug 76): The stamp was refused while the inquiry was open; the clerk will give it once the record is closed.
- zu Zug 77 (notiert vor Zug 78): Both board listings vanished to one big fellow in an afternoon; watchman's record may show it. Hornet job still waits on the wardens' deposit.
- zu Zug 80 (notiert vor Zug 81): World takeover was incomplete again this turn, but the warden clerk's answers came through clearly.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t18 | 23 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t47 | 52 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Cull Boars Rooting the Mill Common** — expired (Zug 37)
  - Aufgabe: Kill 3 adult wild boars at the commons and mill paths of Millbrook, a half-day east of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 adult wild boars killed at the commons and mill paths of Millbrook, a half-day east of Glassmere.
- **Drive Down the Carrion Birds at the Old Gibbet Cross** — expired (Zug 37)
  - Aufgabe: Kill 4 aggressive carrion raptors roosting at the cross at the Old Gibbet Cross where the south road meets the verges. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 aggressive carrion raptors roosting at the cross killed at the Old Gibbet Cross where the south road meets the verges.
- **Secure Glimmerdeep Grotto, Level 1** — expired (Zug 37), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Cull one wolf at north farm fields along the Glassmere countryside roads** — active (Zug 12) → completed (Zug 24), READY
  - Aufgabe: Kill 1 wolf at north farm fields along the Glassmere countryside roads. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 wolf killed at north farm fields along the Glassmere countryside roads.
- **The Academy's Relief-Slab Chisel at the Cleft** — active (Zug 26) → abandoned (Zug 46)
  - Aufgabe: The academy's survey crew left a mason's chisel at the Glimmerdeep cleft mouth when the last registration shift scattered. The academy wants the chisel back at the Guild hall; what the cleft holds is left to the one who goes.
  - Endzustand: The academy's chisel is recovered from the cleft mouth of Glimmerdeep Grotto and brought back to the Guild hall.
- **Wolf in the North Farm Fields — Take the Lone Raider** — active (Zug 50) → completed (Zug 53), READY
  - Aufgabe: Kill 1 wolf at north farm fields along the Glassmere countryside roads. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 wolf killed at north farm fields along the Glassmere countryside roads.
- **Clear Glimmerdeep Grotto, Level 1** — withdrawn (Zug 46), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **A Surveyor's Gauge-Pendant at the Old Quarry** — active (Zug 55), READY
  - Aufgabe: Her late husband worked the old quarry past the gorse rise and never came home with his brass gauge-pendant. Whoever can find it at the quarry and bring it back to the Guild hall earns her thanks and the posted pay.
  - Endzustand: The brass gauge-pendant is returned to the Guild hall for the widow Tull.

## Auffälligkeiten

- Zug 81 (Runner/UI): Weltabgleich läuft; Text bleibt als Entwurf erhalten
- Zug 4, Nachricht 7 (planner_repaired): the planner's first answer needed a repair
- Zug 5, Nachricht 9 (planner_repaired): the planner's first answer needed a repair
- Zug 6, Nachricht 11 (planner_repaired): the planner's first answer needed a repair
- Zug 34, Nachricht 67 (planner_repaired): the planner's first answer needed a repair
- Zug 45, Nachricht 89 (planner_repaired): the planner's first answer needed a repair
- Spieler: 12× keine gültige JSON-Entscheidung (Züge 24, 29, 38, 47, 53, 54, 72, 73, 74, 78, 79, 80)
- Server: Generation failed AbortError: The operation was aborted.
- Einrichtung: reload restored test chat "Avereth Live 20261210-163143Z-nt_p2_mage_hud" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 1 Aufruf(e) mit finish_reason "length" (Nr. 53 narrator)

System-Panels: CLARIFY 3, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: schema 7, guild_canon 2, ambient 7, regard_evidence 2, attack_commitment 2, thread_change 6, offer 2, pc_inventory 6, dungeon_way 1, quest_goal 3, world_rule 3, thread_source 2, engine_recovery 1, anchor_first_contact 2, engine_owned_detail 1, anchor_scope 1, anchor_value 1, engine_owned_fact 1, time_authority 2, engine_owned_memory 1, board_stable_player 2.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 1 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 1 mit Erzähltext, 0 leer, 0 ohne Antwort; 1 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 12/87 Erstantworten ungültig (13.8 %); 12 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 82 | 5 | 1.4 s | 6.2 s | 15334 | 12800 | 116 | 50 | stop 82 | 0 |
| board | 2 | 0 | 8.5 s | 9.9 s | 3430 | 1408 | 1412 | 22 | stop 2 | 0 |
| narrator | 73 | 0 | 4.6 s | 12.3 s | 13629 | 256 | 501 | 76 | stop 72, length 1 | 1 |
| extract | 76 | 0 | 3.1 s | 11.2 s | 11882 | 8960 | 477 | 230 | stop 75 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 38:18 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 14.5 s) | 0:35 min |
| 81 Züge, Spiel (Senden bis HUD nach der Extraktion) | 27:44 min — Median 14.4 s, p90 33.6 s, max 104.8 s |
| 81 Züge, Spieler-Entscheidung | 5:57 min — Median 1.3 s, 12 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 4:40 min / 0:17 min / 10:11 min / 7:40 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 25.0 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 16:38 min, 80 Züge ≈ 33:16 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spieler | 67 | – | 54.1 s | 1.3 s |
| Spieler | 81 | – | 49.3 s | 1.3 s |
| Spieler | 13 | – | 47.1 s | 1.3 s |
| Spiel | 51 | – | 104.8 s | 14.4 s |
| Spiel | 35 | – | 100.6 s | 14.4 s |
| Spiel | 59 | – | 97.9 s | 14.4 s |
| Provider plan | 71 | 203 | 43.4 s | 1.4 s |
| Provider plan | 5 | 7 | 37.3 s | 1.4 s |
| Provider narrator | 35 | 96 | 79.9 s | 4.6 s |
| Provider narrator | 59 | 170 | 66.2 s | 4.6 s |
| Provider extract | 51 | 147 | 75.1 s | 3.1 s |
| Provider extract | 48 | 138 | 66.3 s | 3.1 s |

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
