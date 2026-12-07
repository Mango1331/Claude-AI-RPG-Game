# Avereth Live-Test 20261207-151944Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Warrior: a practical traveller who likes dependable companions and wants to repay an early kindness.
- **Züge:** 80 · **Dauer:** 29:40 min · **LLM-Aufrufe der Engine/des Erzählers:** 205
- **Beobachtete Abdeckung:** 10 unterschiedliche gebuchte Reiseziele · 1 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 1 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 27
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | b304f65135f0 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/workspace/av287-host/SillyTavern), isolierte Instanz auf Port 8183, Start 21.1 s |
| Browser | chromium 156.0.8078.79 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/A1-19018/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/A1-19018/api/v1/models: 428 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 21 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-151944Z-roadside_livelihood“, Seed 19018 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose the Warrior base class. | Engine (Menü/Rückfrage) | creation_complete | Pick Warrior as base class | public roadside verge outside Glassmere | 80/60 | 2.9 s |
| 2 | I choose Heavy Slash and Guard as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Complete character creation step 2 | public roadside verge outside Glassmere | 85/60 | 2.7 s |
| 3 | I walk into Glassmere and head to the Adventurers' Guild hall to look for work. | Erzähler | creation_complete | Enter town and seek the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 37.9 s |
| 4 | I walk to the notice board and read the posted contracts. | Erzähler | creation_complete | Find a starter job at the Guild board | Adventurers' Guild hall, Glassmere | 85/60 | 16.5 s |
| 5 | I'd like to register with the Guild. Here are my two silver. |  | open_run_duration | Register with the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 5.8 s |
| 6 | I hand the clerk two silver and ask her to add me to the Guild rolls. | Erzähler | creation_complete | Register with the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 13.8 s |
| 7 | I'd like to take the adder contract at the reed flats, please. Make it active. | Erzähler | open_run_duration | Accept the level 1 adder contract at the desk | Adventurers' Guild hall, Glassmere | 85/60 | 11.7 s |
| 8 | I sign the slip on the counter, then ask the clerk where I can buy a spear or a shield before I head out. | Erzähler | open_run_duration | Accept the adder contract and gear up before the hunt | Adventurers' Guild hall, Glassmere | 85/60 | 14.9 s |
| 9 | I thank the clerk and head to Harl Bent's shop on Cooper's Row to ask about buying a spear. | Erzähler | open_run_duration | Gear up at the spear-carver before the adder hunt | Harl Bent's shop | 85/60 | 25.4 s |
| 10 | "The plain one suits me, but I've only thirty coppers on me. Would you take the adder's forty-copper Guild payout on trust, or part of it as… | Erzähler | open_run_duration | Try to afford a spear despite low funds | Harl Bent's shop | 85/60 | 14.2 s |
| 11 | I take the trust deal: I pay thirty coppers now, owe Harl fifty when the Guild pays out for the adder. Please head the plain spear while I w… | Engine (Menü/Rückfrage) | open_run_duration | Accept Harl's conditional trust offer and buy the plain spear | Harl Bent's shop | 85/60 | 8.8 s |
| 12 | Let's book it as your binding credit offer, Harl: thirty coppers now and fifty owed when the Guild pays out my adder money. | Erzähler | open_run_duration | Get Harl to make the trust terms a binding offer, then buy the plain spear | Harl Bent's shop | 85/60 | 25.9 s |
| 13 | I say it back plain, Harl: thirty copper now for the spear, fifty owed off the adder money when the Guild pays — and I mark the paper. | Engine (Menü/Rückfrage) | open_run_duration | Accept Harl's stated credit terms and buy the spear | Harl Bent's shop | 85/60 | 7.0 s |
| 14 | Harl, the deal stands: thirty coppers now, fifty owed when the Guild pays, for the eighty-copper spear. I hand you the thirty and mark the p… |  | open_run_duration | Book the spear purchase on Harl's credit terms | Harl Bent's shop | 85/60 | 5.8 s |
| 15 | Harl, I'll take the plain spear on your credit terms: thirty coppers now on collection, and fifty owed to you out of the Guild's adder payou… | Erzähler | open_run_duration | Book the spear purchase on Harl's credit terms | Harl Bent's shop | 85/60 | 15.8 s |
| 16 | If that total suits you — thirty now and fifty out of my adder money, for the eighty-copper spear — then it suits me too. I say so in those … | Erzähler | open_run_duration | Accept Harl's written credit terms and buy the plain spear | Harl Bent's shop | 85/60 | 37.7 s |
| 17 | I can't lay out thirty today, Harl. I'll come back with the full eighty coppers once the Guild pays out for my adder, and we'll deal then. | Erzähler | open_run_duration | Decline the deposit offer and plan to return with the adder payout | Harl Bent's shop | 85/60 | 19.8 s |
| 18 | I leave Harl's shop and head past the tanners' walk to the mudflats to hunt the mudflat adder, watching my footing in the soft ground. | Erzähler | open_run_duration | Hunt the adder quest | the reed flats where the Glassmere outflow meets the lake shallows | 85/60 | 23.4 s |
| 19 | I step carefully along the timber path into the reed beds, watching the soft ground and searching the channels for the mudflat adder. | Erzähler | open_run_duration | Hunt the adder in the flats | the reed flats where the Glassmere outflow meets the lake shallows | 85/60 | 16.3 s |
| 20 | I keep working along the outflow channel, checking the warm mud banks and tussocks for the adder. | Erzähler | open_run_duration | Continue hunting the mudflat adder in the reed flats | the reed flats where the Glassmere outflow meets the lake shallows | 85/60 | 12.5 s |
| 21 | I follow the outflow channel toward where it bends into the lake shallows, watching the water's edge for the adder. | Erzähler | open_run_duration | Continue hunting the mudflat adder along the channel toward the shallows | the bend where the outflow spreads into the lake shallows | 85/60 | 14.5 s |
| 22 | I brace on the firm mud spine and charge the adder with my spear before it can close the distance. | Engine (Menü/Rückfrage) | open_run_duration | Attack the adder with my spear, staying on the firmer bank | the bend where the outflow spreads into the lake shallows | 85/60 | 4.0 s |
| 23 | I charge the adder with my spear using Basic Attack, striking before it can close the distance. | Engine (Menü/Rückfrage) | open_run_duration | Attack the adder with the spear | the bend where the outflow spreads into the lake shallows | 85/60 | 5.5 s |
| 24 | I advance the fifteen paces along the mud spine to close with the adder, then attack it with my spear using Basic Attack. | Engine (Menü/Rückfrage) | open_run_duration | Close to range and strike the adder | the bend where the outflow spreads into the lake shallows | 85/60 | 4.6 s |
| 25 | I move up along the mud spine to ENGAGED with Mudflat Adder A, then attack it with my spear using Basic Attack. | Engine (Menü/Rückfrage) | open_run_duration | Close the distance to SHORT and strike the adder | the bend where the outflow spreads into the lake shallows | 85/60 | 4.5 s |
| 26 | As my combat action, I move from SHORT to ENGAGED with Mudflat Adder A along the mud spine. | Erzähler | open_run_duration | Close the distance with a declared combat move, then attack next turn | the bend where the outflow spreads into the lake shallows | 84/60 | 14.1 s |
| 27 | I attack Mudflat Adder A with my spear using Heavy Slash. | Erzähler | open_run_duration | Strike the adder now that I'm ENGAGED | the bend where the outflow spreads into the lake shallows | 84/60 | 15.2 s |
| 28 | I return to the Guild branch and turn in the completed Cull the Mudflat Adder contract. | Erzähler | open_run_duration | Turn in the adder contract for the payout | Adventurers' Guild hall, Glassmere | 84/60 | 15.1 s |
| 29 | #assign VIT 3 WIL 2 | System (Befehl) | open_run_duration | Spend the five free Stat Points from the level up | Adventurers' Guild hall, Glassmere | 84/60 | 2.8 s |
| 30 | I head to Harl Bent's shop, check my coin, and buy the held common F-Rank spear at 80 cp, paying when he confirms the price. | Erzähler | open_run_duration | Buy the promised spear upgrade with the payout coin | Harl Bent's shop | 84/60 | 20.6 s |
| 31 | Harl, I'll take the held common spear at eighty copper — four silver. Here's the coin. | Engine (Menü/Rückfrage) | open_run_duration | Buy the held spear at the confirmed price of 80 cp | Harl Bent's shop | 84/60 | 11.9 s |
| 32 | I buy the common F-Rank spear from Harl Bent at the named price of 80 cp — four silver — and pay him now. |  | open_run_duration | Complete the held spear purchase at the confirmed price | Harl Bent's shop | 84/60 | 6.1 s |
| 33 | I buy the common F-Rank spear from Harl Bent for 80 copper. | Erzähler | open_run_duration | Complete the held spear purchase at the named price of 80 copper | Harl Bent's shop | 84/60 | 26.4 s |
| 34 | Then I'll take the crude one — I buy the crude F-Rank spear from Harl Bent for 48 copper. | Engine (Menü/Rückfrage) | open_run_duration | Buy the affordable crude spear today at the named price | Harl Bent's shop | 84/60 | 5.6 s |
| 35 | I buy the crude F-Rank spear from Harl Bent for 48 copper total, paying now. | Engine (Menü/Rückfrage) | open_run_duration | Complete the clarified purchase of the crude spear | Harl Bent's shop | 84/60 | 6.1 s |
| 36 | I buy one crude F-Rank spear from Harl Bent, total price 48 copper. | Erzähler | open_run_duration | Complete the clarified purchase of the crude spear | Harl Bent's shop | 84/60 | 19.3 s |
| 37 | #quests | System (Befehl) | open_run_duration | Check the adder bounty status before heading to the Guild | Harl Bent's shop | 84/60 | 2.7 s |
| 38 | I shoulder my new crude spear and head to the Glassmere Adventurers' Guild hall to report the completed adder cull and collect the payout. | Erzähler | open_run_duration | Turn in the completed adder quest at the Guild | Adventurers' Guild hall, Glassmere | 84/61 | 25.1 s |
| 39 | The adder payout was collected this morning, so nothing to turn in. I ask the clerk to register me for the 'Is the Ford Marker Still Standin… | Erzähler | open_run_duration | Take a simple novice contract | Adventurers' Guild hall, Glassmere | 84/61 | 13.3 s |
| 40 | I leave the Guild by the Eastgate road, past the tanneries, and follow it east to the ford to check the old crossing-stone at the shallow en… | Erzähler | open_run_duration | Travel to the ford and inspect the marker for the active quest | the old crossing-stone at the shallow ford | 84/65 | 22.4 s |
| 41 | I check the quest panel, then head back west along the Eastgate road to report the standing marker at the Guild. | Erzähler | open_run_duration | Turn in the ford marker quest after confirming it's READY | Adventurers' Guild hall, Glassmere | 84/66 | 21.7 s |
| 42 | "Three-toed tracks, deep-sunk like a large bird's, within a stride of the stone and heading east toward the reed beds — and the gravel aroun… | Erzähler | open_run_duration | Report the odd tracks to the clerk as asked | Adventurers' Guild hall, Glassmere | 84/66 | 34.0 s |
| 43 | "That was the lot, thank you — send word if the reeve's office posts a follow-on." I head to Harl Bent's shop to settle the promised common … | Erzähler | open_run_duration | Buy the held spear and check gear | Harl Bent's shop | 84/67 | 37.8 s |
| 44 | I take the spear-carver up on his offer: "Eighty coppers for the common spear, as agreed — here's the coin." I pay and take the spear, then … | Erzähler | open_run_duration | Buy the held spear with an explicit accepted offer, then look at armour | Harl Bent's shop | 84/67 | 24.7 s |
| 45 | "The gambeson at forty-eight coppers, then — I'll take it, and we can skip the fitting for now." I pay and take it. | Erzähler | open_run_duration | Buy the engine-confirmed gambeson offer | Harl Bent's shop | 84/67 | 36.3 s |
| 46 | "Let's count them properly, mistress — spill the tin on the counter and we'll settle it plain. If hooks are missing, the boy pays; if not, y… | Erzähler | open_run_duration | Calmly settle the fish-hook dispute at the counter | Harl Bent's shop | 84/67 | 20.6 s |
| 47 | "Come here, lad — you know the reed beds east of the ford? Something big and three-toed left tracks there this morning. What have you heard … | Erzähler | open_run_duration | Ask the street boy about the three-toed tracks and any street rumour | Harl Bent's shop | 84/67 | 23.0 s |
| 48 | I hold up a copper. "For your ears, lad — anything else the streets say about what's walking the east shallows, bring it to me and there's m… | Engine (Menü/Rückfrage) | open_run_duration | Pay the boy a retainer for street news on the creature | Harl Bent's shop | 84/67 | 6.3 s |
| 49 | I hand the boy the copper directly. "First of it, lad — anything new the streets say about the east shallows, bring it to me." | Erzähler | open_run_duration | Retain the street boy for news on the ford creature | Harl Bent's shop | 84/67 | 22.9 s |
| 50 | I press the copper into his palm. "Done — a silver for news with teeth, three coppers for plain talk, and you'll find me at the Wooly Ewe on… |  | open_run_duration | Accept the street boy's news terms and name a place to be found | Harl Bent's shop | 84/67 | 14.6 s |
| 51 | #equipment | System (Befehl) | open_run_duration | Verify the gambeson purchase and equip it | Harl Bent's shop | 84/67 | 3.0 s |
| 52 | #bag | System (Befehl) | open_run_duration | Check coin and confirm what I can actually pay the boy with | Harl Bent's shop | 84/67 | 3.1 s |
| 53 | I unequip nothing and put on the common F-Rank gambeson from my bag, then pay the street boy three coppers for his plain talk. | Erzähler | open_run_duration | Equip confirmed gambeson and pay the boy's plain-talk rate | Harl Bent's shop | 84/67 | 17.6 s |
| 54 | I press the three coppers into his open palm and close his fingers around them. "There — three for the telling. Where do I find you when the… | Erzähler | open_run_duration | Actually pay the street boy his plain-talk rate and keep him as a news source | Harl Bent's shop | 84/67 | 13.7 s |
| 55 | I leave for the Wooly Ewe on Lamb Street and settle in there where the boy can find me. | Erzähler | open_run_duration | Establish the meeting place and wait for the street boy's news | the Wooly Ewe on Lamb Street | 84/68 | 18.5 s |
| 56 | I ask the innkeeper whether she has a bed for the night and what it costs. | Erzähler | open_run_duration | Secure lodging for recovery | the Wooly Ewe on Lamb Street | 84/68 | 12.6 s |
| 57 | I take the truckle bed in the loft for four coppers and pay Nadet when I take it. | Erzähler | open_run_duration | Book the affordable lodging for overnight recovery | the Wooly Ewe on Lamb Street | 84/68 | 10.4 s |
| 58 | "Now, Nadet — four coppers for the truckle, taken." I pay her the four coppers. | Erzähler | open_run_duration | Book the truckle bed at the confirmed price of 4 cp | the Wooly Ewe on Lamb Street | 84/68 | 10.7 s |
| 59 | #pay dec.pay.t40.1 | System (Befehl) | open_run_duration | Pay the confirmed 4 cp for the truckle bed | the Wooly Ewe on Lamb Street | 84/68 | 3.0 s |
| 60 | "Nadet — I'm expecting a street boy to find me here. If one comes looking, send him to me," I say, then settle by the candle to wait. | Erzähler | open_run_duration | Wait at the meeting spot for the street boy's news | the Wooly Ewe on Lamb Street | 84/68 | 51.2 s |
| 61 | "I'll take the telling with teeth — what's your full price for it? Name the total. I've coin coming; if it's a silver, you'll have it when I… | Erzähler | open_run_duration | Get the boy's binding total price for the silver telling before accepting it | the Wooly Ewe on Lamb Street | 84/68 | 22.2 s |
| 62 | "It stands — one silver for the teeth, three for the plain talk, both paid when I've coin in hand. Now tell me this for free: who in town pa… | Erzähler | open_run_duration | Confirm the boy's terms and seek a paying lead | the Wooly Ewe on Lamb Street | 84/68 | 29.1 s |
| 63 | "Yes, sup — ladle two, and put both on my slate; I'll settle when I've coin. You can start the plain talk while we eat, the coppers come aft… | Engine (Menü/Rückfrage) | open_run_duration | Share supper with the street boy and let him deliver the plain talk on deferred payment | the Wooly Ewe on Lamb Street | 84/68 | 14.3 s |
| 64 | Buying two bowls of the supper pot from Nadet, on my slate to be settled when I've coin — at whatever she names as the total for two. | Erzähler | open_run_duration | Clarify the supper purchase the System asked for | the Wooly Ewe on Lamb Street | 84/68 | 17.0 s |
| 65 | "We sit easy — four coppers the pair on the slate, settled same day coin comes. Ladle up," I say, accepting Nadet's named offer. | Erzähler | open_run_duration | Accept the supper purchase at the confirmed price of 4 cp on slate | the Wooly Ewe on Lamb Street | 84/68 | 20.3 s |
| 66 | I buy two bowls of the supper pot from Nadet for four coppers, on her slate until the same day my coin comes. | Erzähler | open_run_duration | Book the supper purchase at Nadet's named total | the Wooly Ewe on Lamb Street | 84/68 | 16.8 s |
| 67 | "Nadet — any pots to carry, crates to shift, or stables to muck before supper's done? Pay me a copper and I'll work it off honest, right now… | Erzähler | open_run_duration | Earn a copper by odd work so the slate supper can be paid honestly | the Wooly Ewe on Lamb Street | 84/68 | 20.3 s |
| 68 | "Done — all three, done proper. Where's the cask and the barrow? I'll start on the water now." | Erzähler | open_run_duration | Take Nadet's one-copper work offer to earn coin and the two bowls | the Wooly Ewe on Lamb Street | 84/68 | 27.7 s |
| 69 | I finish the barrow first — splitting and stacking the wood neat in the yard — then head into the stable to see to the horse before supper's… | Erzähler | open_run_duration | Complete Nadet's remaining two tasks for the promised copper and bowls | the inn stable | 84/68 | 26.9 s |
| 70 | I see to the mare — refill the water bucket, clear the gray hay, fork out the damp corner and lay fresh straw, working quiet to keep her eas… | Erzähler | open_run_duration | Complete the stable task for Nadet's copper and bowls | the inn stable | 84/68 | 10.6 s |
| 71 | I head back to Nadet and say, "All three done proper — cask filled, wood stacked, mare seen to. That's the copper and the two bowls you prom… | Erzähler | open_run_duration | Claim Nadet's promised copper and supper bowls for the completed work | the Wooly Ewe on Lamb Street | 84/68 | 13.3 s |
| 72 | #status | System (Befehl) | open_run_duration | Check whether the promised copper and coin state are recorded before paying Nadet | the Wooly Ewe on Lamb Street | 84/68 | 3.3 s |
| 73 | #bag | System (Befehl) | open_run_duration | Check whether the promised copper is in my possession before paying Nadet | the Wooly Ewe on Lamb Street | 84/68 | 3.3 s |
| 74 | #audit | System (Befehl) | open_run_duration | Check the work-payment entry before paying Nadet | the Wooly Ewe on Lamb Street | 84/68 | 3.1 s |
| 75 | "Nadet, all three chores are done — cask filled, wood stacked, mare seen to proper. I'm short the copper till the tavern pays out; bowls can… | Erzähler | open_run_duration | Claim the promised copper and supper bowls for the completed chores despite the bag showin… | the Wooly Ewe on Lamb Street | 84/68 | 18.7 s |
| 76 | I take the copper from the counter and say, "One bowl tonight on that, then — the slate carries the rest." | Erzähler | open_run_duration | Pay for one bowl of supper pot with the earned copper | the Wooly Ewe on Lamb Street | 84/68 | 31.5 s |
| 77 | "Nadet, there's no tavern — I'm new off the road and told it hopeful. Keep the copper against the slate if you must, but the chores were don… | Erzähler | open_run_duration | Be honest with Nadet to settle supper terms | the Wooly Ewe on Lamb Street | 84/68 | 17.1 s |
| 78 | "The truckle too, worked off same as the pots — tell me what you need done and I'll do it. And I'll take that bowl now. Then I'll tell you w… | Erzähler | open_run_duration | Accept the truckle work and supper, and trade ford news to Nadet and Tam | the Wooly Ewe on Lamb Street | 84/68 | 28.7 s |
| 79 | I sit with the bowl and say my piece plain: something big walked the east shallows at night — the herons fled the rookery all at once, the f… | Erzähler | open_run_duration | Tell the ford story whole and hear Tam out | the Wooly Ewe on Lamb Street | 84/68 | 21.4 s |
| 80 | "I carry a spear and learned to read a road on the way here — that's all the soldier there is. But Tam's counting and Meg's rot-smell fit wh… | Erzähler | open_run_duration | Answer Nadet honestly and offer to scout the east ford | the Wooly Ewe on Lamb Street | 84/68 | 37.0 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 6 (notiert vor Zug 7): F measure noted at registration; registration cost left me with 30 copper.
- zu Zug 8 (notiert vor Zug 9): Quest already active per engine; slip signed. Only 30 coppers on hand.
- zu Zug 10 (notiert vor Zug 11): Engine confirms the offer is buyable only as the conditional 30 now / 50 on payout deal, plus a 10-copper surcharge on the balance.
- zu Zug 16 (notiert vor Zug 17): Engine rejected the 30-copper accept as not enough coin; the narrator's three-silver impression conflicts with the HUD money. Confirming funds before returning.
- zu Zug 17 (notiert vor Zug 18): Engine confirmed no purchase and no credit; HUD shows Harl will hold the spear at 80 cp on return with coin. Money reported as three bits vs earlier confusion.
- zu Zug 20 (notiert vor Zug 21): Two search failures at 45%; sign points toward the lake shallows beyond my covered ground.
- zu Zug 24 (notiert vor Zug 25): System keeps rejecting because movement wasn't declared as a combat step; adding the range explicitly.
- zu Zug 25 (notiert vor Zug 26): System repeatedly says no declared movement brings it into range; trying movement as its own combat action this turn.
- zu Zug 28 (notiert vor Zug 29): Wallet shows 70 cp but also 7 Silver after a 4-silver payout — currency tally unclear; will check with #bag before buying Harl's held spear at 80 cp.
- zu Zug 29 (notiert vor Zug 30): HUD says wallet 70 cp plus 7 Silver — the currency tally still looks inconsistent, so I'll confirm the exact price and total with Harl before paying.
- zu Zug 31 (notiert vor Zug 32): System wanted an explicit buy/sell clarification with seller, goods and total before anything changes hands.
- zu Zug 32 (notiert vor Zug 33): Engine wanted the total with coin word phrased exactly; previous '80 cp — four silver' was not matched.
- zu Zug 33 (notiert vor Zug 34): Came up one silver short of the held spear at 80 cp; Harl keeps it held and also offers a crude spear at 48 cp, which my coin covers.
- zu Zug 34 (notiert vor Zug 35): System keeps requiring explicit buy/goods/seller/price phrasing before anything changes hands; previous 'then I'll take' phrasing was not matched.
- zu Zug 37 (notiert vor Zug 38): Quest panel confirms the adder cull completed; three more novice contracts and a ford-marker check are listed. Harl holds the common spear at 80 cp and mentions Marketday at Asterhall.
- zu Zug 38 (notiert vor Zug 39): Engine refused the turn-in as already completed — adder was paid that morning; four novice contracts remain open on the board.
- zu Zug 39 (notiert vor Zug 40): HUD still shows Harl's spear promise unresolved; my crude spear purchase hasn't been confirmed by an engine result — will verify with #bag when convenient.
- zu Zug 40 (notiert vor Zug 41): Engine confirms quest READY; a strange three-toed track heads east toward the reed beds — worth mentioning in the report.
- zu Zug 41 (notiert vor Zug 42): Ford quest completed for 30 cp; XP 190/200, wallet 5S 2cp. Still must verify the crude spear purchase with #bag.
- zu Zug 42 (notiert vor Zug 43): Wallet confirmed at 5S 2cp by engine; HUD still lists Harl's spear promise.
- zu Zug 43 (notiert vor Zug 44): Earlier purchase was refused for lack of a recorded offer; now accepting the confirmed 80 cp offer explicitly.
- zu Zug 44 (notiert vor Zug 45): Engine confirmed the gambeson at 48 cp, while Harl quoted 48 for the jerkin and 32 more for the gambeson — prices conflict; I follow the binding engine price.
- zu Zug 45 (notiert vor Zug 46): Spear purchase still not engine-confirmed despite narrated payment; coin is 4 cp after gambeson — no room for the jerkin now.
- zu Zug 46 (notiert vor Zug 47): Fish-hook dispute settled: twelve hooks counted, fishmonger left with a grudging apology. Wallet confirmed at 4 cp; gambeson bought but not yet equipped.
- zu Zug 47 (notiert vor Zug 48): Harl notes a second stranger, a Guild-plated one, asking about the east ford this week — worth remembering.
- zu Zug 48 (notiert vor Zug 49): System refused the retainer as unbooked; rephrasing as a direct copper handoff — wallet has 4 cp, still unconfirmed if it lands.
- zu Zug 50 (notiert vor Zug 51): Retainer payments keep failing to book; leaving the boy's terms as spoken agreement without coin transfers.
- zu Zug 51 (notiert vor Zug 52): Retainer payments keep failing to book; equipment shows no gambeson despite narrated purchase — need bag to verify wallet.
- zu Zug 52 (notiert vor Zug 53): Bag confirms the gambeson and 4 cp; it is not yet in the equipment slots, so equipping it is needed. Handing three of four coppers should book the boy's plain-talk terms if the engine accepts it.
- zu Zug 53 (notiert vor Zug 54): Narrator has twice shown payment not landing; bag still shows 4 cp so the three coppers are unconfirmed until a panel or narration confirms they left.
- zu Zug 54 (notiert vor Zug 55): Narrator confirms the boy decides his own payment; Harl Bent points to the Wooly Ewe as the meeting spot.
- zu Zug 59 (notiert vor Zug 60): The 4 cp payment for the truckle bed is confirmed PAID; wallet now 0 cp.
- zu Zug 60 (notiert vor Zug 61): Wallet is 0 cp; engine left the silver telling's price open — must get a named total before any payment.
- zu Zug 61 (notiert vor Zug 62): Engine rejected promising 3 cp with an empty purse; total for the silver telling is now named: one silver plus 3 cp, payment on delivery of coin.
- zu Zug 62 (notiert vor Zug 63): Wallet is 0 cp; the boy holds the silver telling until paid, plain talk held too.
- zu Zug 63 (notiert vor Zug 64): System demanded explicit buy/sell terms before anything changes hands; no confirmed price for two bowls yet.
- zu Zug 65 (notiert vor Zug 66): Engine wants the coin word spelled out, likely 'four coppers' verbatim; Nadet has now named that exact total aloud.
- zu Zug 66 (notiert vor Zug 67): Slate refused for want of any coin; need one copper of income before the four-copper supper can be booked.
- zu Zug 68 (notiert vor Zug 69): Water cask completed and accepted as done proper; engine earlier blocked the work acceptance for want of coin, but narration is letting the work proceed toward the wage.
- zu Zug 71 (notiert vor Zug 72): A Warenangebot (2) appeared at the work-payment moment; need to verify what it offers and what coin I hold.
- zu Zug 73 (notiert vor Zug 74): Bag shows 0 copper despite the completed work; a Warenangebot (2) appeared and I need its id/price before I can hand Nadet the copper.
- zu Zug 74 (notiert vor Zug 75): Bag confirms 0 copper — the work payment isn't booked; audit shows a rejected thread_change, so the promise isn't resolved yet.
- zu Zug 75 (notiert vor Zug 76): Nadet paid the chore copper directly and set supper terms: one bowl now, slate at eight coppers total; the Warenangebot (2) still shows unresolved in the audit while the purse holds it.
- zu Zug 77 (notiert vor Zug 78): Nadet's chore copper is now mine on the counter; slate stands at six after tonight plus truckle terms if accepted.
- zu Zug 78 (notiert vor Zug 79): The bowl was granted as a free 'honesty' bowl, not against coin; Tam clearly knows something about the ford beyond the rumor.
- zu Zug 79 (notiert vor Zug 80): Tam's sighting: two spaced water pushes, black hump rising — Nadet will want the look; Guild clerk lead now relevant.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t18r | 26 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Cull the Mudflat Adder** — active (Zug 7) → completed (Zug 28), READY
  - Aufgabe: Kill 1 mudflat adder at the reed flats where the Glassmere outflow meets the lake shallows. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 mudflat adder killed at the reed flats where the Glassmere outflow meets the lake shallows.
- **Is the Ford Marker Still Standing?** — active (Zug 39) → completed (Zug 41), READY
  - Aufgabe: After the spring floods, the reeve's office wants someone to walk to the old crossing-stone at the shallow ford on the verge road and see whether it still stands.
  - Endzustand: An adventurer has reached the old crossing-stone at the shallow ford and returned, so the reeve's office knows its state.

## Auffälligkeiten

- Zug 5, Nachricht 9 (planner_failed): the planner failed: pay seq 2: amount_cp 200 is not the coin his words "two silver" hand over (20 cp); set amount_cp to the coin he actually hands over and quote exactly that money (1 silver = 10 copper, 1 gold = 100 cop
- Zug 5, Nachricht 9 (planner_repaired): the planner's first answer needed a repair
- Zug 11, Nachricht 21 (planner_repaired): the planner's first answer needed a repair
- Zug 12, Nachricht 23 (planner_repaired): the planner's first answer needed a repair
- Zug 12, Nachricht 24 (extraction_repaired): the extractor's first answer needed a repair
- Zug 14, Nachricht 27 (planner_failed): the planner failed: pay seq 1: the money "thirty coppers" is no single amount in his message (money_not_found); quote his exact coin words, or null when he names none
- Zug 14, Nachricht 27 (planner_repaired): the planner's first answer needed a repair
- Zug 16, Nachricht 31 (planner_repaired): the planner's first answer needed a repair
- Zug 31, Nachricht 61 (planner_repaired): the planner's first answer needed a repair
- Zug 32, Nachricht 63 (planner_failed): the planner failed: commands[0] (offer.accept): party_words must copy the counterparty from the player message; offer.accept seq 1: agreed_cp 80 is not what his price words "four silver" give (40 cp); agreed_cp is his TO
- Zug 32, Nachricht 63 (planner_repaired): the planner's first answer needed a repair
- Zug 33, Nachricht 65 (planner_repaired): the planner's first answer needed a repair
- Zug 34, Nachricht 67 (planner_repaired): the planner's first answer needed a repair
- Zug 35, Nachricht 69 (planner_repaired): the planner's first answer needed a repair
- Zug 43, Nachricht 85 (planner_repaired): the planner's first answer needed a repair
- Zug 43, Nachricht 86 (extraction_repaired): the extractor's first answer needed a repair
- Zug 45, Nachricht 89 (planner_repaired): the planner's first answer needed a repair
- Zug 49, Nachricht 97 (planner_repaired): the planner's first answer needed a repair
- Zug 50, Nachricht 99 (planner_failed): the planner failed: pay seq 1: the money "the copper" continues in his words; quote the complete amount he hands over, or null when he names no complete amount
- Zug 50, Nachricht 99 (planner_repaired): the planner's first answer needed a repair
- Zug 53, Nachricht 105 (planner_repaired): the planner's first answer needed a repair
- Zug 57, Nachricht 113 (planner_repaired): the planner's first answer needed a repair
- Zug 63, Nachricht 125 (planner_repaired): the planner's first answer needed a repair
- Zug 65, Nachricht 129 (planner_repaired): the planner's first answer needed a repair
- Zug 65, Nachricht 130 (extraction_repaired): the extractor's first answer needed a repair
- Zug 66, Nachricht 131 (planner_repaired): the planner's first answer needed a repair
- Zug 76, Nachricht 151 (planner_repaired): the planner's first answer needed a repair
- Spieler: 18× keine gültige JSON-Entscheidung (Züge 5, 13, 20, 22, 24, 36, 44, 47, 48, 55, 56, 63, 67, 70, 71, 73, 76, 77)
- Einrichtung: reload restored test chat "Avereth Live 20261207-151944Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 8, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon_price 1, engine_owned_fact 2, schema 5, regard_evidence 9, standpoint_evidence 1, time_authority 2, plan_evidence 1, pc_inventory 2, gear_offer 1, anchor_first_contact 2, anchor_value 3, offer 4, thread_change 5, ambient 1, scene_context 1, world_rule 1, coin_evidence 2, knowledge_source 1, plan_place 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 18/80 Erstantworten ungültig (22.5 %); 18 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 90 | 20 | 1.9 s | 5.8 s | 14989 | 13184 | 115 | 37 | stop 90 | 0 |
| board | 2 | 1 | 8.0 s | 10.7 s | 3860 | 1536 | 1177 | 146 | stop 2 | 0 |
| narrator | 55 | 0 | 6.0 s | 9.8 s | 13266 | 256 | 478 | 94 | stop 55 | 0 |
| extract | 58 | 3 | 6.3 s | 13.9 s | 16566 | 13824 | 576 | 251 | stop 58 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 29:40 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 21.1 s) | 0:48 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 22:07 min — Median 15.1 s, p90 31.5 s, max 51.2 s |
| 80 Züge, Spieler-Entscheidung | 3:35 min — Median 2.1 s, 18 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 4:13 min / 0:16 min / 6:27 min / 7:09 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 19.3 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 12:51 min, 80 Züge ≈ 25:42 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 60 | – | 51.2 s | 15.1 s |
| Provider extract | 60 | 151 | 37.3 s | 6.3 s |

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
