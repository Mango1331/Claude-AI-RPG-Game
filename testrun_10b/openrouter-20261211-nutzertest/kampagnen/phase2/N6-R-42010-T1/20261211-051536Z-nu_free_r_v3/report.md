# Avereth Live-Test 20261211-051536Z-nu_free_r_v3

## Kurzfassung

- **Ergebnis:** abgebrochen: Fehler im Runner — player failure: provider rejected the request (HTTP 402: budget guard refused the call (turn boundary: 0.0309 USD left for run N6-R-42010-T1 (experiment or share), below the turn reserve 0.03: no new turn)). No retry sent.
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** rogue (rogue.razor_cut, rogue.piercing_thrust) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nu_free_r_v3 („Nutzertest freie Kampagne Rogue (Nutzerprofil)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Rogue: quiet and quick, careful with his coin, likes to slip past trouble when he can.
- **Züge:** 80 · **Dauer:** 18:37 min · **LLM-Aufrufe der Engine/des Erzählers:** 220
- **Beobachtete Abdeckung:** 9 unterschiedliche gebuchte Reiseziele · 4 Kämpfe · 5 Verkäufe (130 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 6
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | adb2d3ca8c58 (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8171, Start 14.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/N6-R-42010-T1/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/N6-R-42010-T1/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261211-051536Z-nu_free_r_v3“, Seed 42010 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | rogue | Engine (Menü/Rückfrage) | creation_complete | choose the rogue class | public roadside verge outside Glassmere | 80/60 | 3.3 s |
| 2 | razor cut and piercing thrust | Engine (Menü/Rückfrage) | creation_complete | pick two starter skills | public roadside verge outside Glassmere | 80/60 | 3.2 s |
| 3 | *i head for the guild hall to register* | Erzähler | open_run_duration | go to the guild | Adventurers' Guild hall, Glassmere | 80/60 | 13.5 s |
| 4 | registration *i say. alaric, thats A-l-a-r-i-c* | Erzähler |  | register at the guild | Adventurers' Guild hall, Glassmere | 80/60 | 6.8 s |
| 5 |  | System (Befehl) | open_run_duration | pay the 20 gold registration fee | Adventurers' Guild hall, Glassmere | 80/60 | 2.8 s |
| 6 | *i glance at the side door* right, the stone then *i say and head through* | Erzähler | open_run_duration | get measured by the stone | Adventurers' Guild hall, Glassmere | 80/60 | 11.2 s |
| 7 | thanks *i say and head for the questboard* | Erzähler |  | look at the questboard | Adventurers' Guild hall, Glassmere | 80/60 | 8.4 s |
| 8 |  | Erzähler | open_run_duration | take the serpent job | Adventurers' Guild hall, Glassmere | 80/60 | 7.7 s |
| 9 | no thats all *i say and head out, south along the river road to Coldford* | Erzähler | open_run_duration | head to Coldford Mill | Coldford Mill | 80/60 | 8.4 s |
| 10 | *i walk over to the miller* morning, im here about the serpent in the millrace. guild sent me | Erzähler | open_run_duration | talk to the miller | Coldford Mill | 80/60 | 8.9 s |
| 11 | its for the kill, slip is the proof. she never out when youre watching, huh... maybe i can fix that *i look over the pond and the race, thin… | Erzähler | open_run_duration | answer hobb and study the pond | Coldford Mill | 80/60 | 8.1 s |
| 12 | *i take the pitchfork* one way to find out, hobb. mind if i borrow bait? got any scraps or a goose call? im thinking i lure her out | Erzähler | open_run_duration | plan an ambush with bait | Coldford Mill | 80/60 | 8.7 s |
| 13 | *i take the duck bait* get behind the house with meg then, keep out of sight. ill wait by the bucket | Erzähler | open_run_duration | take bait and set the ambush | Coldford Mill | 80/60 | 8.7 s |
| 14 | easy now... *i hold still a breath longer, then strike the fork down at its head* | Erzähler | open_run_duration | attack the serpent | Coldford Mill | 75/60 | 9.6 s |
| 15 | got lucky i guess *i say, wiping the fork on the reeds* your cloth sounds good, lets look at this arm | Erzähler | open_run_duration | get the wound cleaned at the millers house | Coldford Mill | 75/60 | 9.2 s |
| 16 | *i take the shed skin* ill take this. worth something, maybe the guild pays a bounty on it | Erzähler | open_run_duration | take the shed skin | Coldford Mill | 75/60 | 9.1 s |
| 17 | good meeting you hobb. ill let the guild know its handled *i gather my things and get ready to head back to town* | Erzähler | open_run_duration | head back to town and turn in the quest | Adventurers' Guild hall, Glassmere | 75/60 | 10.6 s |
| 18 | *i shake my head* no one else. and a second shed skin came out of the same water, bigger one still lives under the race | Erzähler | open_run_duration | turn in and report the bigger serpent | Adventurers' Guild hall, Glassmere | 75/60 | 10.2 s |
| 19 | *i tap the pouch* write it with my name on it. ill want that job if they post it | Erzähler | open_run_duration | log the report under my name | Adventurers' Guild hall, Glassmere | 75/60 | 10.5 s |
| 20 | nah im done here for now *i say and head out to sell the shed and hide* | Erzähler | open_run_duration | go sell loot | Rendering and Materials shop | 75/60 | 12.8 s |
| 21 | ill take the material house for the shed then. fangs and hide you can have *i say* | Erzähler | open_run_duration | sell fangs and hide, try the material house for the shed | Rendering and Materials shop | 75/60 | 10.8 s |
| 22 | thanks *i take the coins and the shed and head for scriers lane* | Erzähler | open_run_duration | find the material house on scriers lane | material house on Scrier's Lane | 75/60 | 8.9 s |
| 23 | fresh bull shed off a marsh serpent, killed this morning *i unwrap it on the counter* | Erzähler | open_run_duration | sell the shed to the intake clerk | material house on Scrier's Lane | 75/60 | 8.8 s |
| 24 | alaric. independent. killed it this morning at hobbs millrace *i say* | Erzähler | open_run_duration | give name and source for the ledger | material house on Scrier's Lane | 75/60 | 10.9 s |
| 25 | done. forty-five for the shed as it lies *i say and shake on it* | Erzähler | open_run_duration | sell the shed for 45 gold | material house on Scrier's Lane | 75/60 | 10.3 s |
| 26 | #assign AGI 3 PER 2 | System (Befehl) | open_run_duration | spend the free stat points | material house on Scrier's Lane | 75/60 | 3.3 s |
| 27 | *i gather the coins and head back to the guild, straight to the board* | Erzähler | open_run_duration | claim the millrace contract | Adventurers' Guild hall, Glassmere | 75/60 | 13.4 s |
| 28 | *i take the feral dogs slip* | Erzähler | open_run_duration | take the dogs job | Adventurers' Guild hall, Glassmere | 75/60 | 12.7 s |
| 29 | thanks *i say and head out the door towards the east gate* | Erzähler |  | go to the verge east of the gate | the roadside verge and drovers' lane outside the east gate | 75/60 | 9.8 s |
| 30 | *i follow the bent grass towards the wall, quiet, looking for the dogs* | Erzähler |  | track the dogs | the roadside verge and drovers' lane outside the east gate | 75/60 | 12.4 s |
| 31 |  | Erzähler | open_run_duration | close in on the dogs | the roadside verge and drovers' lane outside the east gate | 66/60 | 8.3 s |
| 32 |  | Erzähler | open_run_duration | razor cut dog C | the roadside verge and drovers' lane outside the east gate | 60/60 | 8.1 s |
| 33 |  | Erzähler | open_run_duration | razor cut the last dog | the roadside verge and drovers' lane outside the east gate | 60/60 | 7.5 s |
| 34 | #assign DEX 3 VIT 2 | System (Befehl) | open_run_duration | spend stat points | the roadside verge and drovers' lane outside the east gate | 60/60 | 3.3 s |
| 35 | #assign AGI 3 VIT 2 | System (Befehl) | open_run_duration | spend stat points correctly | the roadside verge and drovers' lane outside the east gate | 60/60 | 3.3 s |
| 36 | *i search the dogs for anything else worth taking before heading back* | Erzähler | open_run_duration | look for more loot | the roadside verge and drovers' lane outside the east gate | 60/60 | 9.8 s |
| 37 | *i take the crock and the rope, curious who left them there, then head back toward the gate before that cart gets too close* | Erzähler | open_run_duration | take loot and head back | the roadside verge and drovers' lane outside the east gate | 60/60 | 11.7 s |
| 38 | three of them *i say and nod to the carters before heading through the east gate toward the guild* | Erzähler | open_run_duration | head to the guild to turn in the contract | Adventurers' Guild hall, Glassmere | 60/60 | 10.9 s |
| 39 | aye the verge dogs all three of them *i say and put the slip on the desk* | Erzähler | open_run_duration | turn in the dog contract | Adventurers' Guild hall, Glassmere | 60/60 | 9.8 s |
| 40 | #assign AGI 3 VIT 2 | System (Befehl) | open_run_duration | spend stat points | Adventurers' Guild hall, Glassmere | 60/60 | 3.3 s |
| 41 | *i gather the coin and nod to her* ill take them to the material house then, thanks | Erzähler | open_run_duration | sell pelts before dusk | Adventurers' Guild hall, Glassmere | 60/60 | 10.9 s |
| 42 | alaric, independent *i say and nod at the fangs* aye, thirty-nine for the lot suits me | Erzähler | open_run_duration | sell the loot for 39 gold | Adventurers' Guild hall, Glassmere | 60/60 | 11.6 s |
| 43 | aye thirty-nine the lot *i say* deal | Erzähler | open_run_duration | confirm the sale price | Adventurers' Guild hall, Glassmere | 60/60 | 12.5 s |
| 44 | aye, novice rank *i say and shake his hand* ill be back when i got more | Erzähler | open_run_duration | wrap up the sale and head off | Adventurers' Guild hall, Glassmere | 60/60 | 12.8 s |
| 45 |  | System (Befehl) |  | rest two hours to heal | Adventurers' Guild hall, Glassmere | 83/60 | 3.5 s |
| 46 |  | Erzähler | open_run_duration | pick up the crate of shards | Adventurers' Guild hall, Glassmere | 83/60 | 11.1 s |
| 47 | *i set the crate down* just carried it in for you, the pelts are mine to sell | Erzähler | open_run_duration | explain | Adventurers' Guild hall, Glassmere | 83/60 | 11.6 s |
| 48 | not my crate, not my seal *i say and step back from it* im here for the pelts | Erzähler |  | back out of the dispute, sell pelts | Adventurers' Guild hall, Glassmere | 83/60 | 13.5 s |
| 49 | *i take the sack and pocket it without counting* ill take your word for it. good evening | Erzähler | open_run_duration | collect payment and leave | Adventurers' Guild hall, Glassmere | 83/60 | 12.3 s |
| 50 | morning suits me fine *i say with a nod, then head out to find an inn* | Erzähler | open_run_duration | find an inn for the night | the inn of the lens and ladle | 83/60 | 8.7 s |
| 51 | just the room *i say and pay the two gold* | Erzähler | open_run_duration | take a room for the night | the inn of the lens and ladle | 83/60 | 9.2 s |
| 52 | *i sleep until morning* | Erzähler | open_run_duration | rest for the night | the inn of the lens and ladle | 115/60 | 8.7 s |
| 53 | just the eggs and bread *i say and pay the four gold* | Erzähler | open_run_duration | breakfast, then head to the material house | the inn of the lens and ladle | 115/60 | 11.0 s |
| 54 | *i finish the last of the bread and get up* thanks. ill take a look at the market another day | Erzähler |  | head to the material house with the pelts | the inn of the lens and ladle | 115/60 | 8.2 s |
| 55 | *i step out of the inn and check my way to the material house* | Erzähler | open_run_duration | find the material house | material house on Scrier's Lane | 115/60 | 9.7 s |
| 56 | *i wait in the queue with the pelts and fangs* here for rendering | Erzähler | open_run_duration | turn in pelts and fangs at the intake desk | material house on Scrier's Lane | 115/60 | 9.5 s |
| 57 | ay im independent *i nod* go on then, tell me the number | Erzähler | open_run_duration | hear the price for the pelts and fangs | material house on Scrier's Lane | 115/60 | 10.2 s |
| 58 | thats fine, count it *i say and take the 29 gold* | Erzähler | open_run_duration | collect the payment for pelts and fangs | material house on Scrier's Lane | 115/60 | 9.3 s |
| 59 | nah thats all *i say and pocket the coin. i head out toward the guild board* | Erzähler | open_run_duration | leave and check the board for work | Adventurers' Guild hall, Glassmere | 115/60 | 13.5 s |
| 60 | *i read through the five notices on the board, checking the rewards and the difficulty* | Erzähler | open_run_duration | read the board before picking | Adventurers' Guild hall, Glassmere | 115/60 | 7.6 s |
| 61 | the serpent job again, i know that ground *i say and take the coldford contract from the board* | Erzähler | open_run_duration | accept the coldford serpent cull | Adventurers' Guild hall, Glassmere | 115/60 | 10.7 s |
| 62 | *i take the slip and nod* thanks, ill be off then | Erzähler | open_run_duration | take the slip and head to coldford mill | Adventurers' Guild hall, Glassmere | 115/60 | 10.9 s |
| 63 | *i crouch by the sluice wheel and study the mud smears, hand near my knife as i look around the bank* | Erzähler | open_run_duration | examine the freshly worked sluice gate | Adventurers' Guild hall, Glassmere | 115/60 | 8.1 s |
| 64 | *i wade into the reedbed where the reeds stand broken and look for the serpents trail* | Erzähler | open_run_duration | hunt the serpents | Adventurers' Guild hall, Glassmere | 115/60 | 9.3 s |
| 65 | *i back out of the water and find cover by the bank to wait and watch the pond for ripples* | Erzähler |  | stake out the pond for serpents | Adventurers' Guild hall, Glassmere | 115/60 | 10.3 s |
| 66 | *i wait until the head turns past the reeds, then strike at it from behind* | Erzähler |  | ambush the serpent from cover | Adventurers' Guild hall, Glassmere | 115/60 | 10.4 s |
| 67 | *i pull the fang out of the dead one and follow the churned waterline toward the drawn sluice, looking for where the mate went* | Erzähler | open_run_duration | hunt the second serpent | Adventurers' Guild hall, Glassmere | 115/60 | 13.1 s |
| 68 | *i drag the bait bucket up the bank, away from the water, and crouch back in the reeds to watch the pool under the wheel* | Erzähler | open_run_duration | lure the big serpent out of the race | Adventurers' Guild hall, Glassmere | 115/60 | 10.0 s |
| 69 | *i decide this one needs better gear than a starter dagger, and head back to town to sell the loot and restock* | Erzähler | open_run_duration | return to town, sell loot | Glassmere | 115/60 | 10.1 s |
| 70 | *i nod to the clerk and head for the material house on Scriers Lane to weigh and sell the skin and fang* | Erzähler | open_run_duration | sell loot at material house | material house on Scrier's Lane | 115/60 | 13.2 s |
| 71 | *i follow the boys pointing and head for the Wool Exchange past the fish row, looking for the intake hours* | Erzähler | open_run_duration | find Master Bellhouselonger at the Wool Exchange | the Wool Exchange | 115/60 | 13.0 s |
| 72 | *i stand in line with the others and wait for the intake to weigh my skin and fang* | Erzähler | open_run_duration | join the intake queue to sell loot | the Wool Exchange | 115/60 | 14.2 s |
| 73 | twelve for the pair then *i say and hold out my hand for the coin* | Erzähler | open_run_duration | accept the twelve gold for skin and fang | the Wool Exchange | 115/60 | 11.5 s |
| 74 | thanks *i say and head back out into the court, one serpent left on the contract* | Erzähler | open_run_duration | head back to Coldford for the second serpent | Glassmere | 115/60 | 9.8 s |
| 75 | *i head out the east gate road toward Coldford and the sluice, watching the water for the big ones rub-marks* | Erzähler |  | hunt the second serpent | the millpond and millrace at Coldford Mill | 115/60 | 11.3 s |
| 76 |  | Erzähler | open_run_duration | open the fight with razor cut on the big serpent | the millpond and millrace at Coldford Mill | 110/60 | 11.0 s |
| 77 |  | Erzähler | open_run_duration | hit the serpent with piercing thrust | the millpond and millrace at Coldford Mill | 110/60 | 11.8 s |
| 78 | *i wrap my bitten arm with a strip of cloth and head back to the guild hall to turn in the contract* | Erzähler | open_run_duration | turn in the serpent contract | Adventurers' Guild hall, Glassmere | 110/60 | 9.9 s |
| 79 | thanks *i say and pocket the coin. i head for the wool exchange to ask about the serpent intake* | Erzähler | open_run_duration | sell the serpent loot | the Wool Exchange | 110/60 | 13.9 s |
| 80 | *i unwrap the pouch and lay the skin and the fang on the counter* fresh off the big one this afternoon. worth a look before the bell | Erzähler | open_run_duration | sell the serpent hide and fang to Bellhouselonger | the Wool Exchange | 110/60 | 14.9 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 11 (notiert vor Zug 12): search failed earlier; HUD quest controls oddly still list the guild board quests
- zu Zug 17 (notiert vor Zug 18): guild board on the HUD still shows the completed serpent quest as acceptable
- zu Zug 19 (notiert vor Zug 20): board still shows the serpent quest as acceptable
- zu Zug 21 (notiert vor Zug 22): board still shows the old serpent quest acceptable; HUD has 5 free stat points i should spend
- zu Zug 24 (notiert vor Zug 25): note to self: 5 free stat points to spend, and the guild will post the millrace contract soon
- zu Zug 25 (notiert vor Zug 26): character tab confirms #assign is the correct command after all
- zu Zug 30 (notiert vor Zug 31): last attempt failed because ranged distance blocks melee skills; closing first
- zu Zug 34 (notiert vor Zug 35): the stat list has no DEX, its AGI here
- zu Zug 39 (notiert vor Zug 40): status bar shows 5 free points in german but stats english earlier, trying AGI
- zu Zug 43 (notiert vor Zug 44): world takeover incomplete again, one report line unread
- zu Zug 51 (notiert vor Zug 52): HUD shows four quest accept buttons while i am at the inn, presumably stale from the day board
- zu Zug 52 (notiert vor Zug 53): stale quest accept buttons still show while im at the inn, ignore them
- zu Zug 53 (notiert vor Zug 54): stale quest accept buttons still listed under the guild board even though im at the inn
- zu Zug 54 (notiert vor Zug 55): stale quest accept buttons still listed under the guild board
- zu Zug 55 (notiert vor Zug 56): stale guild board accept buttons still listed, ignore them
- zu Zug 56 (notiert vor Zug 57): the stale guild board accept buttons are still showing even though im at the material house
- zu Zug 57 (notiert vor Zug 58): engine result was incomplete again, but the narrator went on with the sale
- zu Zug 58 (notiert vor Zug 59): stale quest accept buttons still listed under the guild board while im at the material house
- zu Zug 59 (notiert vor Zug 60): my notes flagged these quest buttons as stale, but the narrator describes five fresh notices, so i read first
- zu Zug 64 (notiert vor Zug 65): two failed searches in a row, whatever is here is staying under
- zu Zug 66 (notiert vor Zug 67): HUD location says guild hall though the scene is at the millpond
- zu Zug 70 (notiert vor Zug 71): material house moved to the Wool Exchange, intake hours only
- zu Zug 73 (notiert vor Zug 74): contract shows 1/2 kills but journal earlier said 2 kills total — counting may be off
- zu Zug 74 (notiert vor Zug 75): contract still shows 1/2 kills though journal said 2 kills total — counting may be off
- zu Zug 77 (notiert vor Zug 78): contract kill count finally matches the journal, 2/2
- zu Zug 79 (notiert vor Zug 80): XP shown 350/400 but combat only gave +75 to 235 — seems the turn-in and maybe another kill already topped it up, or the bar is out of step with the fight log

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t13 | 14 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t29 | 31 | 3 | – | ja | 3 | gewonnen, 300 XP |
| enc.t61 | 66 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t71 | 76 | 1 | – | nein | 1 | gewonnen, 75 XP |

## Quests

- **A Serpent in the Millrace** — active (Zug 8) → completed (Zug 17), READY
  - Aufgabe: Kill 1 marsh serpent at the millpond and millrace at Coldford Mill. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 marsh serpent killed at the millpond and millrace at Coldford Mill.
- **Wolves at the Shepherd Folds** — expired (Zug 59)
  - Aufgabe: Kill 4 grey wolves at the grazing slopes below Wolfden Crag. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 grey wolves killed at the grazing slopes below Wolfden Crag.
- **Clear the Outer Grottos of Glimmerdeep** — expired (Zug 59), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Feral Dogs on the Verge** — active (Zug 28) → completed (Zug 39)
  - Aufgabe: Kill 3 feral dogs at the roadside verge and drovers' lane outside the east gate. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 feral dogs killed at the roadside verge and drovers' lane outside the east gate.
- **Check the Charcoal-Burner's Hut at Sorrel Hollow** — expired (Zug 59)
  - Aufgabe: The charcoal-burner Bren has not dared return to his hut in Sorrel Hollow since the autumn storm brought trees down across the track. He wants the Guild to send someone to the hut itself and see the place with their own eyes.
  - Endzustand: Sorrel Hollow and the charcoal-burner's hut there have been reached and stood in by a Guild adventurer.
- **Cull the Marsh Serpents in the Millrace at Coldford Mill** — active (Zug 61) → completed (Zug 78), READY
  - Aufgabe: Kill 2 marsh serpent at the millpond and millrace at Coldford Mill. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 marsh serpent killed at the millpond and millrace at Coldford Mill.

## Auffälligkeiten

- Zug 25, Nachricht 49 (planner_repaired): the planner's first answer needed a repair
- Zug 42, Nachricht 83 (planner_repaired): the planner's first answer needed a repair
- Zug 43, Nachricht 85 (planner_repaired): the planner's first answer needed a repair
- Zug 48, Nachricht 95 (planner_repaired): the planner's first answer needed a repair
- Zug 53, Nachricht 105 (planner_repaired): the planner's first answer needed a repair
- Zug 73, Nachricht 145 (planner_repaired): the planner's first answer needed a repair
- Spieler: 14× keine gültige JSON-Entscheidung (Züge 6, 11, 12, 15, 24, 29, 30, 41, 50, 53, 68, 69)
- Spieler: 2× Nachricht zu lang (Erzählung statt Spielerzug), einmal nachgefragt (Züge 16, 47)
- Einrichtung: reload restored test chat "Avereth Live 20261211-051536Z-nu_free_r_v3" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon_price 1, world_rule 5, schema 10, anchor_first_contact 2, regard_evidence 5, ambient 10, engine_owned_combat 2, guild_payout 3, thread_change 4, engine_booked 1, coin_already_received 2, time_authority 4, engine_owned_fact 2, collective_person 1, offer 1, coin_relation 1, quest_count 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 12/94 Erstantworten ungültig (12.8 %); 16 Zusatzanfragen; 1 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 72 | 6 | 0.9 s | 1.6 s | 15123 | 12800 | 116 | 60 | stop 72 | 0 |
| board | 2 | 0 | 4.4 s | 4.5 s | 3439 | 2432 | 1362 | 109 | stop 2 | 0 |
| narrator | 72 | 0 | 2.5 s | 3.4 s | 13294 | 8960 | 442 | 52 | stop 72 | 0 |
| extract | 74 | 0 | 2.4 s | 4.0 s | 11914 | 8960 | 456 | 248 | stop 74 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 18:37 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 14.5 s) | 0:36 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 13:02 min — Median 10.1 s, p90 13.2 s, max 14.9 s |
| 80 Züge, Spieler-Entscheidung | 1:10 min — Median 0.7 s, 15 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:16 min / 0:09 min / 3:36 min / 3:11 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 10.6 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 7:06 min, 80 Züge ≈ 14:11 min (ohne Einrichtung) |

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
