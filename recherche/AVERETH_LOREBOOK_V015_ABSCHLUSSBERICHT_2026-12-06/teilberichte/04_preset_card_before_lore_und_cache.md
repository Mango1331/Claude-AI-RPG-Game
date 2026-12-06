# Preset variant "Avereth Narrator V4 - Card before Lore" vs. default "Avereth Narrator V4": prompt stability and provider prompt-cache benefit

**Recommendation: keep the default preset, "Avereth Narrator V4".** On the route the user plays on now (Featherless, subscription, GLM-5.3-Flash), prompt caching gives zero benefit with either preset. Switching still carries a quality risk and would overwrite the user's profile settings. The variant only matters on a route where caching demonstrably works, and even then it should be measured first under ENT-257.

## 1. What differs between the presets

- **V4 vs. Card before Lore.** `diff` shows only four changed lines (presets/…Card before Lore.json:137/141 and :190/194). The entries `worldInfoBefore` and `charDescription` swap places in both `prompt_order` blocks (character_id 100000 and 100001). Everything else is byte-identical, including file size (10001 bytes):
  - prompts and sampler values: temp 0.9, top_p 0.95, 131072 context, 4096 output tokens, `stream_openai:false`, `squash_system_messages:false`, `wi_format:'{0}'`.
- **Order of the default preset:** main → worldInfoBefore → charDescription → charPersonality → scenario → worldInfoAfter → personaDescription → (nsfw and enhanceDefinitions are disabled) → dialogueExamples → chatHistory → jailbreak.
- **The old "Avereth Narrator.json"** has the same order as V4, but it is a V3-era preset:
  - its style prompt is 1,921 characters (no line about familiar vocabulary);
  - its post-history instruction demands an `<avereth>{…}</avereth>` fact report.
  - That contradicts the prose-only V4 narrator, whose instruction says "No <avereth> block". It is still used only by `tools/narrator_ab.mjs:30`, `tests/unit/narrator_ab.test.js:210` and `tools/st_live/setup.mjs:37`. It is not a candidate.
- **Origin of the variant:** commit c15c0de5 (19.11.2026, build .203 optimization suite). It added the preset, `tools/st_live/prompt_prefix_smoke.mjs`, `prefix_tokens.py`, the `prompt_prefix` mode in `isolated.mjs:69`, and the hook in `run_c.mjs:719-723`.

## 2. Resulting message order in ST 1.19.1 (from source)

How SillyTavern builds the request:
- `openai.js:1376-1378`: World Info (before) and the character description each become their own `role:'system'` prompt. `formatWorldInfo` (`:789-801`) with `'{0}'` passes the World Info through unchanged.
- `PromptManager.js:1516-1541` (`getPromptCollection`): the order comes from the active `prompt_order`, enabled entries only.
- `openai.js:1187-1218` (`populateChatCompletion`): each prompt goes into its own MessageCollection at `prompts.index(source)`. The call order in the code therefore does not matter; `prompt_order` alone decides.
- `ChatCompletion.add` (`:3998-4011`) and `getChat` (`:4120ff`) flatten the collections in order and drop empty messages.
- Squashing system messages only happens if `squash_system_messages` is on (`:1608`); it is off in both presets.
- World Info sorting (`world-info.js:88`, `:5203`, `:5214`, `:5265`): entries are sorted by `order` descending and inserted with `unshift`, so the block ends up in **ascending order**:
  - volatile keyword entries come first (order 175–290);
  - then the town seed (295) and the realm entry (300);
  - **CORE Canon (305) and CORE Identity (310) come last**.
- The engine block is set with IN_CHAT, depth 0, role system (`index.js:221-224`, `DEFAULTS.depth:0` at `index.js:47`). `doChatInject` (`script.js:5628-5676`) puts it after the last chat message.
- Chat history is a sliding window of the last 4 player turns (`index.js:529` → `src/host.js:724-729`).

Resulting order. The default V4 order is confirmed in the user's own log, `testrun_10b/user-20261203-033638-284/originals/st_log_01.txt:58ff`:

| # | Default V4 | Card before Lore |
|---|---|---|
| 0 | system: style (2,209 chars, ≈480 tokens) | system: style |
| 1 | **system: World Info block** (≈2–7.5k chars; LOREBOOK.md gives 363–1,712 tokens, mean 839) | **system: narrator contract** (≈39k chars, ≈8.0–8.1k tokens) |
| 2 | **system: narrator contract** (a separate system message) | **system: World Info block** |
| 3 | system: persona (≈286 chars) | system: persona |
| 4…n-2 | chat history, 4-turn window | same |
| n-1 | system: [AVERETH ENGINE] block | same |
| n | system: "OUTPUT FORMAT (final instruction)…" (599 chars) | same |

- Empty markers are dropped: charPersonality, scenario, worldInfoAfter and dialogueExamples.
- `custom_prompt_post_processing` (merge/semi/strict, `src/prompt-converters.js:85ff`) would at most merge neighbouring messages. The order and the point where requests start to differ stay the same.

## 3. Does a changing World Info block break a prefix cache?

Yes. Featherless, OpenRouter providers such as Wafer and Z.ai, DeepSeek-style caches and vLLM APC all reuse only an exact token prefix. The contract's cached state depends on every token before it, so any change in the World Info block invalidates the contract too, even though the contract text is identical.

Stable prefix between consecutive narrator calls:

| Situation | Default V4 | Card before Lore |
|---|---|---|
| World Info changed | style only, ≈2.2k chars ≈ **490 tokens** (the smoke measured 491) | style + contract, ≈41.3k chars ≈ **8.6k tokens** (the smoke measured 8,241 on .203; the contract has since grown from 37.3k to about 39k chars) |
| World Info unchanged | up to the start of the chat history, ≈42–48k chars ≈ 9–10k tokens (≈75% of the prompt) | same |
| Upper bound in both | the 4-turn window moves every turn, so nothing beyond the start of the history is reused (except identical swipes or regenerations) | same |

How lorebook switching affects this:
- Volatile entries have the lowest `order`, so they sit at the start of the World Info block. The point where two requests differ is therefore almost always the start of that block.
- Through the Lore Bridge (`index.js:226-230`, `src/context.js:1506-1516`), the realm, town and site entries stay stable while the player does not move. The Guild entry #26 fires in every guild-hall scene.
- More lorebook content in future (Fachplan I, v0.15 culture cards) would widen the gap between the variants. It does not change the decision.

My own recount of the user's real narrator requests is in the scratch script `/tmp/claude-0/s/852638095768/scratchpad/research/narrator_prefix.py`, with output in `out_all.json` in the same folder. It is character-based; my estimate is ≈4.6–4.7 characters per token, from `prompt_tokens`:
- Across the 52 pairs of consecutive narrator calls in runs .283a, .283b and .284, World Info changed in 37 (≈71%).
- The common prefix was **25.3% of narrator input in the default order and 71.5% when swapped**.
- For User23 alone it was 28.3% → 71.6%, which matches the GPT-283 report: `AVERETH_283_PERFORMANCE_VERTIEFUNG_GPT.md:87-88` gives 28.31% → 71.58% between neighbouring calls and 3.72% → 68.91% across all calls.
- Earlier, for User05, the swap added 7,687 tokens to the common prefix in 9 of 18 pairs (`AVERETH_203_PERFORMANCE_EFFIZIENZ_UNABHAENGIGE_RECHERCHE_2026-11-19.md:15, 96-106`).

## 4. Tooling and docs behind the variant

- **`prompt_prefix_smoke.mjs`:**
  - :17-23 asserts that the card sits directly after the lore in the *active* order, then swaps them;
  - :27 asserts that the variant equals the default except for `prompt_order` (this ties the two files together);
  - :30-50 runs two topics × short/long input at 32K context;
  - :57-61 checks that the requests are identical once the swap is undone;
  - :65-71 counts GLM tokens and asserts only that the variant's prefix is longer than the default's.
  - `prefix_tokens.py:19-20` needs a pinned GLM tokenizer and template (not available here; `tokenizers` is not installed).
  - Last recorded runs: 28/28 in `abnahme_271/E0_ST_1191.md:60` (also on ST 1.19.1), `M2_ABNAHME_272:65`, `M3_ABNAHME_273:72`, `M4_ABNAHME_274:65`, `AVERETH_275_…:152`. I found no run after .275.
- **`AVERETH_203_OPTIMIERUNGSSUITE_2026-11-19.md` §3 (:58-67, table :202):** 491 → 8,241 shared tokens and identical request lengths. Cache hits, timing and quality were left open.
- **`docs/LOREBOOK.md:287-289`:** "Bekannt, nicht geändert: Prompt-Cache" (known, not changed); moving the entries would need its own measurement.
- **Fachplan I:** `03_KULTUR_UND_LOREBOOK.md:39` and main document :161 refer the choice to ENT-257.
- **Fachplan F:** :89 (ENT-257), :100 (ENT-272), :713-717; `belege/04…:314`.
- **Register:** ENT-257 (`REGISTER.md:4853`): compare a cache-capable route in a controlled way; paid measurement only with a separate budget approval. ENT-272 (:4988): judge caching only by measured cost, time and quality.

## 5. Previous cache measurements

- **User04, Featherless with a billed `usage.cost` field (PAYG):** 18/18 narrator calls with unchanged lore had cache hits; **0/19 with changed lore**. No faster median for the narrator phase (14.7 s vs 13.5 s). Source: `…UNABHAENGIGE_RECHERCHE…:108-112`.
  - This fits the Featherless threshold of about 1,000 tokens (Claude-283 §11.2): the ≈490-token prefix in the default order is below it.
- **User05 and later, Featherless with no cost field (apparently the subscription):** 0 cached tokens.
- **.203 natural A/B, Featherless:** 86/86 calls with 0 cached tokens (`AVERETH_203_NATUERLICHER_FEATHERLESS_AB_2026-11-19.md:134-148, 156`).
  - Card before Lore over 3 pairs: identical input lengths, 0/0 cached, physical time 58.37 s vs 92.83 s, first sentence earlier in only 1 of 3.
  - Verdict: "Originalpreset beibehalten" (keep the original preset), confirmed by `GEGENREVIEW_203_NATUERLICHER…:33`.
- **User23 (.283):** 0 cached in all 48 calls (`AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE.md:52, 102, 116, 720`).
- **My recount of all user logs .276–.284:** 94 of 94 narrator calls that have a usage block report `cached_tokens: 0`.
  - In .276/.277 there was **no World Info at all** in the narrator prompt: the contract came straight after the style prompt, and the engine block had a `LORE:` section instead. That is a stable prefix of about 40k characters, and it still got 0 cached tokens. This is a natural control: on the user's route there is no cache regardless of order.
- **.282 OpenRouter/Wafer runner series, default preset** (`AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md:28, 33, 260-263`):
  - cached share of input: narrator 44.77% (3,324,672 of 7,426,683), extractor 80.14%, planner 86.14%;
  - narrator median 3.8 s;
  - **cache reads cost 0.041 USD/M against 0.042 USD/M for input**, so the money saving is close to zero.
  - The Claude-283 report states that output dominates timing (R² 0.81) and caching only shortens prefill.

## 6. Which preset does the user use?

- The user's own ST 1.19.1 logs from .283 (two runs, 02.12.) and .284 (03.12.) show style (2,211 chars, including the V4 vocabulary line) → World Info → contract revision 4.3.0-c.6.6.282 → persona → history → engine block → V4 output instruction (599 chars). That is **"Avereth Narrator V4" in its default order**. The lorebook content matches v0.14 (for example "three-class rules").
- The route is `zai-org/GLM-5.3-Flash` with fingerprint `fp1-nst-nes`, the same fingerprint the earlier research recorded for its Featherless runs; streaming is off.
- I found no trace of the Card before Lore variant in any user log. All runner series report "Preset: Avereth Narrator V4 (from this build)".
- Caveat: the global extension Megumin-Suite is loaded in the user's ST (extension list in the log). The requests contain no foreign prompts, though.

## 7. Risks of switching

1. **Model attention.** World Info moves behind the 8k-token contract and closer to the history. Its "[CANON]", "GENERATION DIRECTION" and "GENERATION FLAVOR" text gains recency, and the CORE Canon and Identity entries become the last text before the persona and history.
   - CORE Canon declares itself subordinate to engine state, and the contract has no positional references (no "above/below"; line 290 says "Core/Content/Lore … are canon").
   - The only qualitative evidence is anecdotal: in .203 the variant invented fees and "today's postings" that the game state did not support, while the original invented a labelled compartment. With n=3 no direction can be concluded.
   - The engine block and output instruction stay last in both variants.
   - Minor plus: the style prompt already names the sources as "contract, the lore and the [AVERETH ENGINE] block", which is the variant's order.
2. **Tests and tools pin the default:**
   - `tests/v4/planner_c2.test.js:402`, `tests/live_runner/preflight.test.js:30`, `tests/live_runner/live_runner.test.js:209-212`;
   - `tools/st_live/run_v4.mjs:40`, `run_c.mjs:76, 130, 152`, `run_greeting.mjs:40`, `live/selftest.mjs:35-45`, `live/import_profile.mjs:201`;
   - `prompt_prefix_smoke.mjs:21` fails if the variant becomes the active ST order, and `:27` breaks if the files drift apart;
   - `board159_smoke.mjs:75-80` uses the variant's order for its "slot" arm.
3. **Importing the preset file overwrites the whole profile.** `openai.js:305, 376-378` (`settingsToUpdate`) include `stream_openai`, `prompts` and `prompt_order`, so streaming (recommended since .203), the token cap and any temperature change would be reset. The cheaper way to switch is to drag "Char Description" above "World Info (before)" in the Prompt Manager.
4. **Benefit is small even on a cache-capable route.** Each turn where World Info changes adds about 8.1k cacheable tokens, roughly +25 percentage points of narrator input (about 45% → 70% on a Wafer-like route).
   - At Wafer prices that is effectively 0 USD.
   - At a typical 0.1–0.2× cache-read price it is about 0.0002 USD per narrator call.
   - Time is saved only in prefill (well under a second, not measured).

## 8. Recommendation (I changed nothing)

- **Current route (Featherless subscription): keep "Avereth Narrator V4".** There is zero cache benefit (94 of 94 calls show 0, including the run with a stable prefix of about 40k characters), and switching only adds quality and profile risk. Leave the variant as a documented experiment and keep it in sync with V4 (the smoke enforces this).
- **Consider switching only if all of these hold:**
  - the user moves to a route with cache hits shown in `cached_tokens` (OpenRouter with a pinned provider, Z.ai direct, DeepSeek-style, or Featherless PAYG);
  - money or time to first sentence actually matters on that route;
  - an ENT-257 A/B passes, with budget approval:
    - same saved state, model, provider and parameters; alternate A/B and B/A order; no warm-up calls;
    - log `cached_tokens`, time to first sentence and total time per call;
    - blind quality review of fixed scenes: NPC and place canon, invention limits, player agency, and following engine state.
  - Accept only if:
    - the cached share of narrator input rises clearly (target ≥65%);
    - there is no quality regression;
    - time or cost gain is noticeable.
  - If accepted, switch by reordering in the Prompt Manager rather than importing the file. Update the pinned tests and tools only as a deliberate default change.
- **Do not use the old "Avereth Narrator.json"** with the V4 runtime.

Scratch files written (nothing else was modified):
- `/tmp/claude-0/s/852638095768/scratchpad/research/narrator_prefix.py`
- `/tmp/claude-0/s/852638095768/scratchpad/research/out_all.json`
- `/tmp/claude-0/s/852638095768/scratchpad/research/out.json` (earlier run)
- `/tmp/claude-0/s/852638095768/scratchpad/research/logs.txt`