# SillyTavern 1.19.1 World Info activation compared with `tools/wi_sim.mjs` (Avereth lorebook v0.14)

Sources: ST tag 1.19.1 (82b64a4) at `/tmp/claude-0/s/852638095768/scratchpad/stsrc/st119`, engine dev .286. Line numbers refer to `public/scripts/world-info.js` unless another file is named. Nothing in `/home/user/dev` or `/home/user/Claude-AI-RPG-Game` was modified; `git status` is clean in both.

## Verdict

- **The core logic matches ST for v0.14.** Key matching, order sorting with ties, constants inside the budget, and "first overflow stops the list" all behave the same.
  - Proof: a faithful port of ST's `matchKeys` gave 0 differences from `wi_sim.matchKey` on 31 v0.14-style cases.
  - The corrected simulator (with the token overhead switched off) is identical to the old one on 136 fixture × budget runs.
- **The real errors are in the scan input, the tokenizer, and features the simulator does not model.**
  - Only one changes v0.14 results today. `lorebook_audit` counts hidden `#` commands and System panels toward scan depth. Real ST does not.
  - Effect: 3 of 34 fixture generations differ (turn 3 of every test run gains "POWER — Class framework" from the greeting). The average rises from 692 to 717 tokens.

## 1. Scan buffer

- **Which messages are scanned:** `coreChat = chat.filter(x => !x.is_system || (canUseTools && Array.isArray(x.extra?.tool_invocations)))` (script.js:4496).
  - Hidden messages (`/hide`), System messages and Avereth panels (`postPanel` sets `is_system: true`, index.js:263-273; the command itself gets `is_system = true`, index.js:514) are neither scanned nor counted toward depth.
- **Scan list:** `chatForWI = coreChat.map(x => world_info_include_names ? `${x.name}: ${x.mes}` : x.mes).reverse()` (script.js:4624).
  - So the "Name: " prefix is scanned by default (`include_names` defaults to true, line 74 and default/content/settings.json:16).
  - The newest message comes first.
- **The current user message counts as depth 1.** `sendMessageAsUser` runs at script.js:4453, before coreChat is built at 4496. Depth 2 is the player's message plus the last narrator reply.
  - Regenerate deletes the old reply first (4405-4411); swipe does `coreChat.pop()` (4497-4499). Both give the same window as a normal turn.
  - On `continue`, depth 1 is the partial reply being continued.
- **Message text before the scan:**
  - Prompt regex is applied (4506). Avereth's two hide scripts are `markdownOnly` and do not apply to prompts (regex/engine.js:350-354).
  - File content and titles are appended (4507-4522).
  - Reasoning is added only if `reasoning.add_to_prompts` is on (default false, power-user.js:277).
- **Interceptors run first:** `runGenerationInterceptors(coreChat, …)` at script.js:4564 receives the same array (extensions.js:2037).
  - The Avereth interceptor sets the Lore Bridge (index.js:470).
  - It also mutates coreChat through `projectPromptHistory` (index.js:529; host.js:694-731). It removes inactive, unplayed and refused messages, and replaces a refused player phase with a fixed line. It strips tracker blocks and appends `[ENGINE: … did not reach <place> …]` marks (host.js:737-747).
  - WI therefore scans the projected history.
- **Buffer construction:**
  - Each message is trimmed (253).
  - `get()`: `MATCHER='\x01'; JOINER='\n'+MATCHER; result = MATCHER + depthBuffer.slice(startDepth, depth).join(JOINER)` (295-297).
  - `if (depth <= this.#startDepth) return ''` (281-283): depth 0 scans nothing, not even extension prompts.
  - Order after the messages: opted-in card and persona fields (299-316), then extension prompts (318-320), then the recursion buffer (skipped in the min-activations state, 322-325).
- **Extension prompts:** `for (const key of Object.keys(context.extensionPrompts)) if (…?.scan) { const prompt = await getExtensionPromptByName(key); if (prompt) buffer.addInject(prompt); }` (4719-4726).
  - `getExtensionPromptByName` has no position check; it applies the filter and `substituteParams` (script.js:3257-3275).
  - Each prompt is one element. The Bridge is `"Realm\nTown[\nSite]"` (index.js:227-230).
  - Extension prompts never count toward depth.
  - NONE is −1 (script.js:485). `getExtensionPrompt` matches the position exactly (3312), so a NONE prompt is never inserted.
  - Author's Note and the character depth prompt are scanned only if `note.allowWIScan` is on (default false; authors-note.js:300; script.js:4479/4485).
- **Card and persona fields** are scanned only through the per-entry flags (299-316). There is no global switch, and v0.14 has all six flags false.

## 2. Key matching

Decisive lines (337-366):
```js
const keyRegex = parseRegexFromString(needle); if (keyRegex) return keyRegex.test(haystack);
haystack = this.#transformString(haystack, entry); const transformedString = this.#transformString(needle, entry);
const matchWholeWords = entry.matchWholeWords ?? world_info_match_whole_words;
if (matchWholeWords) { const keyWords = transformedString.split(/\s+/);
  if (keyWords.length > 1) return haystack.includes(transformedString);
  else { const regex = new RegExp(`(?:^|\\W)(${escapeRegex(transformedString)})(?:$|\\W)`); … } }
else return haystack.includes(transformedString);
```

- **Key preparation:** keys pass through `substituteParams(key)` and `.trim()`; empty keys are skipped (4914-4917).
- **Case:** `entry.caseSensitive ?? world_info_case_sensitive`; otherwise both sides are lower-cased (269-270).
- **Regex keys** are `/…/flags` (2901-2926). They test the raw text, so they are case-sensitive unless the `i` flag is set.
- **Word boundaries:** the regex has no flags, so `\W` is ASCII-only `[^A-Za-z0-9_]`. Hyphens and apostrophes in the text count as boundaries; inside a key they are literal. Underscore is a word character.
- **Single-token keys need an exact form:**
  - "soul-return" matches "the soul-return rite" but not "soul-returns" or "soul return".
  - "will-o'-the-wisp" does not match "will-o'-the-wisps" or the curly "will-o’-the-wisp".
  - "A-rank" does not match "A-ranked"; "high-rank" does not match "high-ranking".
- **Keys with a space are plain substrings with no boundaries:**
  - "Adventurers' Guild" matches "Adventurers' Guildhall".
  - It does not match a curly ’ (U+2019), a double space or a line break between the words.
  - "Dungeon level" matches "Dungeon levels"; "new town" matches "renew town"; "far ocean" matches "afar oceans".
- **No plural handling:** temple/temples, priest/priests, guards/guard, rumor/rumors and loot/looted do not match each other.
- **Secondary keys** apply only if `entry.selective && keysecondary.length` (4924-4928). The logic codes are AND_ANY 0, NOT_ALL 1, NOT_ANY 2 and AND_ALL 3 (33-38, 4943-4978). v0.14 has `selective: false` and no secondary keys.
- **Side finding (a lorebook issue, not a simulator issue):** the single-word key `court` (entry 6, "WORLD — Law, authority, jurisdiction") matches the Bridge text "Verdant Fang Court". In that realm the Law entry is active every turn (checked with the simulator). `law` also matches "Domain Law".

## 3. Ordering and budget

- **Sorting:** `sortFn = (a,b) => b.order - a.order` (88). Array sort is stable, so ties keep the book's `Object.keys` order (ascending numeric uid).
  - With `character_first`, all Character Lore entries come before global ones regardless of order (4612-4613). Chat lore, then persona lore, come before both (4625).
  - Within one scan loop: sticky entries first, then the sorted index (4995-5003).
- **Budget:** `budget = Math.round(world_info_budget * maxContext / 100) || 1; if (world_info_budget_cap > 0 && budget > world_info_budget_cap) budget = world_info_budget_cap` (4736-4741).
  - The smaller of the percentage and the cap wins.
  - `maxContext = getMaxPromptTokens()` is context minus response length (script.js:4560, 5981-5987, 5966-5974).
  - The presets use 131072 context and 4096 response. 25 % gives 31744, so the 1,800 cap applies.
  - The percentage only wins when context minus response is below 7,200 (at 25 %). A budget value above 100 is reset to 25 (946-948).
- **Overflow (5017-5073):**
```js
if (token_budget_overflowed && !entry.ignoreBudget) { if (ignoresBudget > 0) continue; break; }
… newContent += `${entry.content}\n`;
if (!entry.ignoreBudget && (textToScanTokens + (await getTokenCountAsync(newContent))) >= budget) { … token_budget_overflowed = true; continue; }
```
  - The overflowing entry is dropped. Every later entry is dropped too, except `ignoreBudget` entries. There is no gap filling.
  - Constants sit in the same sorted list and are budgeted like other entries. v0.14's constants (310/305) come first.
- **`textToScanTokens` quirk:** it is `getTokenCountAsync(allActivatedText)`, computed once per loop (5010). `allActivatedText` only grows with recursion-eligible content, and only when another loop follows (5136-5144). So `preventRecursion` content from earlier loops is not charged to later loops.
- **Tokenizer:** `getTokenCountAsync`, with `main_api === 'openai'`, ignores the UI tokenizer setting and calls `counterWrapperOpenAIAsync` (tokenizers.js:443-459). That calls `countTokensOpenAIAsync({content}, true)` (564-566), which posts to `/api/tokenizers/openai/count?model=getTokenizerModel()`.
  - For OpenRouter and Z.AI the client falls through to `'gpt-3.5-turbo'` (tokenizers.js:788-789), provided the OpenRouter model entry names no mapped tokenizer. This is assumed for GLM and not checked offline.
  - For Custom, the client sends `custom_model` (754-756), and the server falls back to `'gpt-3.5-turbo'` for a GLM name (endpoints/tokenizers.js:525-526).
  - Either way the count is tiktoken **cl100k_base**.
  - The server adds 3 tokens per message plus 3 padding (998-1017), and `full=true` skips the −2 (tokenizers.js:884). Net: **+6 tokens on every non-empty count**; an empty string counts 0 (444-446).
  - In cl100k tokens, an entry is kept while the cumulative content plus newlines is at most 1,793.
- **Overflow alert:** a toast only (5064-5066).

## 4. Recursion

- A recursion loop runs only if `world_info_recursive && !token_budget_overflowed && successfulNewEntriesForRecursion.length` (5097).
  - Eligible entries are those not dropped by probability and without `preventRecursion` (5079-5080).
  - Their contents are joined with `\n` into one recursion-buffer element per loop (5139-5143).
- `excludeRecursion` applies only in a recursion loop and only with the global switch on (4870).
- `delayUntilRecursion` uses delay levels (4754-4762, 4860-4868, 5129-5133).
- Max steps: `if (world_info_max_recursion_steps && world_info_max_recursion_steps <= count) break` (4768). The default 0 means unlimited.
- **v0.14:** every entry has `preventRecursion: true` and `delayUntilRecursion` is 0, so no recursion loop ever runs. The Recursive setting has no effect.

## 5. Other mechanisms, checked against v0.14 field values

- **Min activations (5110-5126):** if not satisfied, the scan depth goes up by one while `!(depth_max > 0 && depth > depth_max) && depth <= chat.length`. These loops do not use the recursion buffer.
  - Constants count toward the minimum. With 2 constants, a setting of 2 or less does nothing.
  - At 3 or more, extra loops scan deeper. Because `allActivatedText` stays empty, **each extra loop gets the full budget again, so the cap can be exceeded.** I reproduced this in `sanity.mjs`.
- **No-ops for v0.14:**

| Mechanism | Source | v0.14 value |
|---|---|---|
| Inclusion groups | 5388-5475 | `group: ""` |
| Group scoring | 5292-5328 | `useGroupScoring: false` |
| Probability | 5028-5055 | 100 |
| Sticky, cooldown, delay | 604-688, 4845-4857, 668 | null |
| Generation-type triggers | 4807-4813; script.js:4633 | `[]` |
| Character filter | 4816-4843 | absent |
| Decorators `@@activate` / `@@dont_activate` | 4652-4698, 4875-4884 | no content starts with `@@` |
| Vectors | vectors/index.js:117-119, 1624, 1659 | `vectorized: false`, vector WI off by default |
| Forced activation by other extensions | 1020-1029, 4886-4890 | none |

- **What actually matters for v0.14:** keys, order, constant, `scanDepth: null`, `caseSensitive: false`, `matchWholeWords: true`, and position 0.

## 6. Insertion

- `[...allActivatedEntries.values()].sort(sortFn).forEach(… case before: WIBeforeEntries.unshift(content))` (5203-5214), then `WIBeforeEntries.join('\n')` (5265).
  - Result: **ascending order** (lowest order at the top, the two constants last). Among ties the later-activated entry, i.e. the higher uid, comes first.
  - Example, v3 turn 8: Currency 210, Generation 284, Contract boards 286, Ashbridge 295, Duskreach 300, Canon 305, Core 310.
- For position 0, `depth` and `role` are not used; they only apply at depth position 4 (5204, 5235-5246).
- WORLD_INFO regex placement is applied to content (5205); Avereth has no such script. Empty content is skipped.
- The block becomes one system message: `formatWorldInfo(worldInfoBefore)` (openai.js:1376, 789-801). The presets use `wi_format: '{0}'` and the order main → worldInfoBefore → charDescription.

## 7. Global defaults

| Setting | Module default (69-82) | Fresh install (default/content/settings.json:14-22) |
|---|---|---|
| Scan depth | 2 | 2 |
| Min activations / depth max | 0 / 0 | (absent, so 0) |
| Budget % | 25 | 25 |
| Budget cap | 0 | 0 |
| Include names | true | true |
| Recursive | false | **true** |
| Max recursion steps | 0 | (absent, so 0) |
| Case-sensitive | false | false |
| Match whole words | false | **true** |
| Overflow alert | false | false |
| Character strategy | 1 (character_first) | 1 |
| Group scoring | false | (absent, so false) |

## 8. Per-entry null means "use the global setting"

- `entry.scanDepth ?? this.getDepth()` (280), `entry.caseSensitive ?? world_info_case_sensitive` (269), `entry.matchWholeWords ?? world_info_match_whole_words` (347), `useGroupScoring ?? world_info_use_group_scoring` (5313).
- The editor's "use global" choice writes null (3236, 3720); null is also the field default (4112-4115).
- **v0.14:** `scanDepth` is null, so the global Scan Depth applies. `caseSensitive: false` and `matchWholeWords: true` are explicit, so **the global "Case-sensitive" and "Match whole words" switches have no effect on this book.**

## Discrepancies between `wi_sim.mjs` / `lorebook_audit.mjs` and ST 1.19.1

| # | Discrepancy (file:line) | ST behaviour | Effect on v0.14 | Severity |
|---|---|---|---|---|
| D1 | `lorebook_audit.mjs:28-29` keeps `#` commands and System panels in the chat; `wi_sim` has no `is_system` concept (`wi_sim.mjs:41`) | Filtered out of coreChat and not counted toward depth (script.js:4496) | **Changes activations:** 3/34 fixture generations (turn 3 of v2, v3, v4). Real ST scans the greeting ("Choose your Base Class"), so Class framework (≈287 est. tokens) is active. Average 692 → 717 | **Medium** (high for live corpora with panels or notices) |
| D2 | No "Name: " prefix (`wi_sim.mjs:41-42`) | Prefix included by default (script.js:4624) | None with persona Alaric and card Avereth (tools/st_live/setup.mjs:22,46): only the constant `Avereth` key is hit | Low now; any future key equal to a name fires every turn |
| D3 | The audit and any corpus built from raw chats skip the interceptor's `projectPromptHistory` (host.js:694-731) | WI scans the projected coreChat: messages removed, refused phase replaced, `[ENGINE: … did not reach <place>]` marks appended | None in the V3 fixtures (processReply already strips trackers; I verified 0 tracker tags remain). Unquantified for V4 live chats: marks name places, so realm and town entries can fire | Medium for V4 corpora |
| D4 | `tokens = ceil(len/4.3)` and no overhead (`wi_sim.mjs:15,69`) | cl100k ("gpt-3.5-turbo") plus 6 | No change in fixtures (max 1725 < 1794). Only borderline budget cuts can flip (LOREBOOK.md: 16 cuts in live chats; once the real tokenizer kept one entry more, LOREBOOK.md:70) | Medium for cut statistics, low for activation sets |
| D5 | `maxSteps = 2` default (`wi_sim.mjs:40`) | 0 = unlimited (82, 4768) | None (no recursion possible) | Low |
| D6 | Charges all earlier kept text to later loops (`wi_sim.mjs:69,73`) | Charges only recursion-eligible text (5010, 5143) | None with a single loop | Low |
| D7 | Min activations not modelled | 5110-5126 | None at the recommended 0; at 3 or more ST scans deeper and can exceed the cap | Low (setting-dependent) |
| D8 | Per-entry or global case, whole-words and scanDepth, regex keys, secondary keys, probability, groups, triggers, decorators, delay, delayUntilRecursion, ignoreBudget and card fields are all missing; case-insensitive whole-word matching is hard-coded (`wi_sim.mjs:18-24`) | See sections 2-5 | None for v0.14 (all no-op values) | **High if v0.15 uses any of them** |
| D9 | Depth 0: `messages.slice(-0)` scans the whole chat | Scans nothing, not even extension prompts (281-283) | Unused | Low |
| D10 | Bridge keys passed as separate elements | One element joined by `\n` | None (`\n` is \W and no key spans lines) | None |
| D11 | Messages not trimmed | `.trim()` (253) | None | None |
| D12 | Returned `tokens` is the sum of per-entry estimates | Budget uses the cumulative content plus 6; the prompt block is contents joined by `\n` | Reporting only | Low |
| D13 | Only `normal` turns modelled | `continue` scans the partial reply | Low | Low |
| D14 | No final prompt order | Ascending order, ties by higher uid first | Matters for prompt-cache and docs only | Low |
| D15 | Audit comment (`lorebook_audit.mjs:2-3`) says "replies with their Megumin tracker blocks" | processReply already strips them | Comment only | Nit |

Behaviour that matches ST: whole-word regex and substring rules, lower-casing, trim, order sort and ties, constants budgeted in order, the `>=` comparison, stop at first overflow, the `excludeRecursion` and `preventRecursion` semantics, and the recursion stop conditions.

## Proposed corrections

**`tools/wi_sim.mjs`** (full replacement; backward compatible API: `tokens`, `matchKey(text, key)`, `loadLorebook`, `lorebookEntries`, `activate`):

- New `matchKey(haystack, key, entry, globals)`:
  - `/re/flags` keys run against the raw text.
  - Case and whole-words use `entry.X ?? globals.X`.
  - Keys containing whitespace are substrings, otherwise the `(?:^|\W)…(?:$|\W)` regex with ST's escapeRegex.
- `activate(entries, messages, { depth=2, recursive=false, maxSteps=0, budget=1800, inject=[], includeNames=true, caseSensitive=false, matchWholeWords=true, useGroupScoring=false, minActivations=0, minActivationsDepthMax=0, trigger='normal', globalScanData={}, countTokens=tokens, overhead=6, rng=null })`.
  - `messages` may be strings or `{name, mes, is_system}`; `is_system` messages are dropped and names prefixed.
  - Messages are trimmed; depth ≤ 0 gives empty scan text.
  - `scanText` is ST's `get()`: per-entry `scanDepth`, card fields, injects, recursion buffer except in the min-activations state.
  - Also added: secondary-key logic, triggers, the delay effect, delayUntilRecursion levels, decorators (parsed in `lorebookEntries`), inclusion groups (groupOverride, weighted roll, scoring), probability (`rng=null` means every roll passes), ignoreBudget, ST's `allActivatedText` budget semantics, and min activations.
- Core budget lines:
```js
const count = (s) => (s ? countTokens(s) + overhead : 0);           // tokenizers.js:444, 564; endpoints/tokenizers.js:998-1017
const before = count(activatedText);                                 // only recursion-eligible text (5010, 5143)
if (overflow && !x.e.ignoreBudget) { cut.push(x); if (ignoring > 0) continue; /* rest cut */ break; }
added += `${x.e.content}\n`;
if (!x.e.ignoreBudget && before + count(added) >= budget) { overflow = true; cut.push(x); continue; }
```
- New helper `stBudget({percent, maxPromptTokens, cap})`. New outputs: `budgetTokens` (ST's measure), `before`/`after` (prompt text in ST order), `loops`.
- **Verification:**
  - Identical to the old simulator on 136 fixture × budget (1800/1200/900/700) runs with `overhead: 0`; `overhead: 6` changed nothing there.
  - `tests/unit/lorebook.test.js` and `tests/v4/board_1021.test.js` passed 9/9 in a scratch copy with both corrected files (the copy is deleted).
  - `sanity.mjs` checks secondary keys, regex/case, depth 0, system skip, name prefix, tie order, the min-activations over-cap case and `stBudget` (1800; 1024 for 8192/4096).

**`tools/lorebook_audit.mjs`** (diff in `lorebook_audit.diff`):
```js
export const NAMES = { user: 'Alaric', char: 'Avereth', system: 'Avereth System' };   // tools/st_live/setup.mjs
const msg = (mes, user=false) => (user ? { name: NAMES.user, is_user: true, is_system: false, mes, extra: {} } : { name: NAMES.char, … });
const system = gen.action === 'panels';
if (system) chat.at(-1).is_system = true;                        // index.js:514
out.push({ input: t.input, messages: chat.map(({ name, mes, is_system }) => ({ name, mes, is_system })), keys: gen.loreKeys || [], system });
chat.push(system ? { ...msg(t.reply), name: NAMES.system, is_system: true } : msg(t.reply));   // postPanel: is_system
… activate(entries, w.messages, { depth, budget, inject: [w.keys.join('\n')] })
```
Corrected audit output: 363–1725 tokens, average 717 (was 692).

**For V4 corpora (D3):** build the scan chat as ST does. Shallow-copy the `!is_system` messages, call `projectPromptHistory(copy, { keepTurns: settings.historyTurns, currentInput })` from src/host.js, then pass the result to `activate`.

**Doc corrections for LOREBOOK.md's setup table:**
- "Match whole words", "Case-sensitive" and "Recursive Scan" have no effect for v0.14.
- "Context %" is uncritical only while (context − response) × % ≥ 1,800.
- Add "Include Names: on (default)" and "Min Activations: 0 (2 or less is harmless; 3 or more scans deeper and can exceed the cap)".

## Token estimate (chars/4.3) vs ST's WI tokenizer

- ST decides the budget in **cl100k_base tokens plus 6**, counted over the cumulative content of the loop, each entry followed by `\n`. The UI Tokenizer setting does not matter for Chat Completion.
- chars/4.3 is the engine's GLM estimate; actual prompt cost is in GLM's own tokens. These are two different measures and should be kept separate: cl100k for budget decisions, GLM for prompt cost.
- An exact cl100k calibration was not possible: no tiktoken package exists on disk and network access was not allowed.
- To calibrate: in the isolated ST instance (local, no provider cost), POST `[{"content": <entry content>}]` to `/api/tokenizers/openai/count?model=gpt-3.5-turbo`. Or add js-tiktoken and pass `countTokens` to `activate`.
- Until then, treat any turn whose estimate is within about ±5 % of 1,794 as undecided.

Files are in `/tmp/claude-0/s/852638095768/scratchpad/research/` (the `corpus` folder there is not mine):
- wi_sim.corrected.mjs
- wi_sim.diff
- lorebook_audit.corrected.mjs
- lorebook_audit.diff
- match_check.mjs
- faithful_audit.mjs
- cmp_old_new.mjs
- sanity.mjs
