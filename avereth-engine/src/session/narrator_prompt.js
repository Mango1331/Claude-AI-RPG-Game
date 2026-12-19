// Narrator prompt composer for hosts that are not SillyTavern (the standalone client, the Node session tests).
//
// In SillyTavern the narrator request is assembled by the host from four separate pieces the player has to install:
// the V4 preset (style + output contract + sampling), the narrator card (the 9k-token contract), the World Info
// lorebook and the engine block the extension injects at depth 0. This module builds the same request from the same
// files, deterministically, so a session can narrate without SillyTavern.
//
// One deliberate difference: the order is cache-first. Everything that is identical on every turn of a campaign
// (style, contract) forms one leading system message; the lore activated for this turn follows in its own message.
// SillyTavern's default preset puts the activated lore BEFORE the contract, so the first ~9.5k tokens of the prompt
// change whenever a different lorebook entry fires and no provider-side prefix cache can hit (Forschung F measured 0
// cache hits on the personal route). The repository already ships the reordered variant as an alternative preset
// ("Card before Lore"); here it is the only order.
import { projectPromptHistory } from '../host.js';

/** The preset fields the narrator request uses (SillyTavern chat-completion preset JSON). */
export function presetParts(preset) {
    const prompt = (id) => (preset?.prompts || []).find((p) => p.identifier === id)?.content || '';
    return {
        style: prompt('main'),
        outputContract: prompt('jailbreak'),
        sampling: {
            temperature: Number.isFinite(preset?.temperature) ? preset.temperature : 0.9,
            top_p: Number.isFinite(preset?.top_p) ? preset.top_p : 0.95,
            max_tokens: Number.isFinite(preset?.openai_max_tokens) ? preset.openai_max_tokens : 4096,
            ...(preset?.reasoning_effort ? { reasoning_effort: preset.reasoning_effort } : {}),
        },
    };
}

const escapeRegex = (s) => String(s).replace(/[/\-\\^$*+?.()|[\]{}]/g, '\\$&');

/** SillyTavern's parseRegexFromString: a key written "/pattern/flags" is a regular expression. */
function regexKey(input) {
    const m = String(input).match(/^\/([\w\W]+?)\/([gimsuy]*)$/);
    if (!m || m[1].match(/(^|[^\\])\//)) return null;
    try { return new RegExp(m[1].replace('\\/', '/'), m[2]); } catch { return null; }
}

/**
 * SillyTavern's key match (WorldInfoBuffer.matchKeys, as tools/wi_sim.mjs mirrors it): case-insensitive unless the entry
 * says otherwise; with "match whole words" (every Avereth entry) a one-word key needs a non-word character or the text
 * edge on both sides, so 'moot' does not fire inside 'worn smooth'; a key with a space is a plain substring.
 */
export function matchKey(haystack, key, entry = {}) {
    const needle = String(key ?? '').trim();
    if (!needle) return false;
    const re = regexKey(needle);
    if (re) return re.test(String(haystack));
    const cs = entry.caseSensitive ?? false;
    const ww = entry.matchWholeWords ?? false;
    const h = cs ? String(haystack) : String(haystack).toLowerCase();
    const k = cs ? needle : needle.toLowerCase();
    if (!ww || k.split(/\s+/).length > 1) return h.includes(k);
    return new RegExp(`(?:^|\\W)(${escapeRegex(k)})(?:$|\\W)`).test(h);
}

const LORE_TOKENS = (s) => Math.ceil(String(s).length / 4.3) + 6;

/**
 * World Info activation as SillyTavern 1.19 does it for the Avereth lorebook (tools/wi_sim.mjs is the full model; the
 * parity test in tests/session/gateway_prompt.test.js holds this one to it): constant entries always; a keyed entry when
 * a key matches (entry flags: whole words, case) in the scan text. The scan text is the last `scanDepth` chat messages
 * (default 2, SillyTavern's; the current input counts as one), newest first, each as "Name: text", then the engine's lore
 * keys (realm, town, place) as one injected element, as the extension's Lore Bridge feeds them. Budget as SillyTavern:
 * entries in Insertion Order (highest first, file order on ties) are added until the running token count reaches
 * `budgetTokens`; that entry and every later one are dropped (no gap filling, constants included). The prompt text lists
 * the kept entries in SillyTavern's order: ascending Insertion Order.
 * @returns {{entries: {uid, comment, content, order}[], chars: number, dropped: number}}
 */
export function activateLore(lorebook, { messages = [], loreKeys = [], scanDepth = 2, budgetTokens = 1800, user = 'Player', char = 'Avereth' } = {}) {
    const entries = Object.values(lorebook?.entries || {}).filter((e) => e && !e.disable && e.content)
        .map((e, i) => ({ e, i })).sort((a, b) => (b.e.order ?? 100) - (a.e.order ?? 100) || a.i - b.i).map((x) => x.e);
    if (!entries.length) return { entries: [], chars: 0, dropped: 0 };
    const chat = messages.filter((m) => m && !m.is_system).map((m) => `${m.name ?? (m.is_user ? user : char)}: ${m.mes ?? ''}`.trim()).reverse();
    const parts = chat.slice(0, Math.max(0, scanDepth));
    const keys = loreKeys.filter(Boolean);
    if (keys.length) parts.push(keys.join('\n'));
    const scan = scanDepth > 0 ? '\x01' + parts.join('\n\x01') : '';
    const hit = (e) => e.constant || (scan && (e.key || []).some((k) => matchKey(scan, k, e)));
    const kept = [];
    let text = '', overflow = false, dropped = 0;
    for (const e of entries.filter(hit)) {
        if (overflow && !e.ignoreBudget) { dropped++; continue; }
        text += `${e.content}\n`;
        if (!e.ignoreBudget && LORE_TOKENS(text) >= budgetTokens) { overflow = true; dropped++; continue; }
        kept.push(e);
    }
    const out = kept.reverse().map((e) => ({ uid: e.uid, comment: e.comment || '', content: e.content, order: e.order ?? 100 }));
    return { entries: out, chars: out.reduce((n, e) => n + e.content.length, 0), dropped };
}

/** SillyTavern's {{user}}/{{char}} macros as the narrator card uses them. */
export function substitute(text, { user = 'Player', char = 'Avereth' } = {}) {
    return String(text || '').replace(/\{\{user\}\}/gi, user).replace(/\{\{char\}\}/gi, char);
}

/**
 * The narrator request for player message `u`.
 * @param {object} p
 * @param {object[]} p.chat the session transcript (SillyTavern message shape); not modified
 * @param {number} p.u index of the player message being narrated
 * @param {string} p.engineBlock the engine block (prepareGenerationAsync → context.text)
 * @param {string[]} p.loreKeys the engine's lore keys for this turn
 * @param {object} p.preset narrator preset JSON; p.contract narrator contract text; p.lorebook lorebook JSON (optional)
 * @param {number} p.historyTurns exchanges kept verbatim (the engine block carries everything older)
 * @returns {{messages: {role, content}[], sampling: object, diagnostics: object}}
 */
export function composeNarratorRequest({ chat, u, engineBlock, loreKeys = [], preset, contract, lorebook = null, historyTurns = 4, user = 'Player' }) {
    const { style, outputContract, sampling } = presetParts(preset);
    // the prompt copy of the history, as SillyTavern hands it to the interceptor (coreChat): System rows (receipts, '#'
    // command inputs, notices) are not story and are left out BEFORE the projection counts the kept turns; shallow
    // copies, so projectPromptHistory never touches the saved transcript
    const history = chat.slice(0, u + 1).filter((m) => m && !m.is_system).map((m) => ({ ...m }));
    const projection = projectPromptHistory(history, { keepTurns: historyTurns, currentInput: chat[u] });
    const visible = history.filter((m) => m && !m.is_system && typeof m.mes === 'string' && m.mes.trim());
    const lore = activateLore(lorebook, { messages: visible, loreKeys, user });
    const stable = [style, substitute(contract, { user })].filter(Boolean).join('\n\n');
    const messages = [{ role: 'system', content: stable }];
    if (lore.entries.length) messages.push({ role: 'system', content: lore.entries.map((e) => e.content).join('\n\n') });
    for (const m of visible) messages.push({ role: m.is_user ? 'user' : 'assistant', content: m.mes });
    if (engineBlock) messages.push({ role: 'system', content: engineBlock });
    if (outputContract) messages.push({ role: 'system', content: outputContract });
    const chars = messages.reduce((n, m) => n + m.content.length, 0);
    return {
        messages,
        sampling,
        diagnostics: {
            stable_prefix_chars: stable.length,
            lore_entries: lore.entries.map((e) => e.uid),
            lore_chars: lore.chars,
            lore_dropped: lore.dropped,
            history_messages: visible.length,
            history_removed: projection.removed,
            engine_block_chars: engineBlock?.length || 0,
            total_chars: chars,
            // what a prefix cache can reuse from the previous turn of the same campaign: the leading system message
            cacheable_share: chars ? Math.round((stable.length / chars) * 1000) / 1000 : 0,
        },
    };
}

/**
 * How much of a request is byte-identical with the previous one from its start (a provider prefix cache can reuse at
 * most this much). Used by the session's telemetry and the comparison in the experiment report.
 */
export function sharedPrefix(a, b) {
    const flat = (r) => (r?.messages || []).map((m) => `<${m.role}>${m.content}`).join('\n');
    const x = flat(a), y = flat(b);
    let i = 0;
    while (i < x.length && i < y.length && x.charCodeAt(i) === y.charCodeAt(i)) i++;
    return { chars: i, share: x.length ? i / x.length : 0 };
}
