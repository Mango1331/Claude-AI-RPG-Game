# Avereth Live-Test 20261211-035414Z-nu_free_m_v3

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** mage (mage.arcane_bolt, mage.arcane_ward) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nu_free_m_v3 („Nutzertest freie Kampagne Mage (Nutzerprofil)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Mage: friendly with a dry humour, curious about magic and about the people he works with.
- **Züge:** 82 · **Dauer:** 18:29 min · **LLM-Aufrufe der Engine/des Erzählers:** 220
- **Beobachtete Abdeckung:** 11 unterschiedliche gebuchte Reiseziele · 4 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 5
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 2dc1cfc37a93 (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8162, Start 15.6 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/N4-M-42009/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/N4-M-42009/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261211-035414Z-nu_free_m_v3“, Seed 42009 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 82 | 164 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | *i pick the mage class* | Engine (Menü/Rückfrage) | creation_complete | choose mage | public roadside verge outside Alderwatch | 80/60 | 3.4 s |
| 2 | arcane bolt and arcane ward *i say and confirm the choices* | Engine (Menü/Rückfrage) | creation_complete | finish character creation | public roadside verge outside Alderwatch | 80/72 | 3.2 s |
| 3 | *i walk into town and look for the adventurers guild* | Erzähler | open_run_duration | find the guild to register | Alderwatch | 80/72 | 7.9 s |
| 4 | *i ask the eel boy* hey, any idea where the adventurers guild is? | Erzähler |  | get directions | Alderwatch | 80/72 | 7.1 s |
| 5 | no thank you *i say and walk through the green door into the guild hall* | Erzähler | open_run_duration | enter the guild | Adventurers' Guild hall, Alderwatch | 80/72 | 17.8 s |
| 6 | *i walk up to the counter and say* hello my name is alaric and im here to register | Erzähler | open_run_duration | register at the guild | Adventurers' Guild hall, Alderwatch | 80/72 | 7.6 s |
| 7 | *i nod* yes ill take it | Erzähler | open_run_duration | pay the registration fee | Adventurers' Guild hall, Alderwatch | 80/72 | 8.7 s |
| 8 |  | Erzähler | open_run_duration | read the guild board | Adventurers' Guild hall, Alderwatch | 80/72 | 16.2 s |
| 9 | *i take the adder contract from the board* looks like a fair start | Erzähler | open_run_duration | accept the adder job | Adventurers' Guild hall, Alderwatch | 80/72 | 7.1 s |
| 10 | *i tuck the slip away and head for the door* off to coldford then | Erzähler | open_run_duration | travel to the mill | Coldford mill yard | 80/72 | 8.4 s |
| 11 | *i grab the crowbar from the shed* right then, lets see whats under this pile | Erzähler | open_run_duration | take the crowbar and work the woodpile | Coldford mill yard | 80/72 | 8.6 s |
| 12 | *i grip the crowbar and keep my distance, ready* | Erzähler | open_run_duration | start the fight | Coldford mill yard | 80/72 | 7.0 s |
| 13 | *i swing the crowbar at its head as it strikes* | Erzähler | open_run_duration | open combat and strike | Coldford mill yard | 65/72 | 7.4 s |
| 14 | *i finish it with another bolt* | Erzähler | open_run_duration | kill the adder with arcane bolt | Coldford mill yard | 65/62 | 8.1 s |
| 15 | *i lean on the staff* yeah, got it. any chance you know something for a snake bite? | Erzähler | open_run_duration | ask the miller about the bite | Coldford mill yard | 65/62 | 11.7 s |
| 16 | *i take the jug and drink, then eat the bread and cheese* thanks dredge. i'll get to the temple before this leg gets worse | Erzähler | open_run_duration | take the supplies and plan to head to the temple | Coldford mill yard | 65/62 | 9.9 s |
| 17 | *i get my legs under me and start the walk back to alderwatch, testing the leg on the first steps* | Erzähler | open_run_duration | walk to the temple | Alderwatch | 65/65 | 7.4 s |
| 18 | *i follow the lane down toward the temple shed, keeping off the leg as much as i can* | Erzähler | open_run_duration | head to the temple for the snakebite | healer's shed at the temple in Alderwatch | 65/69 | 11.3 s |
| 19 | two silver it is *i dig out the coins and hand them over* | Erzähler | open_run_duration | pay the healer for the draught and poultice | healer's shed at the temple in Alderwatch | 65/69 | 8.4 s |
| 20 | two gold for today then *i count out the coins and hand them over* ill come back tomorrow if the leg still needs you | Erzähler | open_run_duration | pay the healer two gold | healer's shed at the temple in Alderwatch | 65/69 | 8.8 s |
| 21 | thanks healer, ill walk on the heel *i say and ease myself off the stool. i head out and back toward the guild hall to turn in the adder job… | Erzähler | open_run_duration | travel to the guild hall | Adventurers' Guild hall, Alderwatch | 65/72 | 8.3 s |
| 22 | #assign mag 3 vit 2 | System (Befehl) | open_run_duration | spend stat points | Adventurers' Guild hall, Alderwatch | 65/72 | 3.3 s |
| 23 | #assign INT 3 VIT 2 | System (Befehl) | open_run_duration | spend stat points with correct stat names | Adventurers' Guild hall, Alderwatch | 65/72 | 3.3 s |
| 24 | *i walk over to the board and read through the notices, looking for something a novice can still handle* | Erzähler | open_run_duration | look at the fresh board for a new job | Adventurers' Guild hall, Alderwatch | 65/72 | 9.7 s |
| 25 | quiet work sounds right for today *i reach for the bell notice and take it* | Erzähler | open_run_duration | take the bell job, safer on my leg | Adventurers' Guild hall, Alderwatch | 65/72 | 9.0 s |
| 26 | *i head out the green door and take the pasture road west toward old wrens fold* | Erzähler | open_run_duration | travel to the fold | Old Wren's abandoned fold | 65/76 | 11.4 s |
| 27 | *i start with the longhouse, pushing the ajar door open and stepping in to look around* | Erzähler | open_run_duration | search longhouse for the bell | Old Wren's abandoned fold | 65/76 | 10.7 s |
| 28 | found you *i say quietly and take the bell* | Erzähler | open_run_duration | take the bell | Old Wren's abandoned fold | 65/76 | 8.6 s |
| 29 | *i step back out into the yard and start the walk back to alderwatch before the light goes* | Erzähler | open_run_duration | head back to town with the bell | Alderwatch | 65/81 | 8.8 s |
| 30 | *i head inside and up to the counter with the bell* evening, got the shepherds bell here to turn in | Erzähler | open_run_duration | turn in the bell quest | Adventurers' Guild hall, Alderwatch | 65/82 | 8.0 s |
| 31 | #assign int 5 vit 3 sta 2 | System (Befehl) | open_run_duration | spend level points | Adventurers' Guild hall, Alderwatch | 65/82 | 3.3 s |
| 32 | #assign int 5 vit 3 wil 2 | System (Befehl) | open_run_duration | spend stat points with correct stat names | Adventurers' Guild hall, Alderwatch | 65/82 | 3.3 s |
| 33 | done for today *i say and head out to find an inn* | Erzähler | open_run_duration | find an inn and rest | Mitre and Key inn | 65/86 | 11.8 s |
| 34 | supper and the room then *i say and pay six gold and three coppers* | Erzähler | open_run_duration | take room and supper | Mitre and Key inn | 65/86 | 12.0 s |
| 35 | the stew then *i say and pay the three coppers* | Engine (Menü/Rückfrage) | open_run_duration | buy the supper at the named price | Mitre and Key inn | 65/86 | 4.9 s |
| 36 | the stew *i say* whats that in gold then? | Erzähler | open_run_duration | clarify price in gold | Mitre and Key inn | 65/86 | 9.5 s |
| 37 | one gold for the stew then *i say and pay* taken bad you say? sounds like he needs a healer more than an ale | Erzähler | open_run_duration | buy stew, ask about the sick man | Mitre and Key inn | 65/86 | 8.1 s |
| 38 | worth a letter id say *i say between mouthfuls* a bad fever kills slower than no friends at all | Erzähler |  | encourage him to send word to the temple | Mitre and Key inn | 65/86 | 9.7 s |
| 39 | *i finish the stew and nod to the carter* good luck with the slate. hope your friend pulls through *i say and head up to my room to sleep* | Erzähler |  | eat, wish him well, go to bed | Mitre and Key inn | 120/144 | 8.0 s |
| 40 | *i get up and head down to the guild board to take the shepherds lost bell job* | Erzähler | open_run_duration | take the bell job | Adventurers' Guild hall, Alderwatch | 120/144 | 16.4 s |
| 41 | *i take the coldford adder paper to the counter* this one then *i say and hand it over* | Erzähler | open_run_duration | take the adder culling job | Adventurers' Guild hall, Alderwatch | 120/144 | 9.6 s |
| 42 | *i nod to the clerk and take the slip* same mill road then. ill go careful | Erzähler | open_run_duration | set out east toward Coldford | Adventurers' Guild hall, Alderwatch | 120/144 | 8.5 s |
| 43 | *i head east along the ford road toward the mill yard* | Erzähler | open_run_duration | travel to the mill yard | Alderwatch countryside | 120/144 | 9.8 s |
| 44 | *i look at the flooded ford* so no way across to the mill at all? *i ask the wheelwright* whats the shallowest spot, maybe i can wade it | Erzähler | open_run_duration | find a way across to the mill yard | Alderwatch countryside | 120/144 | 9.5 s |
| 45 | thanks *i say and roll up my wrappings above the knee* right then, the broad shallows it is *i wade in, keeping off the roadbed like he said… | Erzähler | open_run_duration | wade the ford toward the mill yard | Alderwatch countryside | 120/144 | 12.0 s |
| 46 | *i nod to the wheelwright* wish me luck then *i say and check the travel panel for the mill yard* | Erzähler | open_run_duration | find travel control to the mill yard | Alderwatch countryside | 120/144 | 8.7 s |
| 47 | *i keep wading, cutting down through the current toward the mill wall* | Erzähler | open_run_duration | finish the crossing | Alderwatch countryside | 120/144 | 9.4 s |
| 48 | *i wring out my wrappings, give the ewe a wide berth and head through the mill wall into the yard* | Erzähler | open_run_duration | enter the mill yard | Coldford mill yard | 120/144 | 9.6 s |
| 49 | *i cross the yard to the millhouse doors and call in* morning. im looking for the miller, name alaric | Erzähler | open_run_duration | greet the miller, look for the adder trail | Coldford mill yard | 120/144 | 7.7 s |
| 50 | *i come in and nod toward the east wall* that nest in your woodpile is fresh | Erzähler | open_run_duration | ask about the adder sign | Coldford mill yard | 120/144 | 14.3 s |
| 51 | *i sit and take the bread* ill walk the wall and see what took residence. whats it worth to you | Erzähler | open_run_duration | negotiate reward | Coldford mill yard | 120/144 | 10.5 s |
| 52 | *i take the bread and the mug* fair enough. twenty if its dead, ten if its just a look. deal *i say and dry my boots by the fire first, then… | Erzähler | open_run_duration | accept the millers offer, then walk the wall | Coldford mill yard | 120/144 | 17.3 s |
| 53 | *i set the mug down, circle wide through the grass and loose a firebolt at the adders head* | Erzähler | open_run_duration | attack the adder | Coldford mill yard | 120/144 | 8.7 s |
| 54 | *i circle closer, watching the head* | Erzähler | open_run_duration | start the fight with the adder | Coldford mill yard | 120/144 | 8.1 s |
| 55 | *i ready a spell and strike at the adders head the moment it coils to strike* | Erzähler |  | start the fight | Coldford mill yard | 116/134 | 10.1 s |
| 56 | *i take the mug and check my leg, then head to Dredge* got him. twenty as agreed, plus that vein fix | Erzähler | open_run_duration | collect mug and turn in the adder quest | Coldford mill yard | 116/134 | 10.8 s |
| 57 | *i follow her inside and sit, holding out the leg* thanks. mind the venom drips though, sacs still in the pouch | Erzähler | open_run_duration | get the leg bound, take the agreed pay | Coldford mill yard | 116/134 | 9.5 s |
| 58 | #pay dec.pay.t51.r1 | System (Befehl) | open_run_duration | book dredges payment | Coldford mill yard | 116/134 | 3.8 s |
| 59 | *i thank Nesta for the binding and get my boot back on* rain wont wait, neither will i *i check the travel tab for the road back toward town… | Erzähler | open_run_duration | leave before the rain sets in, head toward town | Alderwatch | 116/141 | 9.9 s |
| 60 | *i make my way to the guild through the rain and check the quests tab for the adder turn-in* | Erzähler | open_run_duration | turn in the adder contract | Adventurers' Guild hall, Alderwatch | 116/143 | 11.7 s |
| 61 | *i take the verge stone job off the board, ignoring the scene by the counter* | Erzähler | open_run_duration | take the verge stone job | Adventurers' Guild hall, Alderwatch | 116/143 | 10.7 s |
| 62 | *i follow Dredges advice and mind the leg as i head east* off to see a stone that does nothing | Erzähler | open_run_duration | head to Old Wren's Fold | Old Wren's abandoned fold | 116/144 | 10.9 s |
| 63 | *i wipe the rain off the slab and lean in to read the worn letters* lets see what you say | Erzähler | open_run_duration | examine the verge stone | Old Wren's abandoned fold | 116/144 | 10.2 s |
| 64 | *i look around the ruined fold, curious what else it hides* | Erzähler | open_run_duration | explore the fold before heading back | Old Wren's abandoned fold | 116/144 | 10.4 s |
| 65 | nothing else here then *i say to the rain and start the walk back west to the guild* | Erzähler |  | head back to turn in the verge stone job | Adventurers' Guild hall, Alderwatch | 116/144 | 11.4 s |
| 66 | *i pocket the coins with a small smile and wander over to the board to see whats new* | Erzähler | open_run_duration | look at the board for the next job | Adventurers' Guild hall, Alderwatch | 116/144 | 9.0 s |
| 67 | boars pay well enough *i take the slip and press it to the counter* three kills in the orchards please | Erzähler | open_run_duration | accept the boar contract | Adventurers' Guild hall, Alderwatch | 116/144 | 9.4 s |
| 68 | nothing else *i say and take the slip. i head out east towards the orchards* | Erzähler | open_run_duration | leave for the Green Rows | Green Rows orchards, Alderwatch countryside | 116/144 | 11.7 s |
| 69 | *i follow the rooted ground along the ditch, keeping an eye out for the boars* | Erzähler | open_run_duration | track the boars | Green Rows orchards, Alderwatch countryside | 116/144 | 9.3 s |
| 70 | *i find a dry spot under a wide tree and settle in to wait for dusk, watching the ditches* | Erzähler | open_run_duration | wait for the boars to return | Green Rows orchards, Alderwatch countryside | 116/144 | 10.7 s |
| 71 | *i step closer and loose the bolt at the big one before they notice me* | Engine (Menü/Rückfrage) | open_run_duration | ambush the big boar | Green Rows orchards, Alderwatch countryside | 116/144 | 6.9 s |
| 72 |  | Erzähler | open_run_duration | step in and bolt the big boar | Green Rows orchards, Alderwatch countryside | 116/134 | 10.3 s |
| 73 | *i finish the wounded one before it finds its feet* | Erzähler | open_run_duration | finish boar A with basic attack | Green Rows orchards, Alderwatch countryside | 116/134 | 11.0 s |
| 74 | #assign int 3 wil 2 | System (Befehl) | open_run_duration | spend level points | Green Rows orchards, Alderwatch countryside | 116/134 | 4.0 s |
| 75 | *i keep an eye on the dark rows and go check the mill yard woodpile where the fresh sign was* | Erzähler | open_run_duration | hunt the second boar at the mill yard | Coldford mill yard | 116/142 | 10.6 s |
| 76 | *nothing more to find here tonight. i start the long wet walk back toward the village, meaning to find an inn and sleep until morning* | Erzähler | open_run_duration | done for the night, head back and rest | Alderwatch | 125/176 | 10.5 s |
| 77 | *i head down to the common room, get some breakfast and listen to the morning noise for anything worth hearing* | Erzähler | open_run_duration | eat, hear rumors | the common room | 125/176 | 10.8 s |
| 78 | *i finish up and head out. forty-row block off the north track, that was the fresh sign i was chasing* | Erzähler | open_run_duration | head to the forty-row block off the north track | Green Rows orchards, Alderwatch countryside | 125/176 | 13.5 s |
| 79 | *i move into the forty-row block quiet and low, looking for any fresh sign the rain missed* | Erzähler | open_run_duration | hunt the boars at the forty-row block | Green Rows orchards, Alderwatch countryside | 125/176 | 10.2 s |
| 80 | *i freeze and listen, readying a spell in case the rustle comes my way* | Erzähler | open_run_duration | find out what's moving | Green Rows orchards, Alderwatch countryside | 125/176 | 9.7 s |
| 81 | *i let the spell fly at the big one before it sees me* | Erzähler | open_run_duration | ambush the boar with a bolt | Green Rows orchards, Alderwatch countryside | 125/167 | 11.4 s |
| 82 | #assign int 3 wil 2 | System (Befehl) | open_run_duration | spend level up points | Green Rows orchards, Alderwatch countryside | 125/167 | 3.8 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 3 (notiert vor Zug 4): search failed, need to ask a local
- zu Zug 14 (notiert vor Zug 15): poison status seems to be creeping but the status bar shows no effect yet
- zu Zug 21 (notiert vor Zug 22): status bar is german while the game text is english
- zu Zug 22 (notiert vor Zug 23): stat names are INT and VIT not mag, so i use them in english caps
- zu Zug 30 (notiert vor Zug 31): status bar is partly german, hud labels too
- zu Zug 31 (notiert vor Zug 32): sta was wrong, stats are STR VIT AGI INT PER WIL
- zu Zug 32 (notiert vor Zug 33): the shepherds bell is still listed on the board as open
- zu Zug 36 (notiert vor Zug 37): price had to be re-agreed in gold after the copper confusion
- zu Zug 40 (notiert vor Zug 41): the bell job was already taken and paid out before i got to it
- zu Zug 47 (notiert vor Zug 48): still shown as on the way after the crossing
- zu Zug 51 (notiert vor Zug 52): hud quest tab says Cull the Coldford Adder already active, 0/1 — but the board tab still lists it as an offer to accept.
- zu Zug 52 (notiert vor Zug 53): the engine note again says the item pickup wasnt booked, only the bread was given
- zu Zug 53 (notiert vor Zug 54): firebolt is not a known skill, i need the combat panel to pick a real spell
- zu Zug 55 (notiert vor Zug 56): the quest turn-in apparently only runs through the board offer tab even though the hud tab shows it as 1/1
- zu Zug 56 (notiert vor Zug 57): the wallet already shows 131 gold but the engine still wants the receipt card booked via #pay on its own turn
- zu Zug 57 (notiert vor Zug 58): receipt cards keep needing their own turn, wallet and board and hud stay out of sync
- zu Zug 58 (notiert vor Zug 59): the pay card lapsed again without being booked, engine now says nothing changed hands though wallet already showed the coins earlier
- zu Zug 69 (notiert vor Zug 70): search roll failed; boars L4-7 could be a rough group for a solo mage
- zu Zug 71 (notiert vor Zug 72): last turn failed because my text described moving while i picked the bolt
- zu Zug 74 (notiert vor Zug 75): quest progress only counts 1 of 3, the big boar that walked away apparently didnt count either

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t13 | 13 | 1 | – | nein | 1 | gewonnen, 75 XP |
| enc.t50 | 55 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t65 | 72 | 1 | – | nein | 1 | gewonnen, 380 XP |
| enc.t73 | 81 | 1 | – | nein | 1 | gewonnen, 320 XP |

## Quests

- **Adder in the Mill Yard** — active (Zug 9) → completed (Zug 21)
  - Aufgabe: Kill 1 one large adder nesting in the mill's woodpile at Coldford mill yard, a half-hour east of Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 one large adder nesting in the mill's woodpile killed at Coldford mill yard, a half-hour east of Alderwatch.
- **Boars Rooting the Orchard Rows** — expired (Zug 40)
  - Aufgabe: Kill 4 wild boars breaking into the orchard and rooting up the rows at Green Rows orchards, Alderwatch countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 wild boars breaking into the orchard and rooting up the rows killed at Green Rows orchards, Alderwatch countryside.
- **Goblins at the Riverside Kilns** — expired (Zug 40)
  - Aufgabe: Kill 8 goblin scavengers raiding the kilns and hauling off fired brick at riverside brick kilns, an hour south along the river. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 8 goblin scavengers raiding the kilns and hauling off fired brick killed at riverside brick kilns, an hour south along the river.
- **Clear Old Crown Catacombs, Level 1** — expired (Zug 40), Dungeon loc.old_crown_catacombs Ebene 1
  - Aufgabe: Clear level 1 of Old Crown Catacombs. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Old Crown Catacombs is clear.
- **The Shepherd's Lost Bronze Bell** — active (Zug 25) → completed (Zug 30)
  - Aufgabe: Old Wren left his bronze herd-bell hanging at the gatepost of his abandoned fold when the pastures were given up. Whoever finds it is to bring it back to the Guild hall.
  - Endzustand: Old Wren's bronze bell is recovered from the fold and returned to the Guild.
- **Cull the Coldford Adder** — active (Zug 41) → completed (Zug 60), READY
  - Aufgabe: Kill 1 adder at Coldford mill yard, a half-hour east of Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 adder killed at Coldford mill yard, a half-hour east of Alderwatch.
- **Boars in the Green Rows** — active (Zug 67)
  - Aufgabe: Kill 3 wild boar at Green Rows orchards, Alderwatch countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 wild boar killed at Green Rows orchards, Alderwatch countryside.
- **Check the Verge Stone at Old Wren's Fold** — active (Zug 61) → completed (Zug 65)
  - Aufgabe: A boundary stone marking the parish verge stands somewhere at Old Wren's abandoned fold. The wardens need the fold visited and the stone's standing confirmed by a returning Guild adventurer; whatever is found there is for the report, not th
  - Endzustand: Old Wren's abandoned fold has been visited by a Guild adventurer and the visit reported back at the Guild.

## Auffälligkeiten

- Zug 7, Nachricht 13 (planner_repaired): the planner's first answer needed a repair
- Zug 27, Nachricht 53 (planner_repaired): the planner's first answer needed a repair
- Zug 28, Nachricht 55 (planner_repaired): the planner's first answer needed a repair
- Zug 45, Nachricht 89 (planner_repaired): the planner's first answer needed a repair
- Zug 70, Nachricht 139 (planner_repaired): the planner's first answer needed a repair
- Spieler: 26× keine gültige JSON-Entscheidung (Züge 3, 4, 6, 20, 21, 29, 30, 34, 36, 37, 41, 42, 44, 45, 47, 51, 53, 59, 61, 63, 69, 74, 76, 79, 80)
- Spieler: 4× Nachricht zu lang (Erzählung statt Spielerzug), einmal nachgefragt (Züge 15, 50, 51, 61)
- Einrichtung: reload restored test chat "Avereth Live 20261211-035414Z-nu_free_m_v3" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: offer 5, attack_commitment 2, regard_evidence 5, ambient 5, knowledge_source 1, thread_change 4, schema 5, board_stable_player 1, met_without_arrival 1, world_rule 2, recover 1, time_authority 1, engine_owned_fact 1, quest_count 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 25/93 Erstantworten ungültig (26.9 %); 30 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 74 | 5 | 0.9 s | 1.6 s | 15114 | 12800 | 106 | 37 | stop 74 | 0 |
| narrator | 71 | 0 | 2.6 s | 3.4 s | 13086 | 6400 | 472 | 70 | stop 71 | 0 |
| extract | 71 | 0 | 1.7 s | 3.1 s | 11663 | 8960 | 282 | 167 | stop 71 | 0 |
| board | 4 | 2 | 3.3 s | 5.9 s | 4072 | 3200 | 1191 | 136 | stop 4 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 18:29 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 15.6 s) | 0:37 min |
| 82 Züge, Spiel (Senden bis HUD nach der Extraktion) | 12:40 min — Median 9.5 s, p90 11.8 s, max 17.8 s |
| 82 Züge, Spieler-Entscheidung | 1:22 min — Median 0.8 s, 26 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:15 min / 0:15 min / 3:40 min / 2:33 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 10.3 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 6:50 min, 80 Züge ≈ 13:41 min (ohne Einrichtung) |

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
