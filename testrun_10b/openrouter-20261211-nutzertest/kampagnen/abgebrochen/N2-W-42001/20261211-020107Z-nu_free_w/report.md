# Avereth Live-Test 20261211-020107Z-nu_free_w

## Kurzfassung

- **Ergebnis:** abgebrochen: unerwarteter UI-Zustand — turn 39: the control "minor" could not be used
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nu_free_w („Nutzertest freie Kampagne Warrior (Nutzerprofil)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Warrior: blunt and practical, likes clear jobs and a fair fight, friendly to people who are friendly to him.
- **Züge:** 39 · **Dauer:** 8:21 min · **LLM-Aufrufe der Engine/des Erzählers:** 98
- **Beobachtete Abdeckung:** 4 unterschiedliche gebuchte Reiseziele · 2 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 4
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 65d264600eac (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8171, Start 13.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/N2-W-42001/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/N2-W-42001/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261211-020107Z-nu_free_w“, Seed 42001 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | i choose warrior | Engine (Menü/Rückfrage) | creation_complete | pick warrior class | public roadside verge outside Ashbridge | 80/60 | 3.2 s |
| 2 | i take heavy slash and guard | Engine (Menü/Rückfrage) | creation_complete | pick two starter skills | public roadside verge outside Ashbridge | 85/60 | 3.2 s |
| 3 | *i head into Ashbridge and look for the adventurers guild* | Erzähler | open_run_duration | go to the guild | Adventurers' Guild hall, Ashbridge | 85/60 | 17.3 s |
| 4 | *i walk up to the counter and say* hello im alaric and im here to register | Erzähler | open_run_duration | register at the guild | Adventurers' Guild hall, Ashbridge | 85/60 | 7.6 s |
| 5 | *i pay the 20 gold and finish the registration* | Erzähler | open_run_duration | register at the guild | Adventurers' Guild hall, Ashbridge | 85/60 | 10.2 s |
| 6 | *i take the plate and nod at Mera* thanks. ill go look at the board then *i say and go read the notices* | Erzähler | open_run_duration | look at the questboard | Adventurers' Guild hall, Ashbridge | 85/60 | 13.0 s |
| 7 | *i nod at the falconer and take the adder slip* that one suits me fine. adder first, then maybe the boars *i say and go accept it at the cou… | Erzähler | open_run_duration | take the adder job | Adventurers' Guild hall, Ashbridge | 85/60 | 8.2 s |
| 8 | ah so the 20 was never paid. my mistake *i say and pay the fee* | Erzähler | open_run_duration | pay the registration fee | Adventurers' Guild hall, Ashbridge | 85/60 | 7.6 s |
| 9 | *i sign the ledger and pay the 20 gold* | Erzähler | open_run_duration | pay registration fee | Adventurers' Guild hall, Ashbridge | 85/60 | 11.9 s |
| 10 | *i take the plate and slide it into my pouch* theres the stamp on it now, mera *i say and accept the adder contract properly this time* | Erzähler | open_run_duration | accept the adder quest | Adventurers' Guild hall, Ashbridge | 85/60 | 10.3 s |
| 11 | off to the ford *i say to mera and head for the east gate* | Erzähler | open_run_duration | head out to weir ford | Weir Ford on the millstream, a stone's throw south of the Ashbridge east gate | 85/60 | 8.4 s |
| 12 | *i follow the S-track in the mud towards the willow roots, sword loose in my hand* | Erzähler | open_run_duration | hunt the adder | Weir Ford on the millstream, a stone's throw south of the Ashbridge east gate | 85/60 | 8.4 s |
| 13 | *i tighten my grip and swing at the head* come on then | Erzähler | open_run_duration | start the fight and hit the adder | Weir Ford on the millstream, a stone's throw south of the Ashbridge east gate | 85/60 | 7.1 s |
| 14 | *i step down over the slick roots towards it and swing at the head* come on then | Erzähler | open_run_duration | close in and hit the adder | Weir Ford on the millstream, a stone's throw south of the Ashbridge east gate | 85/60 | 8.7 s |
| 15 | one adder down *i say and head back to the guild hall to turn it in* | Erzähler | open_run_duration | return and turn in the adder quest | Adventurers' Guild hall, Ashbridge | 85/60 | 9.5 s |
| 16 | #assign str 3 vit 2 | System (Befehl) | open_run_duration | spend stat points | Adventurers' Guild hall, Ashbridge | 85/60 | 3.3 s |
| 17 | the boars sound like my next one *i say and take the slip* | Erzähler | open_run_duration | take the boars quest | Adventurers' Guild hall, Ashbridge | 85/60 | 8.3 s |
| 18 | *i look over at Torvald* sure a second knife sounds good. you get an even split | Erzähler | open_run_duration | accept Torvald as partner | Adventurers' Guild hall, Ashbridge | 85/60 | 10.0 s |
| 19 | so torvald, you coming or not? dusk is when they hit the rows *i say and head for the door* | Erzähler | open_run_duration | head out with torvald to the melon patches | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 85/60 | 11.2 s |
| 20 | *i walk over to the farmer and say* afternoon. im here about the boars, guild job | Erzähler | open_run_duration | talk to the farmer about the boars | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 85/60 | 9.0 s |
| 21 | good to know *i say and have a look at the northeast gap past the scarecrow* | Erzähler | open_run_duration | scope out the gap and wait for dusk | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 85/60 | 8.3 s |
| 22 | *i back away slow, eyes on the lead boar, and go wait by the shed for dusk* | Erzähler | open_run_duration | back off and wait for dusk or torvald | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 85/60 | 9.0 s |
| 23 | *i take my place by the northeast gap in the last light, sword loose, watching for torvald* | Erzähler | open_run_duration | set up at the gap for the dusk hunt | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 85/60 | 8.5 s |
| 24 | *i step in and swing hard at the big one* | Erzähler | open_run_duration | step in and heavy slash the lead boar | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 64/60 | 8.7 s |
| 25 | *i finish off the big one before it can charge again* | Erzähler | open_run_duration | kill the wounded lead boar | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 48/60 | 9.1 s |
| 26 | *i set my feet and brace, blade up* come on then | Erzähler | open_run_duration | guard against the two boars | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 45/60 | 8.1 s |
| 27 | *i catch C on my flat and swing at B as it comes in* | Engine (Menü/Rückfrage) | open_run_duration | basic attack B while braced | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 45/60 | 4.4 s |
| 28 | *i turn with the flat toward C and put a heavy slash into B* | Erzähler | open_run_duration | heavy slash boar B, sidestep C | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 27/60 | 8.7 s |
| 29 | *i keep an eye on C and finish B off* youre next *i growl at C* | Engine (Menü/Rückfrage) | open_run_duration | heavy slash B and guard | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 27/60 | 5.9 s |
| 30 | *i put a heavy slash into B* | Erzähler | open_run_duration | finish off B | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 20/60 | 7.3 s |
| 31 | *i raise my sword against the last one* lets end this | Erzähler | open_run_duration | heavy slash the last boar | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 12/60 | 9.8 s |
| 32 | *i tighten my grip and put one more heavy slash into it* | Erzähler | open_run_duration | heavy slash the last boar | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 12/60 | 10.4 s |
| 33 | #assign STR 6 VIT 2 WIL 2 | System (Befehl) | open_run_duration | spend level up points | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 12/60 | 3.3 s |
| 34 | *i wipe the blood off my blade and grin at Hobb* thats three dead boars in your hedge gap. that makes four for the job right? | Erzähler | open_run_duration | report the kills and finish the quest | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 12/60 | 9.3 s |
| 35 | *i slump onto the step, cut the melon and eat half of it* three down, one left... give me a minute old man | Erzähler | open_run_duration | rest a bit, then hunt the fourth boar | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 12/60 | 8.5 s |
| 36 | #rest 120 | System (Befehl) | open_run_duration | rest up before the fourth boar, badly hurt | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 36/68 | 3.3 s |
| 37 | *i ease my leg out and lean back on the step* leg still bad... rest a while longer old man, then ill go find that fourth one by the river | Engine (Menü/Rückfrage) | open_run_duration | rest more before hunting the fourth boar | the Westfield truck gardens and their hedge lines, upriver of Ashbridge | 36/68 | 3.6 s |
| 38 | *i get up and stretch, wincing* alright old man, keep the lantern lit for me. ill go find that fourth one by the river | Erzähler | open_run_duration | head to the river for the fourth boar | the willow scrub by the river | 36/68 | 10.0 s |
| 39 | *i rush in from the soft ground and swing hard at its flank* | – | open_run_duration | close and heavy slash the boar |  |  | 5.4 s **the control "minor" could not be used** |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zum Start (notiert vor Zug 1): my earlier pick didnt register, the class step is still showing
- zu Zug 7 (notiert vor Zug 8): the earlier registration payment apparently never went through; engine wants it via the pay control
- zu Zug 9 (notiert vor Zug 10): narrator tried to stamp the adder slip active inside the narration but engine blocked it as overreach, so i accept via the control myself
- zu Zug 15 (notiert vor Zug 16): still 5 free points shown before this, hopefully spent now
- zu Zug 16 (notiert vor Zug 17): strange shadow sign on the mill lane noted in the journal
- zu Zug 23 (notiert vor Zug 24): the lead boar is marked SHORT, the two followers MEDIUM
- zu Zug 24 (notiert vor Zug 25): the two other boars are untouched and hitting harder than the lead one, i may want guard soon
- zu Zug 26 (notiert vor Zug 27): boars hit hard but light so far; STA fine at 76
- zu Zug 28 (notiert vor Zug 29): HP down to 27, B nearly dead at 26 — heavy slash should finish it, then guard against C
- zu Zug 32 (notiert vor Zug 33): quest still shows 3/4 but three boars are dead, need one more kill
- zu Zug 33 (notiert vor Zug 34): quest counter still shows 3/4 though all three boars from the last two encounters are dead, fourth kill may need to come from somewhere else
- zu Zug 35 (notiert vor Zug 36): quest still counts 3/4, fourth boar is out by the river

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t14 | 14 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t23 | 24 | 3 | – | nein | 3 | gewonnen, 430 XP |

## Quests

- **Adder at Weir Ford** — active (Zug 10) → completed (Zug 15), READY
  - Aufgabe: Kill 1 a big adder sunning under the willow roots at Weir Ford on the millstream, a stone's throw south of the Ashbridge east gate. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 a big adder sunning under the willow roots killed at Weir Ford on the millstream, a stone's throw south of the Ashbridge east gate.
- **Boars in the Melon Patches** — active (Zug 17)
  - Aufgabe: Kill 4 sounder of tusker boars breaking into the ripe melon rows at night at the Westfield truck gardens and their hedge lines, upriver of Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 sounder of tusker boars breaking into the ripe melon rows at night killed at the Westfield truck gardens and their hedge lines, upriver of Ashbridge.

## Auffälligkeiten

- Zug 39 (Runner/UI): the control "minor" could not be used
- Zug 3, Nachricht 5 (board_failed): the board generator failed
- Zug 9, Nachricht 17 (planner_repaired): the planner's first answer needed a repair
- Zug 22, Nachricht 43 (planner_repaired): the planner's first answer needed a repair
- Spieler: 13× keine gültige JSON-Entscheidung (Züge 3, 4, 11, 14, 18, 19, 20, 21, 23, 34, 35, 36, 39)
- Einrichtung: reload restored test chat "Avereth Live 20261211-020107Z-nu_free_w" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 2, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon 1, world_rule 1, pc_inventory 2, ambient 2, engine_owned_detail 1, regard_evidence 2, guild_payout 1, engine_owned_fact 1, schema 2, thread_change 1, quest_count 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 13/42 Erstantworten ungültig (31.0 %); 14 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 35 | 2 | 0.9 s | 1.5 s | 14832 | 12800 | 101 | 24 | stop 35 | 0 |
| board | 3 | 1 | 5.1 s | 5.2 s | 3341 | 3328 | 1882 | 488 | stop 3 | 0 |
| narrator | 30 | 0 | 2.3 s | 3.3 s | 13140 | 7808 | 416 | 54 | stop 30 | 0 |
| extract | 30 | 0 | 1.6 s | 3.0 s | 11499 | 8960 | 271 | 178 | stop 30 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 8:21 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 13.5 s) | 0:34 min |
| 39 Züge, Spiel (Senden bis HUD nach der Extraktion) | 5:18 min — Median 8.5 s, p90 11.2 s, max 17.3 s |
| 39 Züge, Spieler-Entscheidung | 0:54 min — Median 1.0 s, 14 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 0:35 min / 0:14 min / 1:24 min / 0:56 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 9.5 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 6:22 min, 80 Züge ≈ 12:43 min (ohne Einrichtung) |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (387 Dateien, Größe und Zeit): unverändert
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
