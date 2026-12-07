# Avereth Live-Test 20261207-155409Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Ziel-Dungeon:** Glimmerdeep Grotto, Ebene 1 (Vertrag quest.clear_glimmerdeep_grotto_level_1)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Warrior: a practical traveller who likes dependable companions and wants to repay an early kindness.
- **Züge:** 80 · **Dauer:** 30:33 min · **LLM-Aufrufe der Engine/des Erzählers:** 226
- **Beobachtete Abdeckung:** 13 unterschiedliche gebuchte Reiseziele · 3 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 5
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 9655e563c743 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs |
| SillyTavern | 1.19.1 (/workspace/av287-host/SillyTavern), isolierte Instanz auf Port 8891, Start 12.0 s |
| Browser | chromium 156.0.8078.79 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/B1-19018-folge/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/B1-19018-folge/api/v1/models: 428 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 38 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-155409Z-roadside_livelihood“, Seed 19018 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 3 | 5 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | #class Warrior | System (Befehl) | creation_complete | Choose the Warrior base class from the creation menu | public roadside verge outside Glassmere | 80/60 | 2.7 s |
| 2 | I choose Warrior as my base class in the creation menu. | Engine (Menü/Rückfrage) | creation_complete | Select Warrior base class via the menu | public roadside verge outside Glassmere | 80/60 | 2.8 s |
| 3 | I pick Heavy Slash and Guard as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish Warrior creation | public roadside verge outside Glassmere | 85/60 | 2.5 s |
| 4 | I set out from the roadside and make my way into the nearby town, heading straight for the Adventurers' Guild hall to look for work. | Erzähler | creation_complete | Enter town and reach the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 63.4 s |
| 5 | I walk to the novice board and read the four pinned notices. | Erzähler | open_run_duration | Read the novice contract board at the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 11.4 s |
| 6 | I take the 'One Adder Too Many' slip to the clerk and ask to accept the contract. | Erzähler | open_run_duration | Accept the level 1 adder contract at the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 11.3 s |
| 7 | I agree to pay the two silver registration fee and sign the branch book to register with the Guild. | Erzähler | open_run_duration | Register with the Guild so I can accept the adder contract | Adventurers' Guild hall, Glassmere | 85/60 | 32.8 s |
| 8 | Yes, stamp the adder contract as mine. | Erzähler | open_run_duration | Accept the L1 adder quest now that I'm registered | Adventurers' Guild hall, Glassmere | 85/60 | 15.0 s |
| 9 | I leave the Guild hall and head south to the reed ditch to hunt the adder, watching the muddy banks as I search along the stream-side walk. | Erzähler | open_run_duration | Travel to the reed ditch and hunt the adder | the reed ditch along the stream-side walk south of Glassmere | 85/60 | 13.0 s |
| 10 | I follow the stream-side walk past the last plank into the reed beds, hunting for the adder along the waterline. | Erzähler | open_run_duration | Hunt the adder contract target | the reed ditch along the stream-side walk south of Glassmere | 85/60 | 12.6 s |
| 11 | I walk back to the washers' row and ask the women if they have seen the adder, and where. | Erzähler | open_run_duration | Ask the washers where the adder shows itself | the reed ditch along the stream-side walk south of Glassmere | 85/60 | 23.1 s |
| 12 | I thank the women and head downstream to the mud shelf under the split willow, watching the bank for the adder. | Erzähler | open_run_duration | Hunt the adder at the spotted bank | the reed ditch along the stream-side walk south of Glassmere | 85/60 | 26.5 s |
| 13 | I find cover among the tussocks short of the mud shelf, sit still, and stake out the willow roots and the bank, waiting for the adder to com… | Erzähler | open_run_duration | Ambush the adder by waiting quietly at the mud shelf | the reed ditch along the stream-side walk south of Glassmere | 85/60 | 14.6 s |
| 14 | I rise from the tussock and charge the adder on the mud shelf, thrusting my spear at it before it can reach the water. | Erzähler | open_run_duration | Attack the adder while it is unaware | the reed ditch along the stream-side walk south of Glassmere | 85/60 | 12.0 s |
| 15 | I move across the open mud to close on the adder, and when it is engaged at spear reach I thrust my spear at it. | Erzähler | open_run_duration | Close distance and strike the unaware adder | the reed ditch along the stream-side walk south of Glassmere | 85/60 | 9.3 s |
| 16 | I move across the open mud toward the adder, closing to engaged range. | Erzähler | open_run_duration | Close on the adder to spear reach | the reed ditch along the stream-side walk south of Glassmere | 85/60 | 9.5 s |
| 17 | I charge the remaining distance to the adder and thrust my spear at it before it can turn. | Erzähler | open_run_duration | Close to engaged and strike the unaware adder | the reed ditch along the stream-side walk south of Glassmere | 85/60 | 12.0 s |
| 18 | I keep moving forward until the adder is within engaged spear reach, and only then do I thrust my spear at it. | Erzähler | open_run_duration | Close to engaged range in one declared movement, then strike | the reed ditch along the stream-side walk south of Glassmere | 85/60 | 11.6 s |
| 19 | I declare movement to ENGAGED range of Reedy Adder A, then thrust my spear at it once in range. | Erzähler | open_run_duration | Close to engaged with explicit movement, then strike | the reed ditch along the stream-side walk south of Glassmere | 85/60 | 14.6 s |
| 20 | #skills | System (Befehl) | open_run_duration | Check skills for a movement or reach option before a fourth combat attempt | the reed ditch along the stream-side walk south of Glassmere | 85/60 | 2.7 s |
| 21 | I move to ENGAGED range of Reedy Adder A, and I will attack it next turn once I am in reach. | Erzähler | open_run_duration | Declare movement alone, then attack next turn | the reed ditch along the stream-side walk south of Glassmere | 85/60 | 9.6 s |
| 22 | I thrust my spear at Reedy Adder A's neck, striking before it can turn. | Erzähler | open_run_duration | Strike the unaware adder from engaged range | the reed ditch along the stream-side walk south of Glassmere | 85/60 | 11.2 s |
| 23 | I walk back along the stream-side walk with the three washerwomen, then go to the Guild hall in Caelreth and turn in One Adder Too Many. | Erzähler | open_run_duration | Return with the women and turn in the completed contract at the Guild hall | Adventurers' Guild hall, Glassmere | 85/60 | 17.7 s |
| 24 | "Coin, please." | Erzähler | open_run_duration | Take the payout in coin | Adventurers' Guild hall, Glassmere | 85/60 | 13.0 s |
| 25 | #assign STR 2 VIT 2 WIL 1 | System (Befehl) | open_run_duration | Spend the five free stat points on strength, vitality and will | Adventurers' Guild hall, Glassmere | 85/60 | 2.7 s |
| 26 | I look over the notice board for contracts a level 2 novice can take. | Erzähler | open_run_duration | Find the next worthwhile job at the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 9.9 s |
| 27 | I tell the clerk I'll take the Washerwoman's Copper Sextant contract, and if the board allows, I accept it. | Erzähler | open_run_duration | Take the level 2 finder's errand | Adventurers' Guild hall, Glassmere | 85/60 | 19.7 s |
| 28 | I leave the Guild hall through the south road gate and follow the south road, watching the left-hand side past the first crossroads for the … | Erzähler | open_run_duration | Travel to the old charcoal-burner's clearing for the sextant quest | the old charcoal-burner's clearing | 85/60 | 15.6 s |
| 29 | I search the old charcoal-burner's clearing, starting at the leaning post, for the copper sextant. | Erzähler | open_run_duration | Recover the sextant to complete the quest | the old charcoal-burner's clearing | 85/60 | 10.9 s |
| 30 | I look more carefully at the leaning post itself and the trees around the clearing — the sextant may be hung up high, not on the ground — an… | Erzähler | open_run_duration | Retry the sextant search looking upward and in the pits | the old charcoal-burner's clearing | 85/60 | 16.9 s |
| 31 | I climb down into the old pit with my sword drawn and the light behind me, searching the dark floor and walls for the copper sextant. | Erzähler | open_run_duration | Search inside the denned pit for the sextant | the old charcoal-burner's clearing | 85/60 | 13.8 s |
| 32 | I draw my sword at the pit's lip, then climb down into the old charcoal pit and search its dark floor for the copper sextant. | Erzähler | open_run_duration | Descend into the pit to recover the sextant | the old charcoal-burner's clearing | 85/60 | 12.0 s |
| 33 | I feel along the lower pit walls and floor edges for any hidden opening or den tunnel leading onward, and if I find one, I search it for the… | Erzähler | open_run_duration | Continue searching for the sextant in or below the pit | the old charcoal-burner's clearing | 85/60 | 10.6 s |
| 34 | I dig at the packed clay on the darkest side where the animal smell is strongest, feeling for a hidden den passage below. | Erzähler | open_run_duration | Recover the copper sextant by digging at the den side of the pit | the old charcoal-burner's clearing | 85/60 | 17.4 s |
| 35 | I stay still in the dark at the bottom of the pit, listening to the two men overhead and waiting to see what they do. | Erzähler | open_run_duration | Listen to the quarrel for a lead on the sextant | the old charcoal-burner's clearing | 85/60 | 33.8 s |
| 36 | "Just a wanderer poking about — but I heard every word. If the sextant's off the kiln bank, maybe you two set it down somewhere else and for… | Erzähler | open_run_duration | Answer the man at the pit's lip and get the exact spot on the kiln bank to search | the old charcoal-burner's clearing | 85/60 | 20.5 s |
| 37 | I climb out of the pit and follow the man to the old kiln bank — the flat shelf under the third dead birch by the lean-to post — and search … | Erzähler | open_run_duration | Help search the kiln bank shelf for the sextant | the old charcoal-burner's clearing | 85/60 | 17.8 s |
| 38 | I take the copper sextant and hold it up for the two men to see. | Erzähler | open_run_duration | Recover the quest sextant and show the find | the old charcoal-burner's clearing | 85/60 | 28.2 s |
| 39 | "The washerwoman sent me — it's hers, and I'll return it to her. You two can settle who hid it." I keep the sextant and start back down the … | Erzähler | open_run_duration | Keep the quest item and take it back to the washerwoman who hired me | Glassmere | 85/62 | 15.6 s |
| 40 | I look for Elma Copperknet the washerwoman in Glassmere to return the sextant to her. | Erzähler | open_run_duration | Turn in the quest item to the washerwoman | Elma Copperknot's washing cottage | 85/64 | 39.8 s |
| 41 | I follow her inside, tell her the whole story of the quarrel, the sacking and where I found it, and complete the handover of the sextant to … | Erzähler | open_run_duration | Turn in the quest properly and hear her side | Elma Copperknot's washing cottage | 85/64 | 35.6 s |
| 42 | I finish the handover of the copper sextant to Elma at her table and settle the matter. | Erzähler | open_run_duration | Complete the quest turn-in with Elma | Elma Copperknot's washing cottage | 85/64 | 27.5 s |
| 43 | I thank Elma and walk to the Guild hall before it closes, to report that the sextant was found and returned. | Erzähler | open_run_duration | Close out the quest at the Guild hall | Adventurers' Guild hall, Glassmere | 85/64 | 28.0 s |
| 44 | "Settle it as it stands — the two silver and seven copper. The sextant belongs with her, not on your counter." I accept the partial payment … | Erzähler | open_run_duration | Accept the partial settlement and close the quest, keeping the sextant with Elma | Adventurers' Guild hall, Glassmere | 85/64 | 35.1 s |
| 45 | "Thank you. One more thing — you mentioned the Hearthstone; is a room there just for the night, and roughly what does it cost?" I head for t… | Erzähler | open_run_duration | Get lodging and sleep for the night | Adventurers' Guild hall, Glassmere | 85/64 | 32.0 s |
| 46 | I take the eaves room and supper, paying the four copper, then head up to sleep until morning. | Erzähler | open_run_duration | Get lodging and sleep for the night | the Hearthstone | 85/64 | 21.2 s |
| 47 | I come downstairs for breakfast and check what coin and gear I actually carry. | Erzähler | open_run_duration | Start Day 2 with a gear and finances check | the Hearthstone | 85/64 | 22.6 s |
| 48 | "Porridge with the egg, and settle the four copper for all of it," I say, laying out the coins. | Erzähler | open_run_duration | Pay for lodging, supper and breakfast | the Hearthstone | 85/64 | 20.4 s |
| 49 | "Seven the lot, then — bed, supper, and breakfast with the egg." I push across the seven copper. | Erzähler | open_run_duration | Pay the confirmed total of seven copper and eat | the Hearthstone | 85/64 | 13.8 s |
| 50 | "One copper it is, and thank you for the honest sum." I set down the single copper and eat the breakfast while it's hot. | Erzähler | open_run_duration | Pay the confirmed one-copper total and eat breakfast | the Hearthstone | 85/64 | 11.5 s |
| 51 | "No thanks, that was plenty — and thank you for the warning about the glass folk." I finish the breakfast, thank her again, and head for the… | Erzähler | open_run_duration | Find work at the Guild hall | Adventurers' Guild hall, Glassmere | 85/64 | 14.1 s |
| 52 | "I'll take a look at the board for tomorrow's work," I say, and study the contract papers for a hunt or job that suits a swordsman. | Erzähler | open_run_duration | Find tomorrow's work at the Guild board | Adventurers' Guild hall, Glassmere | 85/64 | 14.1 s |
| 53 | "Tell me the full details on the Glimmerdeep grotto contract — what's in level one, and where do I sell the crystal I pick up?" | Erzähler | open_run_duration | Get contract details before accepting | Adventurers' Guild hall, Glassmere | 85/64 | 21.3 s |
| 54 | "I'll sleep on the two of them and stamp in the morning — but before I go: who's the warden's man at the Glimmerdeep mouth, and is there any… | Erzähler | open_run_duration | Ask about the warden's man and possible companions before deciding | Adventurers' Guild hall, Glassmere | 85/64 | 13.5 s |
| 55 | I thank the clerk and walk over to the Lens and Ladle, looking for a bed for the night and word of any beetle-job partners before the crowd … | Erzähler | open_run_duration | Get lodging in Glassmere and try for partner talk at the Lens and Ladle | the Lens and Ladle | 85/64 | 19.2 s |
| 56 | "Alaric. Pleased to meet you, Perrin. I've a beetle contract to stamp at the bell — what coin are you thinking, and do we split the crystal … | Erzähler | open_run_duration | Talk terms with Perrin about joining the Glimmerdeep beetle pair at the seventh bell | the Lens and Ladle | 85/64 | 24.7 s |
| 57 | "I'm in — beetle paper at the bell, seventh at the Guild hall steps. I'll take a bed for the night, the mattress too, and a hot pot after th… | Erzähler | open_run_duration | Accept Perrin's terms and buy lodging plus hot pot | the Lens and Ladle | 85/64 | 30.1 s |
| 58 | I eat the hot pot, go up to the mattress room, second door, and sleep until the seventh bell. | Erzähler | open_run_duration | Sleep overnight to recover before the beetle job | the mattress room, second door | 85/64 | 22.6 s |
| 59 | I sleep until morning. | Erzähler | open_run_duration | Sleep through the night to recover before the beetle job at the seventh bell | the mattress room, second door | 105/64 | 15.0 s |
| 60 | I head down and make for the Guild hall to stamp the beetle contract, then meet Perrin on the steps before the seventh bell. | Erzähler | open_run_duration | Stamp the beetle contract and rejoin Perrin | Adventurers' Guild hall, Glassmere | 105/64 | 36.8 s |
| 61 | "The beetle contract, stamped — the Glimmerdeep pair with Perrin, split two ways. Ink it and hand me the paper, please." | Erzähler | open_run_duration | Stamp the beetle contract at the Guild hall | Adventurers' Guild hall, Glassmere | 105/64 | 24.0 s |
| 62 | "West gate it is, Perrin. Lead the way — I'll show Dov the plate, not shout past it." | Erzähler | open_run_duration | Set out with Perrin toward Glimmerdeep and the warden's man Dov | Glimmerdeep Grotto | 105/64 | 31.3 s |
| 63 | I look at Perrin's raised hand and ask quietly, "What do you hear? And what were those two smudge marks on Dov's page — fresh beetle grazing… | Erzähler | open_run_duration | Ask Perrin what he heard and what Dov marked, then head into the grotto together | Glimmerdeep Grotto | 105/64 | 19.8 s |
| 64 | I enter the dungeon, level 1. | Erzähler | open_run_duration | Enter Glimmerdeep alone — Perrin hasn't shown | part 1 of level 1 | 105/64 | 19.3 s |
| 65 | I rush the nearest beetle and strike it with my blade, starting with the smallest one (C). | Erzähler | open_run_duration | Open combat on the unaware crystal beetles, weakest first | part 1 of level 1 | 105/64 | 19.0 s |
| 66 | I step the final two strides into range beside Beetle C and strike it with my blade. | Erzähler | open_run_duration | Close to melee range and attack the smallest beetle | part 1 of level 1 | 99/64 | 18.0 s |
| 67 | I strike Crystal Beetle A with a Heavy Slash. | Erzähler | open_run_duration | Continue the ambush fight — kill the remaining beetles for the contract | part 1 of level 1 | 93/64 | 17.4 s |
| 68 | I strike Crystal Beetle A again with a Heavy Slash to finish it. | Erzähler | open_run_duration | Finish the wounded beetle before dealing with B | part 1 of level 1 | 91/64 | 10.5 s |
| 69 | I strike Crystal Beetle B with a Heavy Slash. | Erzähler | open_run_duration | Finish the last beetle for the encounter | part 1 of level 1 | 91/64 | 14.6 s |
| 70 | I spend my stat points: #assign VIT 3 WIL 2 | Erzähler | open_run_duration | Spend level-up points on survivability | part 1 of level 1 | 91/64 | 14.9 s |
| 71 | I press on deeper along the grotto toward the two crossed marks on Dov's stone, watching for the next threat. | Erzähler | open_run_duration | Advance deeper into the grotto toward the second threat | part 2 of level 1 | 91/64 | 28.5 s |
| 72 | I strike Quartz Ooze A with a Heavy Slash. | Erzähler | open_run_duration | Attack the ooze blocking the passage | part 2 of level 1 | 91/64 | 11.8 s |
| 73 | I step forward into ENGAGED range of the ooze, keeping to dry stone if I can, then strike it with a Heavy Slash. | Erzähler | open_run_duration | Close to melee range and attack the ooze | part 2 of level 1 | 90/64 | 13.8 s |
| 74 | I finish the ooze with a Heavy Slash. | Erzähler | open_run_duration | Finish the wounded ooze | part 2 of level 1 | 90/64 | 22.6 s |
| 75 | I press on along the passage into the blue-white glow, watching for the next threat. | Erzähler | open_run_duration | Advance into the next part of the grotto | part 3 of level 1 | 90/64 | 21.1 s |
| 76 | I pocket the tallow candle stub from the wall crack, then head into the cooler draft through the far crack of passage, watching for the next… | Erzähler | open_run_duration | Loot the stub and continue deeper into the grotto | part 4 of level 1 | 90/64 | 17.9 s |
| 77 | I step onto the thick crystal ridge at the terrace edge, hold my ground, and strike the Glimmer Queen with a Heavy Slash. | Engine (Menü/Rückfrage) | open_run_duration | Engage the boss from safer footing | part 4 of level 1 | 90/64 | 4.9 s |
| 78 | I step onto the terrace itself at ENGAGED range, keeping to the polished center where her tracks run, and strike the Glimmer Queen with a He… | Engine (Menü/Rückfrage) | open_run_duration | Close to ENGAGED range and attack the boss | part 4 of level 1 | 90/64 | 4.7 s |
| 79 | I walk straight across the polished terrace until I stand right beside the Glimmer Queen at ENGAGED range, then strike her with a Heavy Slas… | Engine (Menü/Rückfrage) | open_run_duration | Close to the boss and attack | part 4 of level 1 | 90/64 | 5.2 s |
| 80 | I slash at the Glimmer Queen where she stands at SHORT range. | Erzähler | open_run_duration | Attack the boss without the refused movement clause | part 4 of level 1 | 90/64 | 10.5 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 1 (notiert vor Zug 2): #class Warrior was rejected; trying plain menu selection instead.
- zu Zug 4 (notiert vor Zug 5): Warrior creation completed; starter gear equipped, 5 Silver on hand.
- zu Zug 5 (notiert vor Zug 6): Engine confirmed the board only after a NOT ARRIVED correction; adder quest is L1, fits best.
- zu Zug 6 (notiert vor Zug 7): Registration costs 2 Silver; I have 5 Silver, leaving 3 for the contract work.
- zu Zug 7 (notiert vor Zug 8): Registered as F rank for 2 silver, plate received; 30 copper left.
- zu Zug 10 (notiert vor Zug 11): First search attempt failed (PER check); no adder found along the waterline yet.
- zu Zug 11 (notiert vor Zug 12): Washerwomen confirm the adder suns itself on the narrow path mid-morning and uses a mud shelf under a split willow downstream.
- zu Zug 12 (notiert vor Zug 13): Two search failures in a row; the adder moves along the whole ditch and may return down the ditch by day's end.
- zu Zug 13 (notiert vor Zug 14): Adder is MEDIUM, HP 24/24, currently unaware — good moment for a first strike.
- zu Zug 17 (notiert vor Zug 18): Charging from MEDIUM failed twice; movement must be explicitly declared to reach ENGAGED before attacking.
- zu Zug 18 (notiert vor Zug 19): Two combat refusals say no declared movement was recognized; trying explicit range wording.
- zu Zug 19 (notiert vor Zug 20): Three refusals: the engine never recognized my declared movement to ENGAGED; checking skills once for a closing ability or movement mechanic.
- zu Zug 20 (notiert vor Zug 21): Skill list has no movement/closing ability; the two earlier refusals combined movement+attack in one message, so I'll try movement as its own action.
- zu Zug 21 (notiert vor Zug 22): Movement alone finally worked; adder is ENGAGED and unaware.
- zu Zug 22 (notiert vor Zug 23): Adder defeated with ambush crit; loot: skin, 2 fangs; quest marked READY FOR TURN-IN.
- zu Zug 23 (notiert vor Zug 24): Level 2 gained with 5 free stat points to assign; wallet confirmed 6s5c. Clerk's payout wording was answered before the payout was confirmed in the result, which already paid out.
- zu Zug 24 (notiert vor Zug 25): Payout already recorded in engine result despite NOT POSSIBLE flag; narration matched the confirmed coin.
- zu Zug 25 (notiert vor Zug 26): Coin and XP confirmed despite the NOT POSSIBLE flag; stats now STR 8 VIT 8 WIL 6.
- zu Zug 30 (notiert vor Zug 31): Faintly animal smell in the pit — something may be denned in there.
- zu Zug 32 (notiert vor Zug 33): Two search attempts in the clearing and pit have failed; the animal smell persists, suggesting a den below that may hold the sextant.
- zu Zug 33 (notiert vor Zug 34): Quest target is 'the old charcoal-burner's clearing', not the pit — three pit searches have failed, so the sextant may be in the clearing above.
- zu Zug 34 (notiert vor Zug 35): Quarrel hints the sextant was taken from the kiln bank; quest search area is the clearing, and the kiln bank may be the spot to search once the men leave.
- zu Zug 35 (notiert vor Zug 36): The older man insists he never brought the sextant to the clearing, contradicting Tam's accusation — it may never have been here.
- zu Zug 37 (notiert vor Zug 38): Tam went still, eyes not on the sextant — he may want it or know who took it.
- zu Zug 38 (notiert vor Zug 39): The older man is likely Manat Rim per the HUD; he demanded the sextant though calling it Osric's — I decline. Tam may know someone in town was asking after me via Jorren's girl.
- zu Zug 39 (notiert vor Zug 40): Engine says NOT ARRIVED for part of the last reply; HUD confirms I'm in Glassmere with the quest ready for turn-in.
- zu Zug 40 (notiert vor Zug 41): Elma named Manat Rim and a younger charcoaler; her husband's grain sacking wrapped the sextant — she suspects it was carried there deliberately.
- zu Zug 41 (notiert vor Zug 42): HUD shows an odd partial quest entry mentioning 'settles for 27 cp if he chooses' — unclear what that refers to.
- zu Zug 42 (notiert vor Zug 43): Quest panel still shows RECOVER sextant open with an odd 'settles for 27 cp if he chooses' — possibly an optional reward choice pending.
- zu Zug 43 (notiert vor Zug 44): Odd: earlier engine results confirmed the sextant was handed over and only bread received, yet the turn-in refused because it is 'not in his hands' — the partial tier covers that properly.
- zu Zug 46 (notiert vor Zug 47): Engine earlier refused the room purchase as no binding total, but later confirmed arrival, payment and sleep — ledger wording was self-contradictory; coin figure unclear (9s2c minus 4c).
- zu Zug 48 (notiert vor Zug 49): HUD is stale (Day 1 evening, Hearthstone before check-in); engine confirms 8 silver 8 copper after payment. Adder fangs noted as sellable monster parts.
- zu Zug 49 (notiert vor Zug 50): HUD still stale at Day 1 evening; engine ledger remains the authority. Innkeeper's final price is one copper for the whole account.
- zu Zug 50 (notiert vor Zug 51): HUD is stale (Day 1 evening, Hearthstone) while the engine confirms breakfast paid and 91 copper — ledger stands as authority.
- zu Zug 51 (notiert vor Zug 52): HUD stale again (Day 1 evening while ledger confirmed Day 2 breakfast paid). Engine refused the Guild-hall approach as an 'already_completed' quest turn-in, but the clerk welcomes me and offers the live board.
- zu Zug 53 (notiert vor Zug 54): Leads panel shows Manat Rim demanding the sextant and unnamed 'listening' — possible link to Jorren, someone talking about Alaric in town.
- zu Zug 55 (notiert vor Zug 56): Two named short scenes active (Innkeeper B, Perrin) plus a Warenangebot panel — bed and hot pot may be purchasable here.
- zu Zug 57 (notiert vor Zug 58): Engine confirmed the purchase (-11 copper) but noted I hadn't reached the room; narration then showed me in it, so sleeping should settle the day.
- zu Zug 60 (notiert vor Zug 61): A Warenangebot panel appeared with my travel message; the clerk awaits my plain answer. Perrin's terms from last night still stand, and meeting time is the seventh bell.
- zu Zug 62 (notiert vor Zug 63): Engine says NOT ARRIVED at the mouth though the card shows the dungeon gate and party 1 — the entrance seems confirmed by the gate panel.
- zu Zug 63 (notiert vor Zug 64): Perrin and Dov are both gone; only Dov's charcoal stone remains. The gate panel offers entry on my word — I take it solo rather than wait.
- zu Zug 64 (notiert vor Zug 65): Perrin and Dov both absent despite the road out confirming meeting terms — inside count says party 1, I'm alone.
- zu Zug 65 (notiert vor Zug 66): Basic Attack maxes at ENGAGED from SHORT; a declared closing step was needed — trying movement first, then the strike.
- zu Zug 66 (notiert vor Zug 67): Ambush worked: C defeated instantly; A and B both bit me for 6 total, still ENGAGED.
- zu Zug 71 (notiert vor Zug 72): Ooze met at SHORT and unaware — basic Heavy Slash like the beetles; note rumour that slimes can eat blades.
- zu Zug 72 (notiert vor Zug 73): Heavy Slash refused at SHORT; need explicit movement into ENGAGED first. Note rumour that slimes can eat blades.
- zu Zug 75 (notiert vor Zug 76): Third chamber shows old miner tool-marks and an emptied crystal socket; hollow-sounding thin floor over water in places.
- zu Zug 76 (notiert vor Zug 77): Boss HP 145, unaware/awareness unknown — attacking from the rim where the floor is thick rather than the thin water-covered stone.
- zu Zug 77 (notiert vor Zug 78): Heavy Slash refused again because the Queen is at SHORT and no declared movement brings her into range; last time an explicit movement into ENGAGED was accepted.
- zu Zug 78 (notiert vor Zug 79): Second explicit movement into ENGAGED refused again; earlier ooze fight accepted the same phrasing, so wording alone may not be the issue.
- zu Zug 79 (notiert vor Zug 80): Heavy Slash refusals name no declared movement, so try a plain attack at her actual range.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t20 | 22 | 1 | – | nein | 1 | gewonnen, 75 XP |
| enc.t63 | 66 | 3 | – | nein | 3 | gewonnen, 360 XP |
| enc.t70 | 73 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **One Adder Too Many by the Reed Ditch** — active (Zug 8) → completed (Zug 23), READY
  - Aufgabe: Kill 1 reedy adder at the reed ditch along the stream-side walk south of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 reedy adder killed at the reed ditch along the stream-side walk south of Glassmere.
- **Goblins Rooting at the Broken Ford** — expired (Zug 60)
  - Aufgabe: Kill 5 ford goblins at the Broken Ford camp on the Woolward Road, a half-day north of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 5 ford goblins killed at the Broken Ford camp on the Woolward Road, a half-day north of Glassmere.
- **Clear the Outer Grottos of Glimmerdeep** — expired (Zug 60), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **The Washerwoman's Copper Sextant** — active (Zug 27) → completed (Zug 44)
  - Aufgabe: Elma Copperknot's late father's copper sextant was left leaning against the old charcoal-burner's post in the clearing south of Glassmere when her son came back from measuring the well-shaft, and she wants it found there and brought back to
  - Endzustand: The copper sextant has been recovered from the charcoal-burner's clearing and handed back to Elma Copperknot at the Guild hall.
- **Clear Glimmerdeep Grotto, Level 1** — active (Zug 61), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.

## Auffälligkeiten

- Zug 7, Nachricht 13 (planner_repaired): the planner's first answer needed a repair
- Zug 46, Nachricht 92 (extraction_repaired): the extractor's first answer needed a repair
- Zug 47, Nachricht 94 (extraction_repaired): the extractor's first answer needed a repair
- Zug 58, Nachricht 115 (planner_repaired): the planner's first answer needed a repair
- Zug 70, Nachricht 139 (stat_words): the player spent Stat Points in words, not with #assign; nothing was assigned (for review: did the story tell them as done?)
- Spieler: 18× keine gültige JSON-Entscheidung (Züge 3, 10, 11, 12, 14, 16, 28, 30, 32, 33, 38, 42, 47, 53, 60, 70, 71, 75)
- Einrichtung: reload restored test chat "Avereth Live 20261207-155409Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: scene_context 17, guild_canon_price 1, engine_owned_fact 5, anchor_first_contact 2, standpoint_evidence 1, engine_owned_combat 1, schema 11, thread_change 4, regard_evidence 5, knowledge_source 1, ambient 2, quest_goal 1, time_authority 2, no_go 1, offer 2, party_decision 1, world_rule 3, guild_quest_detail 1, entity_fact 1, quest_dependency 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 18/80 Erstantworten ungültig (22.5 %); 18 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 77 | 2 | 1.9 s | 4.4 s | 14368 | 12544 | 110 | 25 | stop 77 | 0 |
| board | 3 | 1 | 15.2 s | 31.8 s | 3482 | 0 | 1471 | 365 | stop 3 | 0 |
| narrator | 72 | 0 | 5.7 s | 9.8 s | 13177 | 5760 | 466 | 48 | stop 72 | 0 |
| extract | 74 | 2 | 4.0 s | 14.3 s | 16351 | 13824 | 389 | 177 | stop 74 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 30:33 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 12.0 s) | 0:33 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 23:49 min — Median 15.3 s, p90 32.0 s, max 63.4 s |
| 80 Züge, Spieler-Entscheidung | 2:57 min — Median 1.9 s, 18 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 3:06 min / 0:56 min / 8:04 min / 7:35 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 20.1 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 13:23 min, 80 Züge ≈ 26:47 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 4 | – | 63.4 s | 15.3 s |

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
