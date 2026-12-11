# Avereth Live-Test 20261211-070959Z-nu_free_m_v3

## Kurzfassung

- **Ergebnis:** Niederlage — turn 38: he died
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** mage (mage.arcane_bolt, mage.blink) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nu_free_m_v3 („Nutzertest freie Kampagne Mage (Nutzerprofil)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Mage: friendly with a dry humour, curious about magic and about the people he works with.
- **Züge:** 38 · **Dauer:** 9:00 min · **LLM-Aufrufe der Engine/des Erzählers:** 92
- **Beobachtete Abdeckung:** 5 unterschiedliche gebuchte Reiseziele · 2 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 2 · **Niederlage** in Zug 38: he died
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | b7dc955981df (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8181, Start 13.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/P3-M-43003-N8-T3/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/P3-M-43003-N8-T3/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261211-070959Z-nu_free_m_v3“, Seed 43003 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | *i choose mage and pick my two starter skills* | Engine (Menü/Rückfrage) | creation_complete | create a mage character | public roadside verge outside Ashbridge | 80/60 | 3.4 s |
| 2 | i take arcane bolt and blink | Engine (Menü/Rückfrage) | creation_complete | pick skills | public roadside verge outside Ashbridge | 80/72 | 3.2 s |
| 3 | *i look around for a way into town and head towards the adventurers guild* | Erzähler | open_run_duration | find the guild | Adventurers' Guild hall, Ashbridge | 80/72 | 17.8 s |
| 4 | *i walk up to the counter and say* hello, my name is alaric and im here to register | Erzähler | open_run_duration | register at the guild | Adventurers' Guild hall, Ashbridge | 80/72 | 7.9 s |
| 5 | twenty gold fine *i say and pay it* | Erzähler | open_run_duration | pay registration fee | Adventurers' Guild hall, Ashbridge | 80/72 | 8.4 s |
| 6 | thanks *i say and take the plate, then head over to the board* | Erzähler | open_run_duration | look at the questboard | Adventurers' Guild hall, Ashbridge | 80/72 | 8.6 s |
| 7 | *i take the wildcat contract off the board* | Erzähler | open_run_duration | take the wildcat job | Adventurers' Guild hall, Ashbridge | 80/72 | 9.4 s |
| 8 | *i pocket the slip and head out the west gate to marlas place* | Erzähler | open_run_duration | go to the coop | the hedgerows and coop pens along the public roadside verge outside Ashbridge | 80/72 | 8.7 s |
| 9 | *i glance at the hedge and say* ill sit it out till dusk, so it comes to me | Erzähler | open_run_duration | wait for the wildcat at the coop | the hedgerows and coop pens along the public roadside verge outside Ashbridge | 80/72 | 9.9 s |
| 10 | *i grip my staff and speak* easy now, i came all this way | Engine (Menü/Rückfrage) | open_run_duration | open the fight with arcane bolt on the wildcat | the hedgerows and coop pens along the public roadside verge outside Ashbridge | 80/72 | 4.2 s |
| 11 | *i level my staff at the cat* wrong choice, furball | Erzähler | open_run_duration | cast arcane bolt at the wildcat | the hedgerows and coop pens along the public roadside verge outside Ashbridge | 70/62 | 7.2 s |
| 12 | *i finish it with another bolt* stay down | Erzähler | open_run_duration | finish the wildcat with arcane bolt | the hedgerows and coop pens along the public roadside verge outside Ashbridge | 70/52 | 7.0 s |
| 13 | its dead *i call over to the shutter, showing the blood on my sleeve* | Erzähler | open_run_duration | confirm the kill to Marla | the hedgerows and coop pens along the public roadside verge outside Ashbridge | 70/52 | 12.3 s |
| 14 | thanks marla ill take you up on those hens in the morning *i call back, then glance at the hedge* you seen strange lights out there before? | Erzähler | open_run_duration | ask marla about the glimmer | the hedgerows and coop pens along the public roadside verge outside Ashbridge | 70/52 | 17.2 s |
| 15 | *i wipe my sleeve on the grass and start back along the road toward the west gate, glancing once at the hedge as i go* | Erzähler | open_run_duration | head back to ashbridge to turn in the job | Ashbridge | 70/55 | 8.9 s |
| 16 | evening, im back to hand in the wildcat job | Erzähler | open_run_duration | turn in the wildcat contract | Adventurers' Guild hall, Ashbridge | 70/56 | 9.6 s |
| 17 | nah, that closes it for now *i say, pocketing the coins* | Erzähler | open_run_duration | check the sheet before spending points | Adventurers' Guild hall, Ashbridge | 70/56 | 7.6 s |
| 18 | *i glance at the evening board and take the wolf pack cull paper* | Erzähler | open_run_duration | take a new job | Adventurers' Guild hall, Ashbridge | 70/56 | 8.8 s |
| 19 | #assign int 3 vit 2 | System (Befehl) | open_run_duration | spend free points | Adventurers' Guild hall, Ashbridge | 70/56 | 3.3 s |
| 20 | its dark, ill start for northmead in the morning *i say and head out to find an inn* | Erzähler | open_run_duration | find an inn for the night | Broken Spear | 70/57 | 8.7 s |
| 21 | just the bed and ale then *i say and pay the ten* | Engine (Menü/Rückfrage) | open_run_duration | take the cheaper bed option | Broken Spear | 70/57 | 6.6 s |
| 22 | so the lot is 15? fine, ill take it all *i say and pay the fifteen* | Erzähler | open_run_duration | book the full offer | Broken Spear | 70/57 | 9.4 s |
| 23 | #rest 600 | System (Befehl) | open_run_duration | sleep until morning | Broken Spear | 95/96 | 3.3 s |
| 24 | *i head downstairs and set out for the north gate while the city wakes* | Erzähler | open_run_duration | leave for northmead | the pastures and reed margins of Northmead | 95/96 | 30.2 s |
| 25 | *i take the bread and watch the dog from a distance, curious whats got it riled* | Erzähler | open_run_duration | investigate the reeds | the pastures and reed margins of Northmead | 95/96 | 13.7 s |
| 26 | *i walk over to the shepherd and say* something big in the reeds? | Erzähler | open_run_duration | ask the shepherd whats in the reeds | the pastures and reed margins of Northmead | 95/96 | 19.4 s |
| 27 | *i shrug and say* wanted the wolf job. but if something in the reeds is eating sheep id like a look before the wardens get here | Erzähler | open_run_duration | offer to investigate the reed bed | the pastures and reed margins of Northmead | 95/96 | 9.3 s |
| 28 | *i crouch by the print and shake my head* never seen that one before. broad pads, long stride. no wolf i know | Erzähler | open_run_duration | tell the shepherd i dont know this print | the pastures and reed margins of Northmead | 95/96 | 8.5 s |
| 29 | *i stay low by the fence and watch the swaying patch, quiet* | Erzähler | open_run_duration | observe the reed bed | the pastures and reed margins of Northmead | 95/96 | 12.4 s |
| 30 | *i step back from the fence slowly* im not poking fifty feet of reeds alone. you saw it too, thats enough witness for one morning | Erzähler | open_run_duration | back away from the reeds and wait for the wardens | the pastures and reed margins of Northmead | 95/96 | 12.2 s |
| 31 | *i take the bread and sit a while* ill be about. ill stand by the track when the wardens come, a good word does me no harm | Erzähler | open_run_duration | stay for the wardens | the pastures and reed margins of Northmead | 95/96 | 13.1 s |
| 32 | *i get up slowly, eyes on the wolves* thats them. four of the pack, on our side of the water now *i say quietly, keeping my voice level* | Erzähler | open_run_duration | ready for the wolves | the pastures and reed margins of Northmead | 95/96 | 8.6 s |
| 33 | four on open grass, counts toward the contract *i say quietly* ill take my chances. keep the dog back *i open the combat fold and target the… | Engine (Menü/Rückfrage) |  | start the fight on the big wolf | the pastures and reed margins of Northmead | 95/96 | 5.2 s |
| 34 | the biggest one *i say, pointing at it with my chin* the one leading the drift | Engine (Menü/Rückfrage) | open_run_duration | pick the biggest wolf as target | the pastures and reed margins of Northmead | 95/96 | 4.3 s |
| 35 | wolf c *i say* the big one, start it | Erzähler | open_run_duration | start the fight on the biggest wolf | the pastures and reed margins of Northmead | 56/96 | 8.9 s |
| 36 | *i jam the staff into the big ones throat* down first | Erzähler | open_run_duration | finish wolf c with the bolt | the pastures and reed margins of Northmead | 32/86 | 12.8 s |
| 37 | *i put the bolt into the smallest one* | Erzähler | open_run_duration | kill wolf b with a bolt, hp is getting dangerous | the pastures and reed margins of Northmead | 11/76 | 10.2 s |
| 38 | *i shove the bolt into the one on my arm* | Erzähler | open_run_duration | kill wolf a with the bolt | the pastures and reed margins of Northmead | 0/66 | 9.8 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 10 (notiert vor Zug 11): last refusal was a text vs hud conflict, fixed with hud_roleplay mode
- zu Zug 15 (notiert vor Zug 16): no explicit turn-in control, so i press the wildcat quest entry on the board
- zu Zug 21 (notiert vor Zug 22): the cheaper 10 option never existed, it was bed and ale only
- zu Zug 29 (notiert vor Zug 30): the watcher has not attacked anyone and the dog would not go near the prints
- zu Zug 31 (notiert vor Zug 32): the pending rest clarification seems gone; four wolves are watching the hut and sheep
- zu Zug 32 (notiert vor Zug 33): contract counts kills in his fights anywhere, so fighting here counts
- zu Zug 34 (notiert vor Zug 35): the combat fold was never opened, so the target clarify loop could not resolve
- zu Zug 35 (notiert vor Zug 36): bolt damage 33-41 at medium range while engaged should still kill the 5 hp wolf
- zu Zug 36 (notiert vor Zug 37): with 32 hp and three wolves left i may have to flee after this one

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t10 | 11 | 1 | – | nein | 1 | gewonnen, 75 XP |
| enc.t30 | 35 | 4 | – | nein | 3 | **tot** |

## Quests

- **Wildcat on the Verge — Hen Coop Killer Wanted** — active (Zug 7) → completed (Zug 16)
  - Aufgabe: Kill 1 the wildcat that has been slipping down from the hedgerows at dusk to take Marla's hens at the hedgerows and coop pens along the public roadside verge outside Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 the wildcat that has been slipping down from the hedgerows at dusk to take Marla's hens killed at the hedgerows and coop pens along the public roadside verge outside Ashbridge.
- **Cull the Northmead Wolf Pack** — active (Zug 18)
  - Aufgabe: Kill 4 wolves of the pack that has left the deep woods and started pulling down sheep on the Northmead at the pastures and reed margins of Northmead. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 wolves of the pack that has left the deep woods and started pulling down sheep on the Northmead killed at the pastures and reed margins of Northmead.

## Auffälligkeiten

- Zug 21, Nachricht 41 (planner_repaired): the planner's first answer needed a repair
- Zug 30, Nachricht 59 (planner_repaired): the planner's first answer needed a repair
- Spieler: 12× keine gültige JSON-Entscheidung (Züge 4, 5, 6, 8, 13, 14, 19, 20, 28, 29, 31, 32)
- Spieler: 1× Nachricht zu lang (Erzählung statt Spielerzug), einmal nachgefragt (Züge 30)
- Einrichtung: reload restored test chat "Avereth Live 20261211-070959Z-nu_free_m_v3" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 3, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: ambient 2, engine_owned_fact 1, world_rule 11, offer 2, regard_evidence 5, guild_payout 1, time_authority 2, thread_change 4, plan_place 1, quest_count 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 12/41 Erstantworten ungültig (29.3 %); 13 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 31 | 2 | 0.8 s | 1.3 s | 14740 | 12800 | 83 | 30 | stop 31 | 0 |
| board | 1 | 0 | 7.8 s | 7.8 s | 3341 | 3328 | 2143 | 851 | stop 1 | 0 |
| narrator | 30 | 0 | 3.2 s | 4.6 s | 13082 | 480 | 390 | 39 | stop 30 | 0 |
| extract | 30 | 0 | 2.1 s | 4.1 s | 11367 | 8960 | 320 | 148 | stop 30 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 9:00 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 13.5 s) | 0:35 min |
| 38 Züge, Spiel (Senden bis HUD nach der Extraktion) | 6:10 min — Median 8.8 s, p90 17.2 s, max 30.2 s |
| 38 Züge, Spieler-Entscheidung | 0:45 min — Median 1.0 s, 12 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 0:30 min / 0:08 min / 1:56 min / 1:31 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 10.9 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 7:17 min, 80 Züge ≈ 14:34 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 24 | – | 30.2 s | 8.8 s |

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
