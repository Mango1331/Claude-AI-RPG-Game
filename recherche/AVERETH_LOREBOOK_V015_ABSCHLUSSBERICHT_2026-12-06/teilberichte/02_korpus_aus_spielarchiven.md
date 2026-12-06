# Report: corpus of play archives for measuring lorebook activation (v0.14 baseline)

## 0. Key findings

1. **What ST actually scans is not the raw `mes`.** In `Generate()`, ST builds `coreChat = chat.filter(x => !x.is_system …)` (st119 `public/script.js:4496`). It then runs the generate interceptors on `coreChat` in place (`:4564`) and only after that builds `chatForWI` (`:4624`, `${name}: ${mes}` when `world_info_include_names`).
   - Avereth's interceptor calls `projectPromptHistory(chat, {keepTurns: historyTurns(default 4)})` at `index.js:529` (defined in `src/host.js:694-731`).
   - That function removes inactive, unplayed and refused rows, strips retired tracker blocks, and keeps only the last 4 player turns.
   - It also appends `\n\n[ENGINE: in this reply Alaric did not reach …]` to replies whose arrival was refused (`historyMark`, `src/host.js:737`).
   - So the scan text differs from the chat.jsonl `mes` in 270 of the 2,646 corpus generations (for example U24 turn 27, msg 60).
   - I reproduced the projection with the product function. It equals the user/assistant history of the captured request in **2,646/2,646** generations: same count, last 4 messages byte-identical after CRLF→LF and strip. The corpus therefore stores the projected text in `mes` and adds `storedMes` where it differs.
2. **Lore Bridge keys can be recomputed exactly.**
   - The call chain is `turnBlock(chat,u)` → `foldChat(chat,u+1)` → `loreKeys(state,content)` (`src/v4/runtime.js:1038-1042`, `src/host.js:318/331`, `src/context.js:1506-1517`; `setLoreKeys` at `index.js:227/470`).
   - `loreKeys` has not changed since c.6.6.23 (commit `00273635`, 2026-10-20). I folded each chat with the read-only .286 code.
   - Each result was checked against the engine-block header of the request the run actually sent. That header is built from the same scene node and realm (`src/context.js:1024`). The check: header line 2 is `| <place>, <realm> |` and the WHERE line has `(<town>)`.
   - Strict match in **2,646/2,646** generations. The incremental fold also equals a full fold in 364/364 rows (`verify_incremental.mjs`, 3 runs). **No approximation needed.**
3. **The actual World Info is captured as a separate system message** (all v0.14 entries are position 0, i.e. worldInfoBefore; format `{0}`; entries joined by `\n`, ascending order).
   - It sits at request message index 1, right after the STYLE main prompt, in every run that has it.
   - In all **2,583** generations that have it, the text is exactly the `\n`-join of current v0.14 entry contents (`exactJoinV014`). This includes the .282 wording of entries #47–49.
4. **No `[WI]` debug output in any ST log.** `[WI]` is `console.debug` in the browser (`world-info.js:4713`), and every server log has 0 `[WI]` lines. What the server log does contain is `Chat Completion request: {…}` and `…response: {…}` printed by `util.inspect`, because these runs used `stream:false`. No truncation (`… more characters`) occurs anywhere.
5. **Lorebook linked to the card only from User23 (.283) onward.**
   - Personal runs U17-.263 to U22-.277 contain 0 narrator requests with lorebook text. The narrator prompt there is [STYLE, contract, persona, `[Start a new Chat]`, history, engine block, OUTPUT FORMAT].
   - Every AI run of .282, .284 and .285 has WI in 100% of its narrator requests.
6. **No realm change anywhere.** I folded every archived V4 chat: all personal runs, the openrouter-20261127/28 series, the ABC/ABC2/OPT/NAT282 runs and archiv/user-*. Each one stays in a single realm. Realm changes between Valedorn, Caelreth and Duskreach cannot be covered from archives and need synthetic probes.
7. `durchschnittsmessungen/` contains only Markdown (no data). `archiv/` holds older builds (.155–.204, Nov 4–21).

## 1. Ranked runs (paths relative to `/home/user/Claude-AI-RPG-Game/testrun_10b/`)

All runs are runtime `v4` (from `campaign.started.d.runtime`).

| # | Corpus id | Source | Build / ST / date | Gens (with WI) | Coverage (sceneClass; flags) |
|---|---|---|---|---|---|
| 1 | U25-284 | `user-20261203-033638-284/originals/{chat.jsonl, st_log_01.txt}` | .284 (commit unknown) / 1.19.1 / 2026-12-03 | 11 (incl. 2 swipes M18, M22) / 11 | guild 3, board 1, travel 2, wilderness 4, combat 1; Valedorn, Alderwatch |
| 2 | U24-283 | `user-20261202-204327-283/originals/{chat.jsonl, st_log_01.txt.gz}` | .283 / 1.19.1 / 2026-12-02 | 25/25 | guild 6, board 2, town 3, travel 5, dungeon 5 (Glimmerdeep, 9 with the flag), combat 4; Caelreth, Glassmere |
| 3 | U23-283 | `user-20261202-141141-283/originals/{chat.jsonl, st_log_01.txt.gz}` | .283 / 1.19.1 / 2026-12-02 | 19/19 | guild 6, board 2, travel 6, Mossback Warrens (4 with the flag), combat 3; **only Duskreach/Ashbridge run with WI** |
| 4 | NAT282-B-mage | `openrouter-20261202-282-naturserie/{b1-mage,b2-…,b3-mage-fortsetzung}/vollarchiv.tar.xz` | .282 (920d1d7b) / **1.19.0** / 2026-12-02 | 198/198 | Glimmerdeep 87 (90 with the flag), town 41, travel 23, guild 12+2, wilderness 28; speech flag 151 |
| 5 | NAT282-C-rogue | `…/c1-rogue, c2, c3-rogue-fortsetzung` | same | 182/182 | guild 30, board 3, combat 24, town 21, travel 35, wilderness 69 |
| 6 | OPT-K1-seed287-explorativ | `openrouter-20261205-opt-reise/K1-seed287-explorativ/{chat.jsonl.xz, chat-completions.jsonl.xz}` | .285+K1 (53b5b8c5, experiment branch) / 1.19.1 / 2026-12-05 | 141/141 | **Old Crown Catacombs** 14 (19 with the flag), combat 11, town 54, board 4, travel 43 |
| 7 | NAT282-A-warrior | `…/a1-warrior, a2, a3-warrior-fortsetzung` | .282 / 1.19.0 | 156/156 | wilderness 96, combat 20, guild 13+3, travel 16 |
| 8 | OPT-K1-seed288-explorativ | `openrouter-20261205-opt-reise/K1-seed288-explorativ/` | .285+K1 / 1.19.1 | 144/144 | town 55 (incl. **Crownheart**, a key of #42), travel 51, guild 9+2 |
| 9 | ABC2-A2-seed286 | `openrouter-20261204-abc2-langlauf/A2-seed286/` | .285+patch (61de352f) / 1.19.1 / 2026-12-04 | 142/142 | combat 19, town 35, wilderness 49, guild 7+2 |
| 10 | ABC-B-284-seed286 | `openrouter-20261204-abc-reisearchitektur/B-284-seed286/{chat.jsonl.gz, chat-completions.jsonl.gz}` | .284 product (0fe1ba53) / 1.19.1 | 36/36 | board 3, guild 6, combat 6, travel 9, town 10 |
| supp. | U22-277, U20-270, U21-276 | `user-20261130-195255-277`, `user-20261129-173129-270` (log = `st-log/part-00..19.bin` concatenated, UTF-16LE), `user-20261130-143042-276` (st_log_01..06) | .277/.270/.276, no lorebook linked | 25/21/17, actualWI null | Natural play with keys verified; Mossback Warrens (U22), Old Crown Catacombs (U20), Glimmerdeep (U21). Usable for simulation only. |

Also processed, with all checks passing, but not ranked (travel experiments with repetitive scenes):
- ABC: A-285 ×2, B-284-seed285, C-open ×2.
- ABC2: A2-seed285, C2-seed285b, C2-seed286, CM ×2, C2-seed285-abbruch.
- OPT: K2 ×2, C2-seed289, C2-seed290-abbruch145.
- U17-263 (no WI).

Not used:
- `openrouter-20261127-*` and `-20261128-*`: builds .215–.251/.263, ST 1.19.0, branch experiments on shared prefixes (`chat-0`); format `requests.jsonl.gz` `{kind,role,turn,body}`, `raw-N.gz`, `st.log.gz`.
- `narrator-ab-265` (tar.gz cases).

## 2. Format notes

- **chat.jsonl** (ST): line 1 is `{chat_metadata,user_name,character_name}`. M-index = line − 1 (equals `i` in events.json).
  - Swipes are in `swipes`/`swipe_id`/`swipe_info`. Engine records are in `extra.avereth` (`events`, `turn.begun.d.turn`).
  - Creation inputs and system panels are `is_system:true`, so ST never scans them.
- **events.json** holds only the active branch, as `[{i,user,build,events}]`. Not needed, because the chat records carry the events and the swipes.
- **Personal ST logs:**
  - Encoding: UTF-16LE with BOM, or already re-encoded to UTF-8 (U25).
  - PowerShell mojibake: UTF-8 read as cp850 (`ÔÇö` = —). Reversible per string with `.encode('cp850').decode('utf-8')`.
  - Blocks are Node `util.inspect` literals (`'…\n' +` concatenation, unquoted keys).
- **Runner captures** (`chat-completions.jsonl[.gz|.xz]`): one object per call, `{n, role: plan|narrator|extract|board|forge|other, repair, turn, request:{messages,…}, response:{choices}}`.
  - `turn` is the runner's input counter, **not** the engine turn. Example: runner 158 = engine 148. Map via the engine-block line `turn N` instead.
- **NAT282:** sections a1→a2→a3 are continuations. The a3/b3/c3 chat is cumulative; requests are per section. Union of requests: 30+57+69 = 156, 61+70+67 = 198, 60+60+62 = 182.
- **Unstored narrator requests:** 2 in total, flagged `storedReply:false`, with the prefix taken from their turn (U22 turn 7, OPT-K2-seed289 turn 9).

## 3. Extraction recipe (run on all 29 runs; spot-checked by hand on U25 and ABC2-A2-seed285)

Run:
```
python3 -I build_corpus.py [--runs U25-284,ABC2-A2-seed285]
python3 -I combine_selected.py
```

Core pieces:

```python
# ST log -> requests (avlog.py)
reqs, moji = avlog.requests_from_st_log(avlog.decode_log(avlog.read_bytes_any(path)))  # pairs request with next response
reqs = avlog.requests_from_jsonl(avlog.read_bytes_any('…/chat-completions.jsonl.xz').decode())
# tar member: avlog.read_bytes_any('…/vollarchiv.tar.xz::openrouter-…/runner/<ts>-npc_pulse_test/chat.jsonl')
# actualWI: the request message that contains a constant entry's first line ('AVERETH — WORLD IDENTITY [CANON]')
```

```js
// fold_keys.mjs (node, read-only import of /home/user/dev/avereth-engine)
const u = playerBefore(p);                          // host.js lastPlayerIndex criterion
const s = foldChat(chat, u + 1).state;              // incremental via start {state,index}; verified = full fold
const bridgeKeys = loreKeys(s, content);            // [realm, town (only when inside a site of a town), scene node name]
const core = chat.slice(0, p).map((m,i)=>({...m,__i:i})).filter(m => !m.is_system);
projectPromptHistory(core, {keepTurns: 4, currentInput: chat[u]});   // = WI scan input; last 4 -> messages
```

`sceneClass` is derived from the folded state, first match wins:
1. creation
2. combat (`encounter` or `outcome.kind==='combat'`)
3. dungeon (an ancestor place has `.dungeon`)
4. travel (`auth.go`/`gos`, i.e. GOES this turn)
5. guild_board (`guild_hall` tag + READS)
6. guild
7. town (ancestor of kind settlement)
8. wilderness

Separate `sceneFlags` also carry `realm`, `realmChange` and `speechHeuristic` (a regex on the player input: quotes or ask/say/tell…, labelled as a heuristic).

## 4. Files (`/tmp/claude-0/s/852638095768/scratchpad/research/corpus/`)

Scripts:
- `avlog.py` (10 KB)
- `build_corpus.py` (21 KB, run registry)
- `fold_keys.mjs` (4.9 KB)
- `combine_selected.py` (2.6 KB)
- `verify_incremental.mjs` (1 KB)

Outputs:
- `out/<run>.jsonl`: 29 files, 2,646 generations, about 21.7 MB.
- `out/corpus_selected.jsonl`: 9.84 MB, 1,117 lines (ranks 1–10 = 1,054 generations with actualWI, plus 63 supplement lines).
  - Full records: `run, turn, msgIndex, playerIndex, swipe, messages[{i,name,is_user,mes,storedMes?}], bridgeKeys, sceneClass, sceneFlags, place, actualWI, actualWIEntries (uids), checks, request{source,line,match}`.
- `out/corpus_selected_slim.jsonl`: 8.34 MB. Exactly `{run, turn, msgIndex, swipe, messages:[{name,is_user,mes}], bridgeKeys, sceneClass, actualWI}`.
- `out/corpus_selected_stats.json` (5 KB) and `out/survey.json` (26 KB): per-run build, seed, counts, scene classes, realms, dungeons, check tallies.
- `work/<run>/fold.json` (18 MB total): per-reply fold rows, including an 8-message scan window if a deeper scan is needed.

## 5. Caveats and hints for the measurement

- **ST WI settings were not archived.**
  - AI sandboxes use ST defaults (`world-info.js:69-81`): depth 2, budget 25%, cap 0, include_names true, recursive false. The narrator name there is "Avereth V4", the player "Alaric".
  - The personal ST settings are unknown; LOREBOOK.md recommends depth 2 and cap 1,800. Names there are "Avereth Engine Test v4" and "Alaric Red". With include_names, "Avereth" is in every narrator line.
  - The personal ST also had the global extension Megumin-Suite loaded (seen in the U25 log). Whether it sets scan-able extension prompts is unknown; `actualWI` remains the ground truth.
- **NAT282 ran on ST 1.19.0** (7e8663c). The local clone has only 1.19.1, so I could not check a 1.19.0↔1.19.1 world-info diff offline.
- **Observed activations** in the 1,054 actual-WI generations:

  | Entry | Activations |
  |---|---|
  | #0 and #1 (constant) | always |
  | Realm #43 / #42 / #44 | 564 / 474 / 20 |
  | Town seeds #47 / #48 / #49 | 250 / 233 / 16 |
  | Guild #26 | 218 (all 165 guild generations) |
  | Boards #28 | 11 of 28 board reads |
  | Dungeons #35 | only 2 of 122 dungeon generations |
  | Quest generation #22 | never |

  The Alderwatch seed #47 also fires in the wilderness, because the bridge key "the wooded bends of the Millbrook road east of Alderwatch" contains "Alderwatch" (U25 turns 9–11).
