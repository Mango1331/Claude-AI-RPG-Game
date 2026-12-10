# Avereth Live-Test 20261210-161552Z-nt_p2_warrior_hud

## Kurzfassung

- **Ergebnis:** abgebrochen: Fehler im Runner — player failure: no usable decision after 3 attempts (invalid_json, invalid_json, invalid_json)
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_warrior_hud („Naturtest Phase 2: free campaign (Warrior) (Mechanik-Naturtest, HUD)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Warrior: a straightforward fighter who likes clear jobs, fair pay and good gear.
- **Züge:** 42 · **Dauer:** 15:46 min · **LLM-Aufrufe der Engine/des Erzählers:** 110
- **Beobachtete Abdeckung:** 6 unterschiedliche gebuchte Reiseziele · 1 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 6
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | b2336ed7779e (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8161, Start 13.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/M3-W-32041/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/M3-W-32041/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-161552Z-nt_p2_warrior_hud“, Seed 32041 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Warrior as my base class. | Engine (Menü/Rückfrage) | creation_complete | Pick the Warrior class in creation | public roadside verge outside Ashbridge | 80/60 | 2.8 s |
| 2 | I choose Heavy Slash and Guard as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Complete character creation | public roadside verge outside Ashbridge | 85/60 | 2.7 s |
| 3 | I head into Ashbridge and make for the Adventurers' Guild to register. | Erzähler | open_run_duration | Enter town and find the Guild | Adventurers' Guild hall, Ashbridge | 85/60 | 20.6 s |
| 4 | "Yes, I can pay that." I hand the clerk twenty gold, sign the ledger, and ask her name and which novice contracts are on the board. | Erzähler | open_run_duration | Register at the Guild | Adventurers' Guild hall, Ashbridge | 85/60 | 9.7 s |
| 5 | "The Old Toll Stone delivery sounds like a fair day's work — I'll take that one." I take the notice slip to accept it. | Erzähler | open_run_duration | Accept the Toll Stone contract | Adventurers' Guild hall, Ashbridge | 85/60 | 9.5 s |
| 6 | "Thank you, Hessle. I'm off to the Old Toll Stone, then." I leave the Guild by the Shepherd's Gate and follow the drovers' path toward the s… | Erzähler | open_run_duration | Travel to the Old Toll Stone | the Old Toll Stone | 85/60 | 20.4 s |
| 7 | "I'm Novice, but I'll have a look before I promise anything." I approach the gully cautiously and try to see what's denned in the hollow. | Erzähler | open_run_duration | Scout the den before committing | the Old Toll Stone | 85/60 | 10.8 s |
| 8 | "I'll come back at it properly, once I've got the measure of the beast. Mark the spot and head home safe — I'll be along your track when I'v… | Erzähler | open_run_duration | Commit to returning to deal with the den; get her name and directions | the Old Toll Stone | 85/60 | 10.8 s |
| 9 | I turn back along the track to Ashbridge and head for the Adventurers' Guild to turn in the Toll Stone contract, then ask the wardens about … | Erzähler | open_run_duration | Turn in the contract and research the beast | Adventurers' Guild hall, Ashbridge | 85/60 | 15.6 s |
| 10 | I thank Cotter for the Rockmaw advice and head back up to the hall, where I ask Hessle where in Ashbridge I can buy torches, lantern oil and… | Erzähler | open_run_duration | Buy fire and gear for the Rockmaw den, then go to the High Fold | Adventurers' Guild hall, Ashbridge | 85/60 | 29.2 s |
| 11 | "The common ash will do me for now, Weir. I'll take the eighty-gold spear — that's all my purse holds until I've sold something." I offer th… | Engine (Menü/Rückfrage) | open_run_duration | Buy the common ash spear for 80 gold | Adventurers' Guild hall, Ashbridge | 85/60 | 4.9 s |
| 12 | "I'm buying, Weir — I'll buy the common ash spear from you for eighty gold." I hand over the eighty gold and take the spear. | Erzähler | open_run_duration | Buy the common ash spear | Adventurers' Guild hall, Ashbridge | 85/60 | 78.5 s |
| 13 | "Weir, that's my purse gone dry — do you buy wolf pelts, or know who does? I've two off the Toll Stone job I'd rather sell than carry west." | Erzähler | open_run_duration | Ask about selling pelts | Adventurers' Guild hall, Ashbridge | 85/60 | 9.9 s |
| 14 | "Coin today, then — I'll try Grute's on Chandler's Row." I shoulder my new spear and head for Chandler's Row to find the broker with the hor… | Erzähler | open_run_duration | Sell pelts at Grute's broker on Chandler's Row | Grute's broker shop on Chandler's Row | 85/60 | 10.9 s |
| 15 | "Ten for the pair is short, Grute — make it twelve and they're yours, coin today." If he holds at ten, I take the ten and pocket the coins. | Erzähler | open_run_duration | Haggle over the pelts | Grute's broker shop on Chandler's Row | 85/60 | 11.1 s |
| 16 | "Done at eleven, Grute — my lips are shut." I shake his open hand and take the eleven gold for the pelts. | Erzähler | open_run_duration | Accept the broker's offer of eleven gold for the two wolf pelts | Grute's broker shop on Chandler's Row | 85/60 | 16.4 s |
| 17 | "Ten it is, then — you keep your doubts quiet and I keep my coin. The pair's yours for ten, Grute." I take the ten gold and pocket it. | Erzähler | open_run_duration | Accept ten gold for the two pelts | Grute's broker shop on Chandler's Row | 85/60 | 17.1 s |
| 18 | I take the ten gold from Grute's palm and pocket it. | Erzähler | open_run_duration | Complete the pelt sale and confirm the coin in the trade panel | Grute's broker shop on Chandler's Row | 85/60 | 42.5 s |
| 19 | The pelts are yours, Grute. I take the ten gold from the counter's edge and pocket it. | Erzähler |  | Complete the pelt sale and take the coin | Grute's broker shop on Chandler's Row | 85/60 | 22.7 s |
| 20 | #assign STR 2 VIT 2 WIL 1 | System (Befehl) | open_run_duration | Spend the five free stat points on a warrior build | Grute's broker shop on Chandler's Row | 85/60 | 3.1 s |
| 21 | #bag | System (Befehl) | open_run_duration | Check whether the ten gold actually booked, since the HUD still shows 0 gold | Grute's broker shop on Chandler's Row | 85/60 | 3.6 s |
| 22 | Grute, this paper band of yours — give me proper coin for it, ten gold in the purse where I can spend it. | Erzähler | open_run_duration | Convert the odd ten-gold item into spendable gold | Grute's broker shop on Chandler's Row | 85/60 | 9.1 s |
| 23 | I open the paper band here on the counter and count the crowns back to Grute, one by one. | Erzähler | open_run_duration | Verify the ten gold is real, spendable coin | Grute's broker shop on Chandler's Row | 85/60 | 9.7 s |
| 24 | #bag | System (Befehl) | open_run_duration | Check whether the ten gold is now real currency in my bag | Grute's broker shop on Chandler's Row | 85/60 | 2.8 s |
| 25 | I gather the ten crowns back off the counter and drop them into my purse, keeping the coin loose. | Erzähler | open_run_duration | Take the counted ten gold as real currency | Grute's broker shop on Chandler's Row | 85/60 | 10.2 s |
| 26 | I pick up the empty paper band and pocket it. | Erzähler | open_run_duration | Convert the band item into spendable coin | Grute's broker shop on Chandler's Row | 85/60 | 6.0 s |
| 27 | The crowns are counted and mine; I'm done here. I shoulder my spear and head out of Grute's shop down Chandler's Row toward the Adventurers'… | Erzähler | open_run_duration | Leave the shop and return to the Guild for a suitable contract | Adventurers' Guild hall, Ashbridge | 85/60 | 12.5 s |
| 28 | I take the 'Cull the Mill-Road Wolf Pack' contract off the board and accept it with the clerk, or at the desk if she returns — I want it act… | Erzähler | open_run_duration | Accept the novice wolf cull contract at the Guild | Adventurers' Guild hall, Ashbridge | 85/60 | 9.5 s |
| 29 | With the contract stamped and live, I head out through the west gate onto the mill road, spear on my shoulder, eyes open for wolves or cart … | Erzähler | open_run_duration | Travel to the mill road to hunt wolves for the contract | the west mill road out the Ashgate | 85/63 | 68.3 s |
| 30 | I follow the fresh tracks west off the road into the birches, spear ready, staying quiet as I can toward the stream fold. | Erzähler | open_run_duration | Track the wolf pack into the birches | the stream fold in the birches west of the mill road | 85/64 | 14.3 s |
| 31 | I move slowly along the waterline toward the willows, spear leveled, keeping downwind and watching for any movement. | Erzähler | open_run_duration | Stalk the wolf pack in the willows for the cull contract | the stream fold in the birches west of the mill road | 85/64 | 12.7 s |
| 32 | I slip back into the grass upwind of the carcass and go still with my spear ready, waiting to see whether the wolves return to feed. | Erzähler | open_run_duration | Ambush wolves at the carcass for the cull contract | the stream fold in the birches west of the mill road | 85/64 | 12.9 s |
| 33 | I stand up out of the grass with the spear leveled and charge down the slope at the younger wolf at the carcass before they can close on me … | Engine (Menü/Rückfrage) | open_run_duration | Open the fight with a downhill charge at the pack | the stream fold in the birches west of the mill road | 85/64 | 10.5 s |
| 34 | I charge down the slope at the younger wolf and strike. | Engine (Menü/Rückfrage) | open_run_duration | Open the fight on Wolf F with step-closer plus attack | the stream fold in the birches west of the mill road | 85/64 | 8.5 s |
| 35 | I start the fight on the younger wolf. | Engine (Menü/Rückfrage) | open_run_duration | Open combat via the HUD control on Wolf F | the stream fold in the birches west of the mill road | 85/64 | 5.0 s |
| 36 | I start the fight on Wolf F with my spear. | Erzähler | open_run_duration | Open combat on Wolf F via the HUD combat-start control | the stream fold in the birches west of the mill road | 85/64 | 8.6 s |
| 37 | I close the distance toward Wolf F. | Erzähler | open_run_duration | Step closer to engage Wolf F before attacking | the stream fold in the birches west of the mill road | 85/64 | 8.5 s |
| 38 | I open the fight on Wolf F. | Erzähler | open_run_duration | Start combat on Wolf F via HUD controls | the stream fold in the birches west of the mill road | 85/64 | 69.9 s |
| 39 | I step closer toward Wolf F. | Erzähler | open_run_duration | Close distance so combat can start on Wolf F | the stream fold in the birches west of the mill road | 85/64 | 10.0 s |
| 40 | I step closer toward Wolf F. | Erzähler | open_run_duration | Close to ENGAGED so the attack can land | the stream fold in the birches west of the mill road | 85/64 | 8.9 s |
| 41 | I close the last step toward Wolf F. | Erzähler | open_run_duration | Move to ENGAGED so the attack can land | the stream fold in the birches west of the mill road | 85/64 | 10.2 s |
| 42 | I drive the spear into Wolf F's flank. | Erzähler | open_run_duration | Open combat on the unaware Wolf F via the HUD | the stream fold in the birches west of the mill road | 85/64 | 8.9 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 4 (notiert vor Zug 5): Warenangebot/quest board present; acceptance not yet confirmed by System.
- zu Zug 11 (notiert vor Zug 12): System wanted the buy/sell direction clarified; nothing booked yet.
- zu Zug 12 (notiert vor Zug 13): HUD location still shows Guild hall despite the smithy scene; I have 0 gold and 5 free stat points unspent.
- zu Zug 15 (notiert vor Zug 16): World takeover shows incomplete again two turns running; results so far have still played out.
- zu Zug 17 (notiert vor Zug 18): HUD still shows 0 gold after Grute's agreement — checking the trade panel to confirm the ten gold actually booked.
- zu Zug 18 (notiert vor Zug 19): Grute set the ten gold on the counter but closed his hand when I reached for it; HUD still shows 0 gold. The pelts must be handed over first.
- zu Zug 20 (notiert vor Zug 21): The engine confirmed the coin pickup but the status bar still shows 0 gold.
- zu Zug 21 (notiert vor Zug 22): The ten gold booked as an inventory item, not currency; status still shows 0 gold, so I'm asking Grute to convert it.
- zu Zug 24 (notiert vor Zug 25): The ten gold still sits in the bag as a band item with Coin 0; the empty paper band shows as ground loot with a Take option, which may be how it converts.
- zu Zug 25 (notiert vor Zug 26): The bag still lists the ten gold as an item with Coin 0; the empty band on the counter has a Take option, which may resolve the conversion.
- zu Zug 26 (notiert vor Zug 27): Coin still shows 0 on the status bar though the engine says the ten crowns are held; possibly a display lag or a currency/item split still unresolved.
- zu Zug 27 (notiert vor Zug 28): Coin still shows 0 on the status bar despite the ten crowns in my purse; board showed an Annehmen control for each contract.
- zu Zug 30 (notiert vor Zug 31): Status bar still shows 0 gold; coin display unresolved since turn 25.
- zu Zug 32 (notiert vor Zug 33): Status bar still shows 0 gold despite earlier engine confirmation of ten crowns.
- zu Zug 33 (notiert vor Zug 34): My charge command returned a System error ('Auswahlbindung fehlt oder ist doppelt') instead of resolving; the fight has not opened yet, so I'm using the HUD combat controls.
- zu Zug 34 (notiert vor Zug 35): My prose attempts returned 'Auswahlbindung fehlt oder ist doppelt' twice; the fight only seems startable through the HUD combat controls.
- zu Zug 35 (notiert vor Zug 36): Target names must use the active-scene ids; Wolf F is bound and combat can open with the HUD attack control.
- zu Zug 39 (notiert vor Zug 40): Each step closer only moves me LONG→MEDIUM; F stays oblivious, so I keep closing.
- zu Zug 41 (notiert vor Zug 42): My earlier 'action:skill:warrior.basic_attack' was not a listed control — combat must be started with open:combat-start.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t35 | 42 | 1 | 3 (2: unaware, 3: unaware, 4: unaware) | ja | 1 | gewonnen, 60 XP |

## Quests

- **Cull the Mill-Road Wolf Pack** — active (Zug 28)
  - Aufgabe: Kill 4 wolves of the pack that has been pulling down cart-horses on the mill road at the birch woods along the west mill road outside Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 wolves of the pack that has been pulling down cart-horses on the mill road killed at the birch woods along the west mill road outside Ashbridge.
- **Visit the Old Toll Stone** — active (Zug 5) → completed (Zug 9), READY
  - Aufgabe: No one has been out to the Old Toll Stone on the sheep tracks since the autumn gales, and the wardens want a reliable pair of eyes to confirm the boundary marker still stands where the charter says it does.
  - Endzustand: An adventurer has reached the Old Toll Stone and returned, so the wardens know the marker's standing has been seen with Guild eyes this season.

## Auffälligkeiten

- Zug 4, Nachricht 7 (planner_repaired): the planner's first answer needed a repair
- Zug 11, Nachricht 21 (planner_repaired): the planner's first answer needed a repair
- Zug 12, Nachricht 23 (planner_repaired): the planner's first answer needed a repair
- Zug 16, Nachricht 31 (planner_repaired): the planner's first answer needed a repair
- Zug 17, Nachricht 33 (planner_repaired): the planner's first answer needed a repair
- Zug 25, Nachricht 49 (planner_repaired): the planner's first answer needed a repair
- Spieler: 8× keine gültige JSON-Entscheidung (Züge 7, 9, 17, 19, 41, 43)
- Einrichtung: reload restored test chat "Avereth Live 20261210-161552Z-nt_p2_warrior_hud" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: schema 6, thread_change 2, thread_source 1, regard_holder 1, guild_payout 1, time_authority 1, anchor_first_contact 4, pc_inventory 3, engine_booked 1, ambient 1, anchor_value 1, regard_evidence 1, attack_commitment 4.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 6/51 Erstantworten ungültig (11.8 %); 7 Zusatzanfragen; 1 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 43 | 6 | 1.0 s | 3.2 s | 14873 | 13056 | 126 | 45 | stop 43 | 0 |
| board | 1 | 0 | 9.6 s | 9.6 s | 3341 | 0 | 1383 | 558 | stop 1 | 0 |
| narrator | 33 | 0 | 3.7 s | 10.3 s | 12814 | 256 | 420 | 60 | stop 33 | 0 |
| extract | 33 | 0 | 2.6 s | 6.1 s | 11508 | 8960 | 444 | 264 | stop 33 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 15:46 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 13.0 s) | 0:35 min |
| 42 Züge, Spiel (Senden bis HUD nach der Extraktion) | 11:10 min — Median 10.2 s, p90 29.2 s, max 78.5 s |
| 42 Züge, Spieler-Entscheidung | 2:02 min — Median 1.2 s, 8 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:58 min / 0:10 min / 4:03 min / 2:41 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 18.9 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 12:34 min, 80 Züge ≈ 25:09 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spieler | 1 | – | 31.3 s | 1.2 s |
| Spiel | 12 | – | 78.5 s | 10.2 s |
| Spiel | 38 | – | 69.9 s | 10.2 s |
| Spiel | 29 | – | 68.3 s | 10.2 s |
| Provider plan | 38 | 96 | 53.0 s | 1.0 s |
| Provider narrator | 12 | 31 | 65.7 s | 3.7 s |
| Provider extract | 29 | 77 | 43.3 s | 2.6 s |
| Provider extract | 18 | 52 | 31.7 s | 2.6 s |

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
