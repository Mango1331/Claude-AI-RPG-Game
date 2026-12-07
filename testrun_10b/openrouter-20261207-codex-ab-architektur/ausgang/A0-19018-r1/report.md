# Avereth Live-Test 20261207-135221Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Warrior: a practical traveller who likes dependable companions and wants to repay an early kindness.
- **Züge:** 80 · **Dauer:** 46:28 min · **LLM-Aufrufe der Engine/des Erzählers:** 236
- **Beobachtete Abdeckung:** 16 unterschiedliche gebuchte Reiseziele · 1 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 1 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 5
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 851f62782682 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/workspace/av287-host/SillyTavern), isolierte Instanz auf Port 8136, Start 12.0 s |
| Browser | chromium 156.0.8078.79 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/A0-19018-r1/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/A0-19018-r1/api/v1/models: 428 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-135221Z-roadside_livelihood“, Seed 19018 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Warrior as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select Warrior class in the creation menu | public roadside verge outside Glassmere | 80/60 | 2.9 s |
| 2 | I pick Heavy Slash and Guard as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation with two legal Warrior skills | public roadside verge outside Glassmere | 85/60 | 2.7 s |
| 3 | I walk into Glassmere and head straight for the Adventurers' Guild hall. | Erzähler | open_run_duration | Enter town and find the Guild to look for work | Adventurers' Guild hall, Glassmere | 85/60 | 41.4 s |
| 4 | I pay two silver at the counter to register, then step up to the board behind the rope and read the five notices. | Erzähler | open_run_duration | Register at the Guild and review contract notices | Adventurers' Guild hall, Glassmere | 85/60 | 26.2 s |
| 5 | I slide two silver across the counter to the clerk and sign the registration sheet. | Erzähler | open_run_duration | Complete Guild registration | Adventurers' Guild hall, Glassmere | 85/60 | 14.9 s |
| 6 | I take the Toll Clerk's Strongbox contract — the strongbox recovery at the old road toll stone — and ask the clerk to mark it active for me. | Erzähler | open_run_duration | Accept the strongbox recovery contract | Adventurers' Guild hall, Glassmere | 85/60 | 16.9 s |
| 7 | I thank the clerk and leave the hall by the south gate, heading for the old toll stone half a mile out on the verge. | Erzähler | open_run_duration | Travel to the toll stone and recover the strongbox | the road toll stone | 85/60 | 29.0 s |
| 8 | I check around and under the toll stone itself — look for loose earth, a hidden cache, or any sign of where the strongbox might be buried or… | Erzähler | open_run_duration | Search the toll stone site for the strongbox | the road toll stone | 85/60 | 11.8 s |
| 9 | I wave down the approaching grain wagon and ask the driver whether he saw anyone carry off the toll clerk's strongbox or anything from the a… | Erzähler | open_run_duration | Question the passing driver for clues on the missing strongbox | the road toll stone | 85/60 | 23.9 s |
| 10 | "Someone pinned a paper over his painted sign? That's worth knowing. Do you know which way south he went — any farm or crossroad he'd be hau… | Erzähler | open_run_duration | Follow the lead south toward the toll clerk's new camp | the road toll stone | 85/60 | 26.6 s |
| 11 | I follow the road south, walking brisk toward Millward's crossroads, watching for the tall brick mill and any sign of the clerk's hand-sled … | Erzähler | open_run_duration | Pursue the toll clerk's lead south | Millward's cross | 85/60 | 25.8 s |
| 12 | I follow the sled runner-lines down the mill lane toward the mill, keeping an eye out for the clerk or his sled. | Erzähler | open_run_duration | Track the hand-sled to the mill | Caelreth | 85/60 | 31.0 s |
| 13 | I take the dry sheep track to the right, skirting the flooded stretch until I regain the lane beyond the culvert. | Erzähler | open_run_duration | Bypass the flood on the firm ground and reach the mill | Caelreth | 85/60 | 28.9 s |
| 14 | I shout across the flood to the shape by the mill doors: "Hello there! I'm looking for the toll clerk — did he come down this lane with his … | Erzähler | open_run_duration | Call out to the figure across the water | Caelreth | 85/60 | 26.2 s |
| 15 | I call back: "The reed path he hauled the sled on — does it stay on this side of the water, and can a man on foot follow it south?" | Erzähler | open_run_duration | Learn whether the reed path is followable on foot | Caelreth | 85/60 | 24.7 s |
| 16 | I wade the flood at the culvert, using the flat testing stone and my staff for balance, feeling each step before I trust it. | Erzähler | open_run_duration | Cross the flood to reach the mill | Caelreth | 85/60 | 35.4 s |
| 17 | I call across to the miller: "Where does the ford above sit — up the mill road, or on the river above the mill? Point me and I'll leave you … | Erzähler | open_run_duration | Get directions to the ford from the miller | Caelreth | 85/60 | 28.2 s |
| 18 | I head back up the mill road to the crossroads, then west along the river side to the hay rick and leaning willow where the ford is, and cro… | Erzähler | open_run_duration | Reach the ford the miller described and cross to the far bank | the far bank at the ford | 85/60 | 61.9 s |
| 19 | I follow the sled tracks onto the reed path south of the ford, probing the ground with my staff for soft spots as I go. | Erzähler | open_run_duration | Track the clerk south along the reed path | the far bank at the ford | 85/60 | 44.4 s |
| 20 | I search the clerk's abandoned camp — the crushed mat, the square pit, and the scorched brazier ring — to see what he left behind or took wi… | Erzähler | open_run_duration | Search the clerk's campsite for clues | the far bank at the ford | 85/60 | 15.7 s |
| 21 | I skirt the flooded ground along its western dry margin, following the water's edge south and watching for any sign of the sled — tracks lea… | Erzähler | open_run_duration | Track the clerk past the drowned path edge | the far bank at the ford | 85/60 | 21.6 s |
| 22 | I head back north along the water's edge to the ford, then to the road toll stone to search it for the clerk's strongbox, as the quest direc… | Erzähler | open_run_duration | Search the road toll stone for the strongbox | the road toll stone | 85/60 | 29.9 s |
| 23 | I search the road toll stone — its base, crevices and the flattened verge around it — for the clerk's strongbox or any sign of where it was … | Erzähler | open_run_duration | Search the toll stone for the strongbox as the quest directs | the road toll stone | 85/60 | 20.1 s |
| 24 | I follow the fresh cart ruts and hoofprints along the road from the toll stone to work out which direction the cart took, and go that way, w… | Erzähler | open_run_duration | Track the cart away from the toll stone | the road toll stone | 85/60 | 21.4 s |
| 25 | I head east along the mill road toward Millward's cross, aiming to reach the mill and ask whoever keeps it whether they saw the night cart p… | Erzähler | open_run_duration | Follow the mill road goal to the mill and ask about the night cart | the mill at Millward's cross | 85/60 | 29.1 s |
| 26 | "Good evening. I'm tracking a night cart and hand-sled from the ford toll stone — the sled tracks end at your doors. Did the clerk bring som… | Erzähler | open_run_duration | Ask the miller about the night cart and sled | the mill at Millward's cross | 85/60 | 30.8 s |
| 27 | "Guild business, and here's my piece: the clerk's strongbox is missing and I'm to recover it. I only need a look at his sled and load in the… | Erzähler | open_run_duration | Get the miller's leave to inspect the clerk's sled and load in the shed | the mill at Millward's cross | 85/60 | 30.0 s |
| 28 | I examine the chest and the cut cords closely — checking whether the strongbox is among the load, whether the chest was opened, and the size… | Erzähler | open_run_duration | Inspect the tampered load for the strongbox | the mill at Millward's cross | 85/60 | 25.9 s |
| 29 | I hurry to the crossroads fingerpost and examine the unmoving man on its arm — is he breathing, is he the thin wool-capped clerk, and is he … | Erzähler | open_run_duration | Investigate the unmoving man at the crossroads | Millward's cross | 85/60 | 32.8 s |
| 30 | I check the wallet at the clerk's belt for papers, then follow the two lanes of heel-heavy boot prints north along the ford road, keeping an… | Erzähler | open_run_duration | Follow the killer's tracks toward the ford | Millward's cross | 85/60 | 19.4 s |
| 31 | I head back south and search the road toll stone and its surroundings for the strongbox or any sign it was buried or hidden nearby. | Erzähler | open_run_duration | Search the toll stone for the strongbox | Caelreth | 85/60 | 36.3 s |
| 32 | I stop where I stand and speak plainly: "Guild business — the clerk is dead at the crossroads and his strongbox is missing. I'm not here for… | Erzähler | open_run_duration | Talk down the two road wardens and learn why the road is closed | Caelreth | 85/60 | 56.3 s |
| 33 | "Then I'll wait for the steward's man and not cross the bend. Can either of you tell me where a man might get a fire and a dry corner tonigh… | Erzähler | open_run_duration | Stay friendly with the wardens, ask about shelter and ford conditions, wait for the stewar… | Caelreth | 85/60 | 30.6 s |
| 34 | I thank the pair and walk back to Millward's mill, asking there for the old miller and a dry corner over the kiln for the night. | Erzähler | open_run_duration | Take shelter at the mill and wait for the steward's man | the mill at Millward's cross | 85/60 | 30.6 s |
| 35 | I accept the free corner over the kiln and the bread and dripping with thanks, and settle in for the night at Millward's mill. | Erzähler | open_run_duration | Take shelter and sleep until morning | the mill at Millward's cross | 85/60 | 46.9 s |
| 36 | I eat the griddle bread, thank Hedley, and walk up the mill road to the cross to look at the man on the fingerpost arm. | Erzähler | open_run_duration | Investigate the unmoving figure at the cross — possibly the steward's man | Millward's cross | 85/60 | 28.6 s |
| 37 | I step up to the figure on the fingerpost arm and check whether he is alive — feeling for breath or a pulse — and if he is, cut him free and… | Erzähler | open_run_duration | Check on and rescue the bound man | Millward's cross | 85/60 | 38.0 s |
| 38 | I take the satchel from the post and try to rouse the young man, speaking to him and steadying him against the toll stone. | Erzähler | open_run_duration | Secure the satchel and revive the bound man | Millward's cross | 85/60 | 27.2 s |
| 39 | "Your satchel's safe — it's here in my hand. Who's 'she', and who took you? Talk while you can, I'll get you warm. | Erzähler | open_run_duration | Question the rescued man about the woman and his captors | Millward's cross | 85/60 | 40.1 s |
| 40 | "I'll warm you first, questions after. Can you walk if I carry the satchel? There's shelter back at the miller's house." | Erzähler | open_run_duration | Get the freezing rescued man to shelter | Millward's cross | 85/60 | 43.3 s |
| 41 | We take the high road round by the field gate toward the ford, the carter leaning on me, the satchel in my other hand — and I don't wave bac… | Erzähler | open_run_duration | Get the carter to shelter via the ford route | the ford above the culvert | 85/60 | 28.4 s |
| 42 | I stop at the ford's edge and scan the far bank and the road beyond for anyone waiting, then cross carefully with the carter if it's clear. | Erzähler | open_run_duration | Check the ford for the promised ambush, then cross with the carter | the ford above the culvert | 85/60 | 33.2 s |
| 43 | We've crossed — now I help the carter up the far bank road toward Hedley's mill house, keeping an eye on the way north where those boot prin… | Erzähler | open_run_duration | Get the carter to shelter at the miller's house | the mill at Millward's cross | 85/60 | 34.1 s |
| 44 | I set the satchel down before the miller and ask him to look at it while I tell them plainly: I found the carter bound at the fingerpost, no… | Erzähler | open_run_duration | Report the rescue, hand over the satchel, and offer to search for Netta before the tracks … | the mill at Millward's cross | 85/60 | 30.2 s |
| 45 | I head north up the ford road at a quick pace, following the tracks toward the drove gate with the white post, watching for Marta's camp and… | Erzähler | open_run_duration | Search for Netta north along the drove before the rain erases the tracks | Marta's wash camp on the drove | 85/60 | 24.4 s |
| 46 | "Alaric — a wool man from the mill. Hedley sent me north after the ford men. Two heavy-booted men passed your gate before dawn; they took th… | Erzähler | open_run_duration | Answer Marta and follow the cart-tracks toward the elms to find Netta and her girl | Marta's wash camp on the drove | 85/60 | 57.5 s |
| 47 | "Bessie's cart from the toll — and her man's carter bound at the fingerpost. Keep the dog back; I'm going to look under that canvas. Watch t… | Erzähler | open_run_duration | Approach Bessie's cart warily and check what's under the canvas | Marta's wash camp on the drove | 85/60 | 18.8 s |
| 48 | I draw my blade, get clear of the horses, and cut the lashings to pull back the canvas. | Erzähler | open_run_duration | Uncover the load under Bessie's cart, ready for anything | Marta's wash camp on the drove | 85/60 | 38.5 s |
| 49 | I pick up the toll clerk's strongbox. "I don't know who or when — but I'm taking this box back to the toll. First help me deal with that oil… | Erzähler | open_run_duration | Take the strongbox and secure the oil-soaked cart with Marta's help | Marta's wash camp on the drove | 85/60 | 32.3 s |
| 50 | "Then walk it with me — you and the dog know this drove better than I do. The box goes back to the toll, and we check on Bessie's man at the… | Erzähler | open_run_duration | Return the strongbox to the toll with Marta, checking the bound carter en route | the fingerpost on the drove | 85/60 | 21.3 s |
| 51 | "Nobody that matters. Bessie's safe — the cart's soaked and the box goes back to the toll. Did you see the woman pass, or hear which way the… | Erzähler | open_run_duration | Question the carter and continue toward the toll with Marta | the fingerpost on the drove | 85/60 | 17.4 s |
| 52 | "Toll house first, before those two come for the box. Marta, you and the dog lead the way — carter, can you walk with us that far?" I head d… | Erzähler | open_run_duration | Return the strongbox to the toll house with Marta and the carter | the road toll stone | 85/60 | 32.0 s |
| 53 | I draw my blade, check the door for signs of forcing, and look through the shutter gap before knocking — Marta, keep the carter and the dog … | Erzähler | open_run_duration | Investigate the toll house before entering | the road toll stone | 85/60 | 25.6 s |
| 54 | I call through the door: "I've the toll clerk's strongbox outside. Open up and it's yours — I mean no harm." | Erzähler | open_run_duration | Get whoever hides inside to answer, invoking the strongbox | the road toll stone | 85/60 | 31.5 s |
| 55 | I set the blade down by the toll stone and step back from it. "Blade's down, away from my hand. The box is iron-bound with a brass lock poli… | Erzähler | open_run_duration | Reassure the barricaded toll clerk and hand over the strongbox on his terms | the road toll stone | 85/60 | 75.7 s |
| 56 | "No hand sent me, and no pay owed — I found the cart looted on the drove and the box sitting on the wool. I carry it back because it belongs… | Erzähler | open_run_duration | Hand over the strongbox on the clerk's terms and get the door opened | the road toll stone | 85/60 | 49.2 s |
| 57 | I lift the strongbox from the toll stone and carry it in slow, setting it down on the table where he can see it — not sliding it. | Erzähler | open_run_duration | Hand over the strongbox to the toll clerk on his terms | the road toll stone | 85/60 | 33.6 s |
| 58 | I accept the broth and step inside. "Tell me about the two men — faces, direction, anything I might pass on to the Guild." | Erzähler | open_run_duration | Deliver the box done; gather information over broth | inside the toll house | 85/60 | 18.2 s |
| 59 | #quest Bring Back the Toll Clerk's Strongbox | System (Befehl) | open_run_duration | Check and close the delivered strongbox quest | inside the toll house | 85/60 | 3.3 s |
| 60 | I stand up. "Marta, show me the trampled ground past your huts — I'll walk north with you and keep an eye out for your girl along the way." | Erzähler | open_run_duration | Follow Marta north to the elms to look for her girl and the two men | the churned strip by the elms | 85/60 | 22.6 s |
| 61 | "Bessie's cart, then — the two men took her and whatever they wanted off her cart, and the drag path runs into the elms. Stay behind me a st… | Erzähler | open_run_duration | Follow the drag path into the elms to find Bessie and the two men | the hollow with Bessie's cart | 85/60 | 21.8 s |
| 62 | I take the blue cloth twist and study it — any blood, a knot, a writing inside — then follow the fresh boot prints north, Marta behind me. | Erzähler | open_run_duration | Follow the two men's trail north from the hollow, taking the cloth mark | woodcutter's loading clearing | 85/60 | 27.7 s |
| 63 | "Merk — Marta, tell me who that is while we walk." I follow the ox-cart's wide ruts west, keeping Marta behind me and an eye on whether we c… | Erzähler | open_run_duration | Pursue the ox-cart west while Marta explains Merk | the hedgerow by the rough grazing | 85/60 | 34.2 s |
| 64 | I hold Marta back in the hedgerow cover and hail the figure at the gap from a distance — "You there, with the billhook — is your name Bessie… | Erzähler | open_run_duration | Confront the watcher at the hedgerow gap from cover, keeping Marta safe | the hedgerow by the rough grazing | 85/60 | 38.3 s |
| 65 | I keep my voice low and say to Bessie: "Then leave with us now — walk back through the gap and let the cart go on without you. They've got t… | Erzähler | open_run_duration | Get Bessie to slip away with us before the watchers close in | the hedgerow by the rough grazing | 85/60 | 23.0 s |
| 66 | I step forward to meet the approaching drover in the open, hand away from my sword, and say evenly: "Your oxen keep moving and the girl walk… | Engine (Menü/Rückfrage) | open_run_duration | Let the drovers move on with Bessie aboard and get Marta home without a fight | the hedgerow by the rough grazing | 85/60 | 7.9 s |
| 67 | Just away from the field, back toward the hollow with Bessie's cart — I tell the drover the girl walks with him as far as the far stead, and… | Erzähler | open_run_duration | Take Marta back toward Bessie's cart and de-escalate with the drovers | the hollow with Bessie's cart | 85/60 | 15.9 s |
| 68 | I search Bessie's cart — the sacks, the canvas, the lamp-oil smell — then turn to Marta: "Now you tell me who Merk is. Your girl's gone off … | Erzähler | open_run_duration | Search Bessie's cart and press Marta about Merk | the hollow with Bessie's cart | 85/60 | 21.9 s |
| 69 | I say to Marta: "If Merk reads marks, she'll read who left them too — that's her business, not ours. My work is the strongbox. Back to the r… | Erzähler | open_run_duration | Pursue the strongbox lead at the toll stone | the road toll stone | 85/60 | 21.9 s |
| 70 | I help the carter up and steady him. "Easy — you're among friends. Two men cut you loose? Think now: did you see a woman pass on foot, north… | Erzähler | open_run_duration | Question the freed carter about the woman and the strongbox | the road toll stone | 85/60 | 29.2 s |
| 71 | I answer through the shutter gap: "No errand, no debt owed — I'm the man hunting your stolen strongbox. Your cart went north with two thieve… | Erzähler | open_run_duration | Answer the clerk and press for the chalk tally's origin | the road toll stone | 85/60 | 29.4 s |
| 72 | I tell the clerk: "Then the box isn't at the stone — it's gone north on your cart, toward the ford. I'm going after it." I ask the carter to… | Erzähler | open_run_duration | Pursue the strongbox trail north to the ford | the road widening past the third field | 85/60 | 31.5 s |
| 73 | I keep my feet still and say to the masked one: "Nothing on that cart is yours — it's the clerk's cart and the clerk's box. Walk away now an… | Erzähler | open_run_duration | De-escalate with the two bandits and talk them off the cart | the road widening past the third field | 85/60 | 14.2 s |
| 74 | I say to the masked one: "Name's Alaric. I'm the man the clerk sent north to bring back his cart and his box — Marta's owed for her kindness… | Erzähler | open_run_duration | Answer the bandit's question plainly and offer a final walk-away | the road widening past the third field | 85/60 | 26.0 s |
| 75 | I draw my blade and step in at Merk. "Wrong side of the water, then. Come on." | Erzähler | open_run_duration | Fight the two bandits to recover the strongbox | the road widening past the third field | 85/60 | 17.2 s |
| 76 | I press in at Merk with a short, low cut to his midsection, keeping the cart wheel between me and Wat's bow. | Erzähler | open_run_duration | Attack Merk while using the cart as cover from Wat | the road widening past the third field | 2/60 | 11.2 s |
| 77 | I raise my blade in guard and back away toward the road's south edge, out of the bill-hook's reach. | Erzähler | open_run_duration | Survive: HP is 2, so disengage with Guard plus a withdrawal instead of trading blows with … | the road widening past the third field | 2/60 | 14.2 s |
| 78 | I keep my blade up in guard and back another step south, calling as I go: "Your orders were the ford, Merk — wait for Marta there. This is t… | Erzähler | open_run_duration | Survive at 2 HP: guard, withdraw, and press Merk with his own orders while Wat's aim is se… | the road widening past the third field | 2/60 | 25.3 s |
| 79 | I raise my blade in guard and back away south once more, yelling to Marta: "Marta — ring the bell! Call for help!" | Erzähler | open_run_duration | Guard and withdraw again at 2 HP while asking Marta to raise the alarm | the road widening past the third field | 2/60 | 24.0 s |
| 80 | I sprint away south, blade still up, putting the whole turn into distance while the bell rings. | Erzähler | open_run_duration | Escape toward help at 2 HP while Marta's bell covers me and Wat is distracted | the road widening past the third field | 2/60 | 30.6 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 7 (notiert vor Zug 8): The strongbox isn't visible; the notice on the stone is rain-washed with only 'TOLL' and part of a name legible.
- zu Zug 9 (notiert vor Zug 10): The strongbox was never stolen — the toll clerk packed everything himself onto a hand-sled heading south; the nailed notice is someone else's writing covering his painted sign.
- zu Zug 15 (notiert vor Zug 16): ENGINE RESULT earlier flagged NOT ARRIVED: shouts across the flood didn't happen there; only the near bank is confirmed. The miller did confirm the clerk left south on the reed path with sled and strongbox.
- zu Zug 16 (notiert vor Zug 17): The miller is on the far bank; his answers have come only after some of my shouts. Wet legs are stiffening — the crossing attempt cost time and comfort but nothing confirmed lost.
- zu Zug 17 (notiert vor Zug 18): Culvert crossing failed — scour-hole, no footing. Miller gave ford directions: crossroads, then west a quarter mile to a hay rick and willow; sled tracks head south on the far side.
- zu Zug 19 (notiert vor Zug 20): Tracks end at a dry islet at the flooded path's edge; clerk camped there, then tracks simply stop at the water.
- zu Zug 20 (notiert vor Zug 21): HUD shows my location as the far bank at the ford though I'm at the reed-path islet — location label may be lagging. The search of the camp failed (PER check); the clerk left deliberately by water or was taken by it.
- zu Zug 21 (notiert vor Zug 22): The drowned margin gave nothing: no tracks leave the water, no boat, no way around. Quest panel points to the road toll stone as the search target.
- zu Zug 24 (notiert vor Zug 25): Tracking failed both directions; goal panel points to the mill at Millward's cross — ask there.
- zu Zug 25 (notiert vor Zug 26): Sled lines run from the crossroads straight to the mill doors, so whatever the clerk hauled came here.
- zu Zug 26 (notiert vor Zug 27): Miller confirms the clerk hauled tent, chest and stove here at dusk and left the sled overnight; he hasn't returned. Miller requires a Guild plate before opening anything.
- zu Zug 28 (notiert vor Zug 29): Strongbox not in the chest; heavy-booted visitor cut the cords at night. Motionless man on the fingerpost arm since dinnertime may be connected.
- zu Zug 29 (notiert vor Zug 30): Clerk murdered with one blow; strongbox not on the body; heavy-booted prints head north to the ford road.
- zu Zug 30 (notiert vor Zug 31): Quest panel hints the strongbox may be at the road toll stone; clerk carried no wallet or papers.
- zu Zug 31 (notiert vor Zug 32): Engine refused the toll stone search before meeting these men; two armed men block the way — one with a billhook, one with a cudgel — and the clerk's sled load (stove, canvas) sits half unloaded behind them.
- zu Zug 32 (notiert vor Zug 33): Wardens confirm strongbox was not on the sled when they hauled it; road shut on the toll steward's orders until his man arrives by morning.
- zu Zug 33 (notiert vor Zug 34): Wardens confirm the strongbox was not on the sled; road opens only when the steward's man arrives by morning, if the ford lets him cross.
- zu Zug 35 (notiert vor Zug 36): Millward's loft never counted as reached by the engine, but sleep and recovery happened; the figure sat all night in the rain without moving — odd for a living man.
- zu Zug 37 (notiert vor Zug 38): The man is not the clerk; he was bound to the fingerpost and his satchel hangs there. The duplicate miller shape across the flood is a confirmed mystery.
- zu Zug 39 (notiert vor Zug 40): The satchel's contents worry the carter; it may be the strongbox trail or bait the captors want found.
- zu Zug 41 (notiert vor Zug 42): We're at the ford now; the carter says it's crossable but an ambush here was predicted.
- zu Zug 42 (notiert vor Zug 43): Crossing succeeded despite the fall; a single unexplained bell tolled to the north, same direction as hours-old boot prints.
- zu Zug 43 (notiert vor Zug 44): Carter and his wife are listed as one entry in the HUD — possibly a parsing oddity; the narrator confirms the wife is present. The hide at the ford faced the mill side, so its watchers saw the mill, not the road south.
- zu Zug 45 (notiert vor Zug 46): Boot prints the miller feared went through the same white-posted gate; Marta's tracks point north toward the elms.
- zu Zug 46 (notiert vor Zug 47): Camp dog is present and growling at the cart but not at me — may be useful. Marta's girl Netta still unaccounted for.
- zu Zug 48 (notiert vor Zug 49): The soft thing dragged into the cart is gone with the two men — Netta still unaccounted for; the strongbox was left behind deliberately atop the wool.
- zu Zug 49 (notiert vor Zug 50): The quest is confirmed open in the HUD; the carter's condition at the fingerpost is unverified.
- zu Zug 50 (notiert vor Zug 51): The two men cut the carter loose and asked after a woman walking north carrying something — possibly Netta.
- zu Zug 53 (notiert vor Zug 54): HUD quest says the strongbox recovery target is 'search: the road toll stone', not the toll house — the box may belong elsewhere.
- zu Zug 55 (notiert vor Zug 56): The quest HUD still lists the recovery target as 'search: the road toll stone', so the quest may not close until the box is actually in the clerk's hands or the System confirms it.
- zu Zug 56 (notiert vor Zug 57): Engine says Alaric never reached the toll house; the box must physically be carried inside.
- zu Zug 57 (notiert vor Zug 58): Narration confirms delivery, but the HUD quest still lists 'RECOVER strongbox (search: the road toll stone)' as open — may need closing via the quest panel.
- zu Zug 58 (notiert vor Zug 59): Narration confirms the box is back with the clerk, but the HUD still lists RECOVER strongbox as open — verifying via quest panel before leaving.
- zu Zug 59 (notiert vor Zug 60): Quest panel still lists the strongbox as open with a search target at the toll stone despite confirmed delivery; delivery evidence is recorded but status not closed.
- zu Zug 60 (notiert vor Zug 61): Strongbox quest still shows RECOVER (search: the road toll stone) as open despite recorded handover and clerk keeping the box; noted again but not blocking.
- zu Zug 63 (notiert vor Zug 64): A fourth figure with a billhook watches the cart, possibly Marta's girl; calling out from cover before approaching.
- zu Zug 66 (notiert vor Zug 67): Bessie claims half the sacks hold stones and plans to slip away at the far stead; the strongbox lead at the toll stone is still open.
- zu Zug 68 (notiert vor Zug 69): Merk: older drover woman in clogs, buys Marta's soda, herds with sons; the wit's mark greased with her cart's oil reads as a five-stroke account. The search of Bessie's cart found nothing hidden — the clerk's satchel went with the two men onto the wider cart.
- zu Zug 70 (notiert vor Zug 71): The clerk was hiding behind the toll house door; a clog-wearing woman passed north before first light — Merk likely. Strongbox trail points to the ford.
- zu Zug 73 (notiert vor Zug 74): Bandit A expects Marta and was told to wait at the ford — someone organized this. Marta stares at the sacks she hid under fleece, suggesting something besides the strongbox is on the cart.
- zu Zug 74 (notiert vor Zug 75): Merk is the masked man; Marta disclaims loyalty and wants off the road.
- zu Zug 75 (notiert vor Zug 76): Marta warned 'don't do it here' — she may fear what's hidden under the fleece getting exposed.
- zu Zug 76 (notiert vor Zug 77): Merk hits far above his stated damage band — he may not be an ordinary bandit. Wat has not fired; the cart wheel is holding the bow off.
- zu Zug 79 (notiert vor Zug 80): Wat's attention split toward the bell — first hesitation shown; bell apparently one of the cart's goods, fitting Marta's earlier hesitation about the fleece.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t74 | 76 | 1 | – | nein | – | offen |

## Quests

- **Bring Back the Toll Clerk's Strongbox** — active (Zug 6)
  - Aufgabe: Clerk Hetch left his strongbox at the old road toll stone on the verge outside Glassmere and has not been able to return for it. Recover the strongbox and bring it back to the Guild.
  - Endzustand: The clerk's strongbox is found at the road toll stone and brought back to the Guild.

## Auffälligkeiten

- Zug 5, Nachricht 9 (planner_repaired): the planner's first answer needed a repair
- Zug 18, Nachricht 36 (extraction_repaired): the extractor's first answer needed a repair
- Zug 38, Nachricht 75 (planner_repaired): the planner's first answer needed a repair
- Zug 55, Nachricht 110 (extraction_repaired): the extractor's first answer needed a repair
- Zug 72, Nachricht 143 (planner_repaired): the planner's first answer needed a repair
- Spieler: 27× keine gültige JSON-Entscheidung (Züge 4, 11, 13, 14, 15, 20, 22, 24, 25, 26, 32, 33, 35, 38, 40, 49, 52, 53, 55, 57, 62, 63, 64, 65, 68, 72, 73)
- Einrichtung: reload restored test chat "Avereth Live 20261207-135221Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: npc_continuity 2, time_authority 3, scene_context 22, world_rule 8, entity_fact 1, quest_dependency 1, thread_source 2, thread_change 17, schema 5, no_go 4, road_halt 1, travel_time 2, anchor_first_contact 5, offer 1, knowledge_source 6, ambient 1, pc_inventory 5, passage 1, arrival_evidence 1, regard_evidence 4, quest_goal 1, guild_quest_detail 1, engine_owned_fact 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 27/80 Erstantworten ungültig (33.8 %); 27 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 80 | 3 | 2.7 s | 8.3 s | 14523 | 12544 | 125 | 58 | stop 80 | 0 |
| board | 2 | 1 | 12.4 s | 16.4 s | 4015 | 3072 | 1514 | 234 | stop 2 | 0 |
| narrator | 76 | 0 | 7.6 s | 12.3 s | 12914 | 8960 | 582 | 99 | stop 76 | 0 |
| extract | 78 | 2 | 12.3 s | 24.2 s | 16371 | 13696 | 877 | 367 | stop 78 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 46:28 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 12.0 s) | 0:33 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 37:31 min — Median 28.0 s, p90 43.3 s, max 75.7 s |
| 80 Züge, Spieler-Entscheidung | 5:03 min — Median 2.6 s, 27 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 4:41 min / 0:25 min / 10:58 min / 17:07 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 31.9 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 21:17 min, 80 Züge ≈ 42:34 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spieler | 55 | – | 35.1 s | 2.6 s |
| Provider extract | 46 | 137 | 41.0 s | 12.3 s |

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
