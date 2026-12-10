# Avereth Live-Test 20261210-202437Z-nt_p2_mage_hud

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** mage (mage.arcane_bolt, mage.flame_lance) · Regelstand 2 (Warrior, Mage, Rogue)
- **Ziel-Dungeon:** Glimmerdeep Grotto, Ebene 1 (Vertrag quest.clear_the_outer_grottos_of_glimmerdeep_grotto_level_1)
- **Leitfaden:** nt_p2_mage_hud („Naturtest Phase 2: free campaign (Mage) (Mechanik-Naturtest, HUD)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Mage: a curious scholar-adventurer who explores, asks questions and uses magic with care.
- **Züge:** 82 · **Dauer:** 30:16 min · **LLM-Aufrufe der Engine/des Erzählers:** 228
- **Beobachtete Abdeckung:** 12 unterschiedliche gebuchte Reiseziele · 5 Kämpfe · 1 Verkäufe (31 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 8
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 9cd94075bd57 (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8161, Start 13.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/M3-M-32059-T1/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/M3-M-32059-T1/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-202437Z-nt_p2_mage_hud“, Seed 32059 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 82 | 164 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Mage as my base class. | Engine (Menü/Rückfrage) | creation_complete | Pick Mage as base class | public roadside verge outside Glassmere | 80/60 | 3.3 s |
| 2 | I choose Arcane Bolt and Flame Lance as my two starter skills. | Engine (Menü/Rückfrage) | open_run_duration | Complete character creation | public roadside verge outside Glassmere | 80/72 | 3.2 s |
| 3 | I walk to Glassmere and head to the Adventurers' Guild to register as a new adventurer. | Erzähler | open_run_duration | Travel to Glassmere and find the Guild | Adventurers' Guild hall, Glassmere | 80/72 | 20.5 s |
| 4 | "Yes, the registry please — I'll pay the twenty gold fee." | Erzähler | open_run_duration | Register with the Guild | Adventurers' Guild hall, Glassmere | 80/72 | 10.0 s |
| 5 | "Thank you. I'll look at the board, then. I go to the notice board and read the fresh notices for work a novice can do. | Erzähler | open_run_duration | Browse the Guild notice board for a novice contract | Adventurers' Guild hall, Glassmere | 80/72 | 14.0 s |
| 6 | I take the snake notice slip to the clerk and ask her to make it active. | Erzähler | open_run_duration | Accept the adder contract | Adventurers' Guild hall, Glassmere | 80/72 | 18.0 s |
| 7 | I take the slip, thank the clerk, and head south along the millrace toward the Ostrey wheel to find the culvert. | Erzähler | open_run_duration | Travel to the adder culvert | the Millrace Culvert below Glassmere | 80/72 | 13.8 s |
| 8 | I ask the miller whether the wheel keeps turning while I hunt the adder, and whether it has ever come out of the water onto the bank. | Erzähler | open_run_duration | Question the miller before entering the culvert | the Millrace Culvert below Glassmere | 80/72 | 11.1 s |
| 9 | Thanking the miller, I wade knee-deep into the culvert arch, watching the flat stone at the edge, and move slowly toward the quiet end where… | Erzähler | open_run_duration | Hunt the adder in the culvert | the Millrace Culvert below Glassmere | 80/72 | 12.2 s |
| 10 | I edge deeper toward the shadowed quiet end of the culvert, probing the reed roots slowly with my staff, trying to find the adder before it … | Erzähler | open_run_duration | Search for the adder in the culvert | the Millrace Culvert below Glassmere | 80/72 | 13.7 s |
| 11 |  | Erzähler | open_run_duration | Open the fight with Arcane Bolt while sidestepping | the Millrace Culvert below Glassmere | 75/62 | 9.7 s |
| 12 | Wincing at the bite, I call up to the miller that the adder is dead, then climb out of the water to check the wound. | Erzähler | open_run_duration | Report the kill and treat the bite | the Millrace Culvert below Glassmere | 75/62 | 13.2 s |
| 13 | "A salve sounds worth the walk — which lane is the beekeeper's? And the girl too, if she's close." | Erzähler | open_run_duration | Get directions for treating the bite | the Millrace Culvert below Glassmere | 75/62 | 9.8 s |
| 14 | "She'll keep where the water holds her — I'll come back for her after I've seen Marta about this bite. Thank you, Ostrey. Then I head up the… | Erzähler | open_run_duration | Travel to the beekeeper for salve | Marta Herst's whitewashed house | 75/62 | 14.5 s |
| 15 | "Ostrey sent me about an adder bite — a snake at the mill culvert got my boot. Heat's already in it. Can you look?" | Erzähler | open_run_duration | Ask Marta for salve and treatment | Marta Herst's whitewashed house | 75/62 | 27.9 s |
| 16 | "She's dead and done — I put an arcane bolt through her in the culvert. That's the truth of it." | Erzähler | open_run_duration | Confirm the adder is dead to lower the price and pay | Marta Herst's whitewashed house | 75/62 | 14.7 s |
| 17 | I pay her the one gold for the salve and binding, and agree to come back tonight and tomorrow morning at the same price. | Erzähler | open_run_duration | Pay Marta for the treatment | Marta Herst's whitewashed house | 75/62 | 14.3 s |
| 18 | I pick my way through the nettles to the old camp and examine the charred sticks and the stone with the square burn marks. | Erzähler | open_run_duration | Investigate the old camp in the ungrazed corner | Marta Herst's whitewashed house | 75/62 | 28.8 s |
| 19 | I take the snapped brass seal, wrap it in a strip of my robe-hem, and head back down the lane toward the mill to check on the drowned snake … | Erzähler | open_run_duration | Take the seal as evidence and follow the dog-barking toward the mill | Ostrey mill | 75/66 | 27.0 s |
| 20 | "Ostrey, I'll take word to the Guild that the adder's dead — where's the nearest Guild hall from here? And if anyone else comes asking about… | Erzähler | open_run_duration | Ask directions to the Guild hall, then travel there to turn in the adder contract | Ostrey mill | 75/66 | 56.3 s |
| 21 | I head back to the culvert before the snake washes down, and wade in to fetch up the dead adder so I can bring her to the Guild at Glassmere… | Erzähler | open_run_duration | Recover the adder carcass from the culvert | the Millrace Culvert below Glassmere | 75/70 | 21.8 s |
| 22 | I load the adder onto my shoulders, wring out my robe, and set off south and east along the ford road toward Glassmere, keeping an eye on th… | Erzähler | open_run_duration | Haul the adder carcass to the Guild hall at Glassmere to turn in the snake contract | Glassmere | 75/72 | 13.2 s |
| 23 | I carry the adder into the Guild hall, set her on the counter, and ask the clerk to pay out on the contract 'A Snake in the Culvert' — one g… | Erzähler | open_run_duration | Turn in the adder contract at Glassmere Guild hall | Adventurers' Guild hall, Glassmere | 75/72 | 23.5 s |
| 24 | I check the 'A Snake in the Culvert' entry — it's still offering an Annehmen button even though the clerk just paid out. | Engine (Menü/Rückfrage) |  | Verify quest board state | Adventurers' Guild hall, Glassmere | 75/72 | 4.9 s |
| 25 | I tell the clerk the snake's done with the counter, and ask to read the board for new contracts — nothing above a novice, ideally something … | Erzähler | open_run_duration | Look for a new suitable contract | Adventurers' Guild hall, Glassmere | 75/72 | 23.9 s |
| 26 | I accept the Dyer's Brass Sieve contract on the board, then ask the clerk for directions to the monster-parts buyer before I go. | Erzähler | open_run_duration | Take the sieve search contract and sell the adder parts | Adventurers' Guild hall, Glassmere | 75/72 | 23.5 s |
| 27 | I shoulder the adder and head out to find Odgena's shop — the grey door with the painted stag off the wharf street. | Erzähler | open_run_duration | Sell the adder to the monster-parts buyer | Odgena's monster-parts shop (grey door with painted stag sign) | 75/72 | 22.0 s |
| 28 | When the door opens, I tell the woman I've brought a fresh-grown marsh adder — skin, fangs and venom sac, all whole — and ask what she'll pa… | Erzähler | open_run_duration | Sell the adder to Odgena | Odgena's monster-parts shop (grey door with painted stag sign) | 75/72 | 60.6 s |
| 29 | I tell Odgena I'll bring the adder back tomorrow morning and keep it damp, then set off east along the drovers' path to Tanner's Ford to sea… | Erzähler | open_run_duration | Continue the sieve contract at Tanner's Ford | Tanner's Ford | 75/72 | 31.1 s |
| 30 | I ask the boy who the first one was — whether he came asking about the sieve, and which way he went. | Erzähler | open_run_duration | Question the Ferry Boy about the other sieve seeker | Tanner's Ford | 75/72 | 18.7 s |
| 31 | I wade carefully along the shelving bank to the half-sunk willow and reach for the pale weave snagged between its roots, examining it closel… | Erzähler | open_run_duration | Search for the sieve at the snagged weave | Tanner's Ford | 75/72 | 27.2 s |
| 32 | I take the sieve and answer the boy: "The dyer's brass sieve, torn but mostly whole. Did the fellow in good boots wear a tower mark on anyth… | Erzähler | open_run_duration | Recover the sieve and follow up on the mystery | Tanner's Ford | 75/72 | 27.2 s |
| 33 | I keep the sieve on my bank and step back from the water's edge. "Come take it, then, or meet the Guild's questions about a man with a tower… | Erzähler | open_run_duration | Hold the sieve and stall while readying for a fight | Tanner's Ford | 75/72 | 18.2 s |
| 34 | I strike first while they hesitate — Flame Lance at the rain-cloak man with the shortsword. | Erzähler | open_run_duration | Start the fight at range against the nearest short-range threat | Tanner's Ford | 75/56 | 19.9 s |
| 35 | I cast Flame Lance again at the wounded man in the gravel shallows. | Erzähler | open_run_duration | Finish the wounded leader with the strongest ranged spell | Tanner's Ford | 75/40 | 13.3 s |
| 36 | I cast Flame Lance once more at the retreating Ostrey to finish him. | Erzähler | open_run_duration | Finish the wounded leader with one more ranged spell | Tanner's Ford | 75/24 | 15.6 s |
| 37 | "You saw what he came here for. Stay off this bank for a while." I take the brass sieve from the willow roots and head back to the Guild hal… | Erzähler | open_run_duration | Finish the sieve quest and return to the Guild for turn-in | Adventurers' Guild hall, Glassmere | 75/27 | 19.1 s |
| 38 | #assign WIL 3 INT 3 VIT 3 DEX 3 RES 3 | System (Befehl) | open_run_duration | Spend free stat points, then ask the clerk about board options | Adventurers' Guild hall, Glassmere | 75/27 | 3.3 s |
| 39 | #assign WIL 3 INT 3 VIT 3 AGI 3 RES 3 | System (Befehl) | open_run_duration | Spend all free stat points with correct stat names | Adventurers' Guild hall, Glassmere | 75/27 | 3.3 s |
| 40 | #assign WIL 3 INT 3 VIT 3 AGI 3 PER 3 | System (Befehl) | open_run_duration | Spend all 15 free stat points with valid stat names | Adventurers' Guild hall, Glassmere | 75/27 | 3.4 s |
| 41 | I follow the clerk's tip and go two streets over to find the buyer of monster parts, and introduce myself: 'The Guild clerk said you wanted … | Erzähler | open_run_duration | Visit the monster-parts buyer before nightfall | Odgena's monster-parts shop (grey door with painted stag sign) | 75/28 | 21.0 s |
| 42 | I hold up the adder skin and the pouch. "Fresh as yesterday, venom sac whole and fangs still in the jaw. Nothing's been milked. What will yo… | Erzähler | open_run_duration | Sell the marsh adder to Odgena | Odgena's monster-parts shop (grey door with painted stag sign) | 75/28 | 14.6 s |
| 43 | I wrap the adder skin in a damp cloth as she told me, then head out to find a cheap inn or lodging for the night before the lamps burn low. | Erzähler | open_run_duration | Secure lodging and rest until the morning sale | the Slaked Eel | 75/30 | 21.4 s |
| 44 | I take the cheap loft for the night and hand over the gold. "The loft, please — one gold. If the pigeons snore, I'll complain in the morning… | Erzähler | open_run_duration | Pay for lodging and sleep until morning before selling the adder | the Slaked Eel | 75/30 | 16.2 s |
| 45 | I climb to the loft, mind the third step, and sleep until morning. | Erzähler | open_run_duration | Rest until morning, then sell the adder to Odgena | the Slaked Eel | 110/108 | 15.0 s |
| 46 | I set out from the Slaked Eel for Odgena's shop with the damp-wrapped adder skin. "Morning, Odgena — scales out and the skin still supple. W… | Erzähler | open_run_duration | Sell the marsh adder to Odgena this morning | Odgena's monster-parts shop (grey door with painted stag sign) | 110/108 | 15.4 s |
| 47 | "Yea — twenty-six the lot, as they lie." | Erzähler | open_run_duration | Sell the whole marsh adder to Odgena for the named price | Odgena's monster-parts shop (grey door with painted stag sign) | 110/108 | 29.7 s |
| 48 | I accept Odgena's named offer: I sell the marsh adder skin, fangs and venom sac to her for 26 gold, and take the coins. | Erzähler | open_run_duration | Complete the adder sale with the binding engine offer | Odgena's monster-parts shop (grey door with painted stag sign) | 110/108 | 25.6 s |
| 49 | The lot, Odgena — skin, fangs and venom sac all three as they lie, for twenty-six gold. Say yea and it's done. | Erzähler | open_run_duration | Close the adder sale plainly: the whole lot for 26 | Odgena's monster-parts shop (grey door with painted stag sign) | 110/108 | 22.7 s |
| 50 | Sale done — 139 gold confirmed. I head from Odgena's shop to the Adventurers' Guild hall and look over the board there. | Erzähler | open_run_duration | Leave the shop and visit the Guild board | Adventurers' Guild hall, Glassmere | 110/108 | 21.8 s |
| 51 | I take the slip for the adder cull at the clerk's desk and ask her to make it active. | Erzähler | open_run_duration | Accept the Level-1 adder cull contract | Adventurers' Guild hall, Glassmere | 110/108 | 12.8 s |
| 52 | I thank the clerk and head out of the Guild hall toward the millrace culvert below the mill, and when I arrive I search the slow-water dark … | Erzähler | open_run_duration | Travel to the culvert and hunt the adder cull | the Millrace Culvert below Glassmere | 110/108 | 15.4 s |
| 53 | I open the fight and hurl an Arcane Bolt at Marsh Adder B. | Erzähler | open_run_duration | Attack the nest-guarding adders | the Millrace Culvert below Glassmere | 106/98 | 11.4 s |
| 54 | I cast Flame Lance at Marsh Adder C. | Erzähler | open_run_duration | Kill the second adder | the Millrace Culvert below Glassmere | 106/82 | 10.5 s |
| 55 | Both adders are dead, but the quest still reads 2/4 — I check the quest panel to see whether these kills counted. | Erzähler | open_run_duration | Verify adder cull kill count | the Millrace Culvert below Glassmere | 106/82 | 12.2 s |
| 56 | I scoop the adder eggs clutch into my pouch, then peer carefully into the black end of the culvert where the current stirred, ready to bolt … | Erzähler | open_run_duration | Collect the eggs and scout for more adders | flooded side-chamber off the culvert's second bend | 106/83 | 27.3 s |
| 57 | I take the fresh shed skin and the two older castings, then wade back out of the culvert and head upstream toward Marta's to have her re-dre… | Erzähler | open_run_duration | Collect the shed skins, then get the bite re-dressed and hunt remaining adders en route | Marta Herst's whitewashed house | 106/86 | 13.4 s |
| 58 | I sit by the window and let Marta re-dress the bite, and while she works I tell her about the adder bed past the second bend and show her th… | Erzähler | open_run_duration | Get the leg re-dressed and talk with Marta about the adder sign | Marta Herst's whitewashed house | 106/86 | 13.4 s |
| 59 | I thank Marta and head back to the culvert side-chamber, planning to wait there for the old adder and take it head-on. | Erzähler | open_run_duration | Hunt the old adder at its bedding chamber to finish the cull | flooded side-chamber off the culvert's second bend | 106/87 | 12.2 s |
| 60 | I strike first while it is still in the chamber door — cast Frost Bolt at its head, then keep my staff between us. | Erzähler | open_run_duration | Engage the old adder in combat | flooded side-chamber off the culvert's second bend | 106/87 | 9.6 s |
| 61 | I cast Arcane Bolt at the old adder's head, keeping the staff braced between us. | Erzähler | open_run_duration | Attack the old adder with Arcane Bolt | flooded side-chamber off the culvert's second bend | 101/77 | 12.8 s |
| 62 | #assign INT 3 WIL 2 | System (Befehl) | open_run_duration | Level up: assign free stat points | flooded side-chamber off the culvert's second bend | 101/77 | 3.4 s |
| 63 | I skin and harvest the old adder's carcass for anything else useful, then wade back down the culvert to look for the fourth and last adder. | Erzähler | open_run_duration | Loot the old adder and hunt the fourth cull target | the Millrace Culvert below Glassmere | 101/79 | 13.8 s |
| 64 | I wade upstream to the half-sunk willow and pull out whatever pale thing lies snagged between its roots. | Erzähler | open_run_duration | Investigate the sign at the willow | the half-sunk willow | 101/80 | 13.3 s |
| 65 | I follow the boot print downstream along the bank, toward the culvert, keeping an eye on the water for the fourth adder. | Erzähler | open_run_duration | Follow the boot print toward the culvert, hunting the last adder | the half-sunk willow | 101/80 | 15.3 s |
| 66 | I strike while it is still unaware — cast Arcane Bolt at the fourth adder's head, keeping the river between us. | Erzähler | open_run_duration | Attack the last adder from range | the half-sunk willow | 101/71 | 9.2 s |
| 67 | I harvest the fourth adder's skin, fang and venom sac as I walk, then head back to Glassmere and turn in the completed adder cull at the Gui… | Erzähler | open_run_duration | Turn in the completed cull contract | Adventurers' Guild hall, Glassmere | 101/78 | 21.2 s |
| 68 | I head to Odgena's shop — the grey door with the painted stag over the lintel in the wharf street — and knock, then stand at her right shoul… |  | open_run_duration | Sell the fresh adder parts to Odgena before they dry | Adventurers' Guild hall, Glassmere | 101/78 | 12.9 s |
| 69 | I walk to Odgena's shop in the wharf street, knock on the grey door, and stand at her right shoulder to offer her the fresh adder skin, fang… | Erzähler | open_run_duration | Sell fresh adder parts to Odgena | Odgena's monster-parts shop (grey door with painted stag sign) | 101/80 | 16.6 s |
| 70 | I take the neighbor's advice: wrap the fresh adder skin in a damp cloth and keep it in a pail, then go find a cheap room at the Lens and Lad… | Erzähler | open_run_duration | Preserve the fresh skin and rest overnight | the Lens and Ladle | 101/82 | 12.5 s |
| 71 | I take the box room at two gold, pay the innkeeper, and go up to sleep until morning. | Erzähler | open_run_duration | Book a room and sleep | the little box room at the back | 115/140 | 11.5 s |
| 72 | I haul the pail down, cross to Odgena's shop in the wharf street and knock on the grey door to see if she's back from upcountry. | Erzähler | open_run_duration | Sell the fresh adder parts to Odgena | Odgena's monster-parts shop (grey door with painted stag sign) | 115/140 | 21.7 s |
| 73 | I unwrap the pail and show her the fresh adder skin, fangs and venom sacs, and ask what she'll offer for the lot. | Erzähler | open_run_duration | Get a price for the fresh adder parts | Odgena's monster-parts shop (grey door with painted stag sign) | 115/140 | 17.4 s |
| 74 | "Thirty-four it is — the lot is yours." I accept her offer and take the coin. | Erzähler | open_run_duration | Sell the adder parts for the named price | Odgena's monster-parts shop (grey door with painted stag sign) | 115/140 | 18.0 s |
| 75 | Thirty-one for the lot — the shed skin, the five fangs, the three sacs, as you counted them. Done. | Erzähler | open_run_duration | Sell the adder parts for 31 gold | Odgena's monster-parts shop (grey door with painted stag sign) | 115/140 | 21.9 s |
| 76 | Thirty-one gold, whole coin, for the shed skin, the five fangs and the three unmilked sacs, as they lie on your bench — say it back and take… | Erzähler | open_run_duration | Close the sale at the named 31-gold total | Odgena's monster-parts shop (grey door with painted stag sign) | 115/140 | 20.0 s |
| 77 | #pay dec.pay.t70.s1 | System (Befehl) | open_run_duration | Accept the recorded 31-gold sale card for the adder parts | Odgena's monster-parts shop (grey door with painted stag sign) | 115/140 | 4.0 s |
| 78 | "The morning's work is done. And the clerk mentioned a buyer two streets over who'd want a word with me about the adder — do you know who th… | Erzähler | open_run_duration | Ask the dealer about the waiting buyer | Odgena's monster-parts shop (grey door with painted stag sign) | 115/140 | 11.9 s |
| 79 | "Odgena, back tomorrow — good to know. Then I'll come with the morning light. Thank you for the trade." I take my coin and head out of the s… | Erzähler | open_run_duration | Wrap up at the shop and plan to return when Odgena arrives | Glassmere | 115/140 | 13.7 s |
| 80 | I head up toward the Guild hall to look at the board — the Glimmerdeep Grotto, level 1, looks right for me. | Erzähler | open_run_duration | Accept the Glimmerdeep Grotto Level 1 contract | Adventurers' Guild hall, Glassmere | 115/140 | 30.7 s |
| 81 | I take the Glimmerdeep Grotto level 1 contract slip to the clerk and ask to have it accepted, then check that it is active before I set out. | Engine (Menü/Rückfrage) | open_run_duration | Accept the Glimmerdeep Grotto contract via the board | Adventurers' Guild hall, Glassmere | 115/140 | 7.6 s |
| 82 |  | Erzähler | open_run_duration | Accept the Glimmerdeep Grotto contract via the board control | Adventurers' Guild hall, Glassmere | 115/140 | 13.4 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zum Start (notiert vor Zug 1): HUD keys must be listed control keys only; class choice probably goes through the message.
- zu Zug 1 (notiert vor Zug 2): HUD tabs stay closed during creation; game text is partly in German.
- zu Zug 3 (notiert vor Zug 4): Engine takeover incomplete (1 unread line); later panels may lag.
- zu Zug 21 (notiert vor Zug 22): The HUD board still shows the adder quest with an Annehmen button even though the System panel lists it as active and 1/1 defeated — I'll check its status at the Guild hall before expecting payment.
- zu Zug 22 (notiert vor Zug 23): HUD board still offers the adder quest with an Annehmen button while the panel lists it active and 1/1 — will check status after turning in.
- zu Zug 23 (notiert vor Zug 24): Payout confirmed +40 gold (69 total). Quest board still shows the adder quest with an Annehmen button — checking whether it's a stale UI or a real unaccepted quest.
- zu Zug 24 (notiert vor Zug 25): Payout confirmed at 69 gold; adder carcass still held and clerk mentions a monster-parts broker nearby.
- zu Zug 32 (notiert vor Zug 33): Three hostiles confirmed by the threat panel; quest shows READY for turn-in.
- zu Zug 34 (notiert vor Zug 35): Leader is named Ostrey; the tannery man is wavering and warned him off attacking.
- zu Zug 37 (notiert vor Zug 38): Status bar shows 15 free attribute points; the clerk says Odgena will buy the adder skin tomorrow morning.
- zu Zug 39 (notiert vor Zug 40): Only STR, VIT, AGI, INT, PER, WIL exist; PER works as the sixth stat.
- zu Zug 40 (notiert vor Zug 41): All 15 stat points assigned successfully (WIL/INT/VIT/AGI/PER +3).
- zu Zug 41 (notiert vor Zug 42): Odgena promised to buy the adder tomorrow morning, but she is here now; I am asking her to price it today.
- zu Zug 44 (notiert vor Zug 45): Engine tagged the rag purchase as overreach (unconfirmed spend); adder skin still with me, damp-wrapped.
- zu Zug 47 (notiert vor Zug 48): Engine repeats PRICE OPEN despite Odgena naming 26 and my yea; HUD shows 139 gold but the sale is not confirmed — I restate the acceptance explicitly.
- zu Zug 48 (notiert vor Zug 49): Engine keeps the trade unconfirmed despite Odgena's narration of payment; restating plainly to satisfy its clarification question.
- zu Zug 51 (notiert vor Zug 52): Quest panel confirms the adder cull ACTIVE at 0/4; the clerk said it turns READY at four kills.
- zu Zug 54 (notiert vor Zug 55): Engine HUD shows cull at 2/4 though four adders are now defeated in total; confirming before travelling to the Guild.
- zu Zug 56 (notiert vor Zug 57): Quest counts only kills made in fights started by Alaric — the last two still need to fall that way.
- zu Zug 59 (notiert vor Zug 60): ACTIVE SCENE confirmed: Old Marsh Adder A, HP 24/24, SHORT.
- zu Zug 62 (notiert vor Zug 63): Level 5 confirmed, 3/4 cull kills, fang and venom sac already looted.
- zu Zug 64 (notiert vor Zug 65): The oiled cloth suggests the vanished young camper or the man in good boots; print is a day or two old and points downstream.
- zu Zug 65 (notiert vor Zug 66): The adder is posted at the culvert mouth, unaware; HP 20/20, MEDIUM. A man's boot print ends at a flat stone midstream — the two mysteries may be linked.
- zu Zug 66 (notiert vor Zug 67): The cull is 4/4 and the engine confirms the quest is READY FOR TURN-IN; travel and turn-in are conditional on reaching the Guild hall. The boot print ending at a flat stone midstream remains unresolved.
- zu Zug 67 (notiert vor Zug 68): The HUD still lists the adder cull as an available board quest, but the engine has already paid the 45 gold — treat it as complete.
- zu Zug 68 (notiert vor Zug 69): Last input was not executed by the planner; retrying with simpler wording.
- zu Zug 69 (notiert vor Zug 70): Odgena is away until tomorrow; a secret scraping sound stopped inside her locked shop when I knocked — noted.
- zu Zug 75 (notiert vor Zug 76): The engine keeps showing PRICE OPEN; the dealer has now named 31 twice and waits for me to repeat it and take the coin.
- zu Zug 77 (notiert vor Zug 78): Sale finally booked: wallet 182→213 gold.
- zu Zug 79 (notiert vor Zug 80): Odgena is only back tomorrow morning, so the adder parts wait; free morning for Guild work.
- zu Zug 81 (notiert vor Zug 82): First acceptance attempt returned a System binding error; retrying through the board's own accept control.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t11 | 11 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t33 | 34 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t49 | 53 | 2 | – | nein | 2 | gewonnen, 120 XP |
| enc.t57 | 61 | 1 | – | nein | 1 | gewonnen, 75 XP |
| enc.t61 | 66 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **A Snake in the Culvert** — active (Zug 6) → completed (Zug 23)
  - Aufgabe: Kill 1 a marsh adder denning in the millrace culvert at the Millrace Culvert below Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 a marsh adder denning in the millrace culvert killed at the Millrace Culvert below Glassmere.
- **Wolves at the Drowned Pastures** — expired (Zug 50)
  - Aufgabe: Kill 4 the wolf pack pressing the pasture herds each dusk at the Drowned Pastures south of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 the wolf pack pressing the pasture herds each dusk killed at the Drowned Pastures south of Glassmere.
- **Clear the Crystal Beetles** — expired (Zug 50), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Boar in the Verge Refuse** — expired (Zug 50)
  - Aufgabe: Kill 2 two old boars rooting the roadside refuse and charging carts at the public roadside verge outside Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 two old boars rooting the roadside refuse and charging carts killed at the public roadside verge outside Glassmere.
- **The Dyer's Brass Sieve at Tanner's Ford** — active (Zug 26) → completed (Zug 37)
  - Aufgabe: Merra Quilldown left her brass dyeing sieve on the bank of Tanner's Ford when the ferryman called her back across the water in a hurry last market day. It is to be found there and brought back to the Guild.
  - Endzustand: The brass sieve is recovered from Tanner's Ford and returned to Merra Quilldown through the Guild.
- **Cull Four Marsh Adders in the Millrace Culvert** — active (Zug 51) → completed (Zug 67), READY
  - Aufgabe: Kill 4 marsh adder at the Millrace Culvert below Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 marsh adder killed at the Millrace Culvert below Glassmere.
- **Drive Down the Wolf Pack of the Drowned Pastures** — expired (Zug 80)
  - Aufgabe: Kill 5 wolf at the Drowned Pastures south of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 5 wolf killed at the Drowned Pastures south of Glassmere.
- **Boar Cull at the Coppice Stands** — expired (Zug 80)
  - Aufgabe: Kill 3 boar at Glassmere countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 boar killed at Glassmere countryside.
- **Clear Glimmerdeep Grotto, Level 1** — expired (Zug 80), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **A Lost Charm-Bracelet at Tanner's Ford** — expired (Zug 80)
  - Aufgabe: Lette lost her charm-bracelet while washing at Tanner's Ford. Find it and bring it back to the Guild hall.
  - Endzustand: The charm-bracelet has been recovered from Tanner's Ford and returned to the Guild hall.
- **Clear the Outer Grottos of Glimmerdeep Grotto, Level 1** — active (Zug 82), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.

## Auffälligkeiten

- Zug 4, Nachricht 7 (planner_repaired): the planner's first answer needed a repair
- Zug 47, Nachricht 93 (planner_repaired): the planner's first answer needed a repair
- Zug 48, Nachricht 95 (planner_repaired): the planner's first answer needed a repair
- Zug 65, Nachricht 129 (planner_repaired): the planner's first answer needed a repair
- Zug 68, Nachricht 135 (planner_failed): the planner failed: $.commands[1] (sell): : unexpected property "not"; $.commands[2] (sell): : unexpected property "not"; $.commands[3] (sell): : unexpected property "not"
- Zug 68, Nachricht 135 (planner_repaired): the planner's first answer needed a repair
- Zug 75, Nachricht 149 (planner_repaired): the planner's first answer needed a repair
- Zug 81, Nachricht 161 (planner_repaired): the planner's first answer needed a repair
- Spieler: 12× keine gültige JSON-Entscheidung (Züge 1, 8, 9, 10, 29, 37, 40, 56, 59, 64, 75)
- Einrichtung: reload restored test chat "Avereth Live 20261210-202437Z-nt_p2_mage_hud" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: schema 4, attack_commitment 7, recover 1, offer 6, thread_change 5, ambient 2, pc_inventory 11, quest_goal 1, world_rule 4, regard_evidence 5, anchor_value 1, engine_booked 3, sale_evidence 3, quest_count 2, thread_source 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 11/88 Erstantworten ungültig (12.5 %); 12 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 80 | 7 | 1.6 s | 3.6 s | 15019 | 12800 | 160 | 64 | stop 80 | 0 |
| board | 4 | 1 | 7.6 s | 9.3 s | 3572 | 1408 | 1572 | 239 | stop 4 | 0 |
| narrator | 72 | 0 | 5.6 s | 12.5 s | 13229 | 0 | 469 | 65 | stop 72 | 0 |
| extract | 72 | 0 | 3.5 s | 8.1 s | 11742 | 8960 | 428 | 204 | stop 72 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 30:16 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 13.5 s) | 0:34 min |
| 82 Züge, Spiel (Senden bis HUD nach der Extraktion) | 23:14 min — Median 14.7 s, p90 27.2 s, max 60.6 s |
| 82 Züge, Spieler-Entscheidung | 2:46 min — Median 1.4 s, 12 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 3:11 min / 0:31 min / 9:17 min / 5:26 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 19.0 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 12:41 min, 80 Züge ≈ 25:22 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 28 | – | 60.6 s | 14.7 s |
| Spiel | 20 | – | 56.3 s | 14.7 s |
| Provider narrator | 20 | 54 | 46.0 s | 5.6 s |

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
