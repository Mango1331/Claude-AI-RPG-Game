# Avereth Live-Test 20261210-195951Z-nt_p2_mage_hud

## Kurzfassung

- **Ergebnis:** abgebrochen: Fehler im Runner — player failure: remote completion unknown (HTTP 200: no terminal player response). No retry sent.
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** mage (mage.arcane_bolt, mage.blink) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_mage_hud („Naturtest Phase 2: free campaign (Mage) (Mechanik-Naturtest, HUD)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Mage: a curious scholar-adventurer who explores, asks questions and uses magic with care.
- **Züge:** 42 · **Dauer:** 13:57 min · **LLM-Aufrufe der Engine/des Erzählers:** 110
- **Beobachtete Abdeckung:** 7 unterschiedliche gebuchte Reiseziele · 4 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 5
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 6f94354d9066 (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8161, Start 12.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/M3-M-32059/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/M3-M-32059/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-195951Z-nt_p2_mage_hud“, Seed 32059 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Mage as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select Mage class in creation menu | public roadside verge outside Glassmere | 80/60 | 3.4 s |
| 2 | I choose Arcane Bolt and Blink as my two skills. | Engine (Menü/Rückfrage) | open_run_duration | Complete character creation | public roadside verge outside Glassmere | 80/72 | 3.3 s |
| 3 | I walk into Glassmere and head for the Adventurers' Guild to register as a new adventurer. | Erzähler | open_run_duration | Enter town and register at the Guild | Adventurers' Guild hall, Glassmere | 80/72 | 23.1 s |
| 4 | "Alaric. Yes, tell me the fee terms plain before I decide." | Erzähler | open_run_duration | Ask the clerk about registration terms before paying the 20 gold fee | Adventurers' Guild hall, Glassmere | 80/72 | 19.3 s |
| 5 | "Then sign me up, please — twenty gold for the registration, and I'll take the rank reading for one gold more." | Erzähler | open_run_duration | Pay 21 gold: register and get Power Rank reading | Adventurers' Guild hall, Glassmere | 80/72 | 19.8 s |
| 6 | I place one gold coin in the clerk's palm for the rank reading. | Erzähler | open_run_duration | Pay the clerk the 1 gold fee for the rank reading | Adventurers' Guild hall, Glassmere | 80/72 | 20.1 s |
| 7 | #pay dec.pay.t6.1 | System (Befehl) | open_run_duration | Pay the clerk's confirmed 1-gold fee for the rank reading | Adventurers' Guild hall, Glassmere | 80/72 | 3.3 s |
| 8 | Thanking the clerk, I take my plate and walk over to the Novice contract board to see what notices are posted. | Erzähler | open_run_duration | Look for a suitable novice contract on the board | Adventurers' Guild hall, Glassmere | 80/72 | 12.5 s |
| 9 | "Looking, mostly — the feral dog on the verge seems the right size for a first job." I take the Feral Dog contract slip and accept it. | Erzähler | open_run_duration | Accept the level-1 feral dog contract from the board | Adventurers' Guild hall, Glassmere | 80/72 | 37.8 s |
| 10 | I head out the north road toward the verge, keeping an eye on the grass for the feral dog. | Erzähler | open_run_duration | Travel north to hunt the feral dog | the roadside verge outside Glassmere | 80/72 | 18.3 s |
| 11 | I step closer and cast Arcane Bolt at the dog. | Erzähler | open_run_duration | Step into MEDIUM range and attack with Arcane Bolt | the roadside verge outside Glassmere | 80/62 | 15.7 s |
| 12 | The dog is down. I wipe my staff clean and head back down the north road to the Guild hall to turn in the feral dog contract. | Erzähler | open_run_duration | Return to Guild hall to turn in the READY feral dog contract | Adventurers' Guild hall, Glassmere | 80/65 | 13.5 s |
| 13 | I have 5 free attribute points — I assign them with #assign INT 2 WIL 2 VIT 1. | Erzähler | open_run_duration | Spend free stat points, then consider the next contract | Adventurers' Guild hall, Glassmere | 80/65 | 11.5 s |
| 14 | #assign INT 2 WIL 2 VIT 1 | System (Befehl) | open_run_duration | Re-assign the 5 free stat points, as the HUD still shows them unspent | Adventurers' Guild hall, Glassmere | 80/65 | 3.3 s |
| 15 | I take the wolves at Hollowmere contract from the board — a pack count hunt suits my magic better than a tusker. | Erzähler | open_run_duration | Accept the Hollowmere wolves contract | Adventurers' Guild hall, Glassmere | 80/65 | 11.2 s |
| 16 | I set out from the Guild and travel to Hollowmere Pastures to hunt the wolves worrying the flock. | Erzähler | open_run_duration | Travel to the Hollowmere contract area | the pasture-lands and wood-edge of Hollowmere | 80/70 | 13.0 s |
| 17 | I greet the shepherd. "I'm Alaric, from the Guild — I've come about the wolves taking your lambs. What can you tell me about where and when … | Erzähler | open_run_duration | Talk to the shepherd about the wolf problem | the pasture-lands and wood-edge of Hollowmere | 80/70 | 18.0 s |
| 18 | "I'd rather not gamble on a fourth night. Show me where they drag the lambs into the wood — I'd like to see the tracks and maybe find where … | Erzähler | open_run_duration | Ask the shepherd to show the drag trail into the wood and propose tracking the wolves' eat… | the pasture-lands and wood-edge of Hollowmere | 80/70 | 20.0 s |
| 19 | I follow the firebreak rides toward the dense oak stand where the wolf headed, moving carefully and keeping my eyes open for tracks or a den… | Erzähler | open_run_duration | Track the wolf toward its den in daylight | denser stand of oaks | 80/71 | 12.8 s |
| 20 | I follow the rank smell deeper into the oak stand, moving slowly and quietly, ready with a spell if something shows itself. | Erzähler | open_run_duration | Track the wolf scent deeper into the stand | denser stand of oaks | 80/71 | 14.8 s |
| 21 | I take the eaten lamb remains and then set a careful watch from downwind above the den entrance, waiting to see if the wolf returns while I … | Erzähler | open_run_duration | Collect evidence, watch the den from downwind to plan the pack fight | denser stand of oaks | 80/71 | 15.4 s |
| 22 | From my concealed spot downwind, I loose an Arcane Bolt at the waiting wolf. | Erzähler | open_run_duration | Ambush Grey Wolf B with a first spell to begin the contract fight | denser stand of oaks | 66/61 | 10.6 s |
| 23 |  | Erzähler | open_run_duration | Finish the wounded wolf with Arcane Bolt | denser stand of oaks | 66/51 | 8.2 s |
| 24 | I assign my 5 free stat points to INT 2 WIL 3, then quickly loot any further items from the den entrance before withdrawing from the hollow … | Erzähler | open_run_duration | Spend level-up points and leave the dangerous den area | along the firebreak rides | 66/52 | 25.1 s |
| 25 | #assign WIL 3 INT 2 | System (Befehl) | open_run_duration | Spend the 5 free stat points with the required command | along the firebreak rides | 66/52 | 3.2 s |
| 26 | I walk on along the firebreak rides toward Hollowmere village; once there, I get my arm bound properly and look for a room for the night. | Erzähler | open_run_duration | Return to Hollowmere, treat the wounded arm, find lodging | the Wool Shears | 66/60 | 22.6 s |
| 27 | I accept the landlord's offer and pay 8 gold for the room, stew, and breakfast, then eat and sleep until morning. | Erzähler | open_run_duration | Take the confirmed inn offer and rest overnight | the Wool Shears | 66/60 | 9.5 s |
| 28 | I take the landlord's confirmed price: twelve gold for the bed, stew, and breakfast. I pay, eat the stew, and sleep until morning. | Erzähler | open_run_duration | Accept the binding 12-gold inn offer and rest overnight | the Wool Shears | 66/60 | 16.2 s |
| 29 | I accept the landlord's binding offer of 4 gold for the bed, stew, and breakfast, pay it, eat the stew, and sleep until morning. | Engine (Menü/Rückfrage) | open_run_duration | Book the inn and rest overnight at the confirmed price | the Wool Shears | 66/60 | 6.1 s |
| 30 | I accept the 12 gold bundle for the bed, stew, bread, and breakfast. I pay it, eat the stew, and sleep until morning. | Erzähler | open_run_duration | Book the inn at the named 12-gold price and rest overnight | the Wool Shears | 66/60 | 17.5 s |
| 31 | I accept the landlord's plain offer: four gold for the bed, stew, bread, and breakfast. I pay it, eat the stew, and sleep until morning. | Erzähler | open_run_duration | Book the inn at the confirmed 4-gold offer and rest overnight | the Wool Shears | 95/124 | 15.5 s |
| 32 | I eat the breakfast, then head out to the Hollowmere pastures to continue hunting the wolves worrying the flock. | Erzähler | open_run_duration | Continue the wolf contract | the pasture-lands and wood-edge of Hollowmere | 95/124 | 17.9 s |
| 33 | I examine the fresh tracks and the marked boulder without entering the wood, then decide whether the sign suggests one wolf or a pack. | Erzähler | open_run_duration | Read the sign before tracking into the stand | the pasture-lands and wood-edge of Hollowmere | 95/124 | 14.1 s |
| 34 | I follow the fresh track line into the oak stand, moving slowly with my staff ready, watching for the big lone wolf. | Erzähler | open_run_duration | Track the big lone wolf into the wood | denser stand of oaks | 95/124 | 23.7 s |
| 35 | I keep my distance and study the dark gap beneath the root plate from a few paces off, staff raised, before I go any nearer. | Erzähler | open_run_duration | Search the wolf's den area carefully without getting ambushed | denser stand of oaks | 95/124 | 17.7 s |
| 36 | I raise my staff and cast Arcane Bolt at the big grey wolf as it steps out of the den. | Erzähler | open_run_duration | Fight the big wolf to advance the wolf contract | denser stand of oaks | 52/114 | 14.3 s |
| 37 | I cast Arcane Bolt at the wounded wolf again. | Erzähler | open_run_duration | Finish the big wolf with magic before it bleeds me out | denser stand of oaks | 52/104 | 10.3 s |
| 38 | #assign INT 2 WIL 2 VIT 1 | System (Befehl) | open_run_duration | Spend level-up points, then plan next step toward the 4/4 wolf count | denser stand of oaks | 52/104 | 3.3 s |
| 39 | I take a step back toward the fern corridor and listen for the wolf that answered the howl, checking the pasture-side before I decide to pre… | Erzähler | open_run_duration | Assess the stand before hunting the remaining wolves | denser stand of oaks | 52/104 | 13.7 s |
| 40 | I step closer and cast Arcane Bolt at the young wolf while it is still unaware. | Erzähler | open_run_duration | Close to range and ambush the unaware wolf with Arcane Bolt | denser stand of oaks | 52/95 | 14.4 s |
| 41 | I follow the fresh trail's direction only long enough to confirm no fifth wolf is close, then turn south along the ride toward Hollowmere Pa… | Erzähler |  | Sweep briefly for a fifth wolf, then start back to turn in the contract | along the firebreak rides | 52/96 | 11.0 s |
| 42 | I spend my level-up points with #assign INT 2 WIL 2 VIT 1. | Erzähler | open_run_duration | Spend the five free stat points | along the firebreak rides | 52/96 | 14.6 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zum Start (notiert vor Zug 1): Status bar and narrator are in German while interface examples are English; cosmetic only.
- zu Zug 5 (notiert vor Zug 6): The engine did not book the reading as part of the registration purchase; the clerk is present and quoted one gold, so paying him directly now.
- zu Zug 7 (notiert vor Zug 8): Rank reading paid and completed; registration plate received. HUD is stale (still 09:15, older wallet).
- zu Zug 10 (notiert vor Zug 11): Combat scene active: Feral Brown Dog A, HP 23, LONG range.
- zu Zug 12 (notiert vor Zug 13): HUD shows Level 2 and 5 free points; HUD MP 65/72 differs from last engine result 62/72 — engine result is authoritative.
- zu Zug 13 (notiert vor Zug 14): Status bar still shows 5 free points and MP 65/72 after my #assign — the previous engine result seems not to have registered it.
- zu Zug 14 (notiert vor Zug 15): Stat points confirmed spent; HP 80/90, MP 65/96 still below full — may need rest or meal later.
- zu Zug 17 (notiert vor Zug 18): A threat note places the feral dog I killed earlier now watching me from the hedge gap — odd, since I left it dead on the verge; also HUD still lists the feral dog quest as acceptable.
- zu Zug 20 (notiert vor Zug 21): Den found; pack absent (days-old scent). Contract needs L4+ wolf kills but reported minimum exceeds my level 2 — risky.
- zu Zug 21 (notiert vor Zug 22): Contract requires L4+ kills and the present Grey Wolf B counts; fight at level 2 vs a 41 HP MEDIUM wolf is risky — plan to fight from range/cover.
- zu Zug 27 (notiert vor Zug 28): Landlord raised the earlier 8-gold quote to a binding 12; other farmers suggest the price is inflated.
- zu Zug 28 (notiert vor Zug 29): Engine confirms a binding 4-gold price while narration and earlier lines said 12; taking the engine figure.
- zu Zug 32 (notiert vor Zug 33): The wolf's remains from my earlier kill are gone and the quarry marked a boulder — deliberate behavior, possibly a new individual. Contract count still 1/4, reported levels exceed mine.
- zu Zug 35 (notiert vor Zug 36): The wolf counts toward the contract (L4–7, 1/4 done). It is aware and stepping out — likely hostile fight ahead.
- zu Zug 37 (notiert vor Zug 38): Wolf C defeated; contract at 2/4; a single low howl answered from deeper in the stand — possibly more wolves nearby; I'm at half HP before casting more.
- zu Zug 38 (notiert vor Zug 39): HP 52/105, MP 104/148 after two bites; howl answered from inside the stand — more wolves may be present.
- zu Zug 39 (notiert vor Zug 40): HUD refused Arcane Bolt at LONG range; the closer move and the cast go together this turn.
- zu Zug 40 (notiert vor Zug 41): Contract slip reads READY per narration, but engine still shows 3/4 — turning in only after the count updates.
- zu Zug 41 (notiert vor Zug 42): Contract slip says READY per narration, but the engine still shows 3/4 — I will trust the engine count, not the slip.
- zu Zug 42 (notiert vor dem Ende): The #assign failed — an ACTIVE SCENE blocked it, so the 5 points are still free. Grey Wolf E (L4+, counts toward the contract) stands at LONG range.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t10 | 11 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t20 | 22 | 1 | – | ja | 1 | gewonnen, 300 XP |
| enc.t32 | 36 | 1 | – | ja | 1 | gewonnen, 510 XP |
| enc.t35 | 40 | 1 | – | ja | 1 | gewonnen, 420 XP |

## Quests

- **Feral Dog on the Guild Verge** — active (Zug 9) → completed (Zug 12), READY
  - Aufgabe: Kill 1 feral dog at the roadside verge outside Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 feral dog killed at the roadside verge outside Glassmere.
- **Wolves Worrying the Flock at Hollowmere Pastures** — active (Zug 15)
  - Aufgabe: Kill 4 grey wolf at the pasture-lands and wood-edge of Hollowmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 grey wolf killed at the pasture-lands and wood-edge of Hollowmere.

## Auffälligkeiten

- Zug 5, Nachricht 9 (planner_repaired): the planner's first answer needed a repair
- Zug 13, Nachricht 25 (stat_words): the player spent Stat Points in words, not with #assign; nothing was assigned (for review: did the story tell them as done?)
- Zug 24, Nachricht 47 (stat_words): the player spent Stat Points in words, not with #assign; nothing was assigned (for review: did the story tell them as done?)
- Zug 30, Nachricht 59 (planner_repaired): the planner's first answer needed a repair
- Zug 31, Nachricht 61 (planner_repaired): the planner's first answer needed a repair
- Spieler: 5× keine gültige JSON-Entscheidung (Züge 26, 32, 34, 35, 42)
- Einrichtung: reload restored test chat "Avereth Live 20261210-195951Z-nt_p2_mage_hud" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: schema 3, guild_canon 2, guild_canon_price 2, engine_owned_fact 3, ambient 2, anchor_value 1, thread_change 2, world_rule 2, time_authority 2, offer 2, quest_count 1, attack_commitment 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 5/46 Erstantworten ungültig (10.9 %); 5 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 38 | 3 | 1.6 s | 3.1 s | 14907 | 12800 | 142 | 23 | stop 38 | 0 |
| board | 2 | 1 | 5.2 s | 5.2 s | 3862 | 1536 | 1047 | 233 | stop 2 | 0 |
| narrator | 35 | 0 | 5.3 s | 9.3 s | 13030 | 9216 | 491 | 74 | stop 35 | 0 |
| extract | 35 | 0 | 3.2 s | 8.3 s | 11509 | 8960 | 302 | 131 | stop 35 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 13:57 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 12.0 s) | 0:36 min |
| 42 Züge, Spiel (Senden bis HUD nach der Extraktion) | 10:00 min — Median 14.4 s, p90 22.6 s, max 37.8 s |
| 42 Züge, Spieler-Entscheidung | 1:27 min — Median 1.6 s, 6 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:20 min / 0:10 min / 3:54 min / 2:23 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 16.3 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 10:54 min, 80 Züge ≈ 21:47 min (ohne Einrichtung) |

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
