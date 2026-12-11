# Avereth Live-Test 20261211-032153Z-nu_free_m_v3

## Kurzfassung

- **Ergebnis:** Niederlage — turn 37: he died
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** mage (mage.arcane_bolt, mage.arcane_ward) · Regelstand 2 (Warrior, Mage, Rogue)
- **Ziel-Dungeon:** Mossback Warrens, Ebene 1 (Vertrag quest.clear_mossback_warrens_level_1)
- **Leitfaden:** nu_free_m_v3 („Nutzertest freie Kampagne Mage (Nutzerprofil)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Mage: friendly with a dry humour, curious about magic and about the people he works with.
- **Züge:** 37 · **Dauer:** 8:19 min · **LLM-Aufrufe der Engine/des Erzählers:** 93
- **Beobachtete Abdeckung:** 8 unterschiedliche gebuchte Reiseziele · 4 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 0 · **Niederlage** in Zug 37: he died
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | a8fe547cce49 (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8163, Start 14.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/N3-M-42006/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/N3-M-42006/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261211-032153Z-nu_free_m_v3“, Seed 42006 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | mage | Engine (Menü/Rückfrage) | creation_complete | pick the mage class | public roadside verge outside Ashbridge | 80/60 | 3.3 s |
| 2 | arcane bolt and arcane ward | Engine (Menü/Rückfrage) | creation_complete | pick two starter skills | public roadside verge outside Ashbridge | 80/72 | 3.2 s |
| 3 | *i set off toward ashbridge and look for the adventurers guild* | Erzähler | open_run_duration | head to town and find the guild | Adventurers' Guild hall, Ashbridge | 80/72 | 16.6 s |
| 4 | *i walk over to the counter and say* hello, my name is alaric and id like to register | Erzähler | open_run_duration | register at the guild | Adventurers' Guild hall, Ashbridge | 80/72 | 7.9 s |
| 5 | twenty gold, got it *i pay the fee and finish the registration* | Erzähler | open_run_duration | pay registration and sign | Adventurers' Guild hall, Ashbridge | 80/72 | 7.6 s |
| 6 | thank you *i take the plate and go look at the board* | Erzähler | open_run_duration | take the plate and check the board | Adventurers' Guild hall, Ashbridge | 80/72 | 21.1 s |
| 7 | a wolf in the sheep fields sounds doable *i say to the clerk and take the slip for the wolf contract* | Erzähler | open_run_duration | accept the wolf quest as first job | Adventurers' Guild hall, Ashbridge | 80/72 | 8.4 s |
| 8 | *i take the contract slip and the plate and head out toward the sheep pens east of town* | Erzähler | open_run_duration | head to the sheep verge | the grazing meadows and verge east of Ashbridge's sheep pens | 80/72 | 9.8 s |
| 9 | *i hold up the slip* im from the guild. harl right? heard youve been losing lambs | Erzähler | open_run_duration | show the slip to the shepherd | the grazing meadows and verge east of Ashbridge's sheep pens | 80/72 | 10.1 s |
| 10 | *i already aim past harl* yeah i see him too *i say and start the fight with a bolt at the wolf* | Erzähler | open_run_duration | start the fight and hit the wolf with arcane bolt | the grazing meadows and verge east of Ashbridge's sheep pens | 80/62 | 11.9 s |
| 11 | aye thanks harl *i say and hand him the pelt knife work* go ahead, skin it proper | Erzähler | open_run_duration | let the shepherd skin the pelt | the grazing meadows and verge east of Ashbridge's sheep pens | 80/62 | 11.7 s |
| 12 | aye ill take it, thanks harl *i say and take the pelt* | Erzähler | open_run_duration | take the pelt and head back to the guild | the grazing meadows and verge east of Ashbridge's sheep pens | 80/62 | 10.0 s |
| 13 | aye see you around harl *i roll the pelt fur-inner and head back to the guild hall* | Erzähler | open_run_duration | head back to the guild, turn in the quest | Adventurers' Guild hall, Ashbridge | 80/65 | 7.6 s |
| 14 | *i set the rolled pelt on the counter and show my slip* one grown wolf for the sheep verge contract *i say* | Erzähler | open_run_duration | turn in the wolf contract | Adventurers' Guild hall, Ashbridge | 80/65 | 11.2 s |
| 15 | #assign int 2 mag 2 vit 1 | System (Befehl) | open_run_duration | spend stat points | Adventurers' Guild hall, Ashbridge | 80/65 | 3.3 s |
| 16 | #assign INT 2 WIL 2 VIT 1 | System (Befehl) | open_run_duration | spend stat points correctly | Adventurers' Guild hall, Ashbridge | 80/65 | 3.2 s |
| 17 |  | Erzähler | open_run_duration | pick up slips and plate, then look at the board | Adventurers' Guild hall, Ashbridge | 80/65 | 8.6 s |
| 18 | *i walk over to the board and read the contracts, looking for something a novice mage can handle* | Erzähler | open_run_duration | look at the board for a new quest | Adventurers' Guild hall, Ashbridge | 80/65 | 7.6 s |
| 19 | a fat purse for one boar *i say with a grin and take the tusker slip* | Erzähler | open_run_duration | accept the tusker contract | Adventurers' Guild hall, Ashbridge | 80/65 | 8.7 s |
| 20 | nothing else *i say, take the slip and head for the west gate and the cider orchards* | Erzähler | open_run_duration | head out to the orchard | the cider orchards along the west lane out of Ashbridge | 80/70 | 11.4 s |
| 21 | *i follow the tracks deeper between the rows, keeping my eyes open* | Erzähler | open_run_duration | follow the boar tracks | the cider orchards along the west lane out of Ashbridge | 80/70 | 8.7 s |
| 22 | *i ease a few steps closer downwind, then loose an arcane bolt at the rooting boar* | Erzähler | open_run_duration | ambush the boar with arcane bolt | the cider orchards along the west lane out of Ashbridge | 80/60 | 10.0 s |
| 23 | *i search the boar and the wallow for anything else worth taking* | Erzähler | open_run_duration | look for loot on the boar | the cider orchards along the west lane out of Ashbridge | 80/60 | 7.3 s |
| 24 | *i head back to the orchard to find the old shepherd and show him the guild slip, then make my way back to town* | Erzähler | open_run_duration | show slip, head back to town | Ashbridge | 80/65 | 10.2 s |
| 25 | *i walk into the guild hall and hand the slip over at the counter* boar done, one tusked old fellow in the cider orchards | Erzähler | open_run_duration | turn in the boar contract | Adventurers' Guild hall, Ashbridge | 80/66 | 7.8 s |
| 26 | #assign int 3 per 2 | System (Befehl) | open_run_duration | spend stat points | Adventurers' Guild hall, Ashbridge | 80/66 | 3.3 s |
| 27 | ill take the Mossback Warrens job *i say and reach for the slip on the board* | Erzähler | open_run_duration | accept the goblin contract | Adventurers' Guild hall, Ashbridge | 80/66 | 10.4 s |
| 28 | *i pocket the slip, glance once at the procession outside* not my business *i say, then head east on the old quarry track toward the warrens… | Erzähler | open_run_duration | head to Mossback Warrens | Mossback Warrens | 80/72 | 10.6 s |
| 29 | *i take the quill and sign my name in the entry book, then add the same mark on the way out later* right, in clean | Erzähler | open_run_duration | sign the guild entry book | Mossback Warrens | 80/72 | 11.5 s |
| 30 | *i tuck the book under my arm and head into the tunnel, staff first* | Erzähler | open_run_duration | enter the warrens before the storm | part 1 of level 1 | 80/73 | 10.0 s |
| 31 | *i raise my staff toward the one with the horn and fire an arcane bolt before they can turn* sorry to interrupt | Erzähler | open_run_duration | kill the horn goblin first while unaware | part 1 of level 1 | 80/63 | 9.4 s |
| 32 |  | Erzähler | open_run_duration | finish the wounded one first | part 1 of level 1 | 72/53 | 8.4 s |
| 33 |  | Erzähler | open_run_duration | finish the last goblin | part 1 of level 1 | 64/43 | 8.3 s |
| 34 | *i put the goblin down with a basic swing before it can decide anything* | Erzähler | open_run_duration | finish the last goblin with basic attack | part 1 of level 1 | 64/43 | 8.3 s |
| 35 | #assign int 3 wil 2 | System (Befehl) | open_run_duration | spend level points, then press on | part 1 of level 1 | 64/43 | 3.4 s |
| 36 | *i wrap the horn cord around my wrist and head down the tunnel into the dark, bolt ready* | Erzähler | open_run_duration | press on deeper into the warrens | part 2 of level 1 | 64/45 | 12.4 s |
| 37 |  | Erzähler | open_run_duration | bolt the big one first | part 2 of level 1 | 0/36 | 9.2 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 6 (notiert vor Zug 7): the narrator output came out garbled with lots of repeated junk text but the board and HUD were readable
- zu Zug 7 (notiert vor Zug 8): narrator text garbled again but readable; the wolf quest shows as active so the accept worked
- zu Zug 15 (notiert vor Zug 16): stat is WIL not MAG, system is part german
- zu Zug 17 (notiert vor Zug 18): i apparently carry four unstamped slips and a blank guild plate, odd items to just have
- zu Zug 21 (notiert vor Zug 22): last turn the aim was set but the action was never sent, sending it now together with a step closer
- zu Zug 29 (notiert vor Zug 30): took the ledger book with me, not sure that was intended
- zu Zug 34 (notiert vor Zug 35): HUD says HP 64/100 while engine said 64/95, minor mismatch

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t10 | 10 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t20 | 22 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t28 | 31 | 2 | – | nein | 2 | gewonnen, 395 XP |
| enc.t33 | 37 | 2 | – | nein | 0 | **tot** |

## Quests

- **A Lone Grey Wolf at the Sheep Verge** — active (Zug 7) → completed (Zug 14), READY
  - Aufgabe: Kill 1 the lone grey wolf that has been circling the sheep pens at dusk at the grazing meadows and verge east of Ashbridge's sheep pens. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 the lone grey wolf that has been circling the sheep pens at dusk killed at the grazing meadows and verge east of Ashbridge's sheep pens.
- **Tusker in the Cider Orchards** — active (Zug 19) → completed (Zug 25)
  - Aufgabe: Kill 1 the old tusked boar breaking into the orchard rows and flattening fences at the cider orchards along the west lane out of Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 the old tusked boar breaking into the orchard rows and flattening fences killed at the cider orchards along the west lane out of Ashbridge.
- **Clear Mossback Warrens, Level 1** — active (Zug 27), Dungeon loc.mossback_warrens Ebene 1
  - Aufgabe: Clear level 1 of Mossback Warrens. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Mossback Warrens is clear.

## Auffälligkeiten

- Spieler: 4× keine gültige JSON-Entscheidung (Züge 10, 23, 28, 36)
- Einrichtung: reload restored test chat "Avereth Live 20261211-032153Z-nu_free_m_v3" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 1 Aufruf(e) mit finish_reason "length" (Nr. 13 narrator)

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: ambient 3, guild_canon 2, regard_evidence 1, pc_inventory 1, world_rule 4, dungeon_way 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 1 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 1 mit Erzähltext, 0 leer, 0 ohne Antwort; 1 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 4/43 Erstantworten ungültig (9.3 %); 4 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 28 | 0 | 1.0 s | 1.2 s | 14983 | 12800 | 102 | 29 | stop 28 | 0 |
| board | 2 | 1 | 4.5 s | 5.5 s | 3970 | 3072 | 1348 | 169 | stop 2 | 0 |
| narrator | 32 | 0 | 2.5 s | 3.7 s | 13412 | 0 | 442 | 71 | stop 31, length 1 | 1 |
| extract | 31 | 0 | 1.5 s | 3.1 s | 11608 | 8960 | 313 | 139 | stop 31 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 8:19 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 14.0 s) | 0:35 min |
| 37 Züge, Spiel (Senden bis HUD nach der Extraktion) | 5:33 min — Median 8.7 s, p90 11.9 s, max 21.1 s |
| 37 Züge, Spieler-Entscheidung | 0:37 min — Median 0.7 s, 4 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 0:30 min / 0:09 min / 1:49 min / 0:56 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 10.0 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 6:39 min, 80 Züge ≈ 13:19 min (ohne Einrichtung) |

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
