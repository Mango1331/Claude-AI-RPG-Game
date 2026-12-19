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

const lower = (s) => String(s || '').toLowerCase();

/**
 * World Info activation in the spirit of SillyTavern's scanner, reduced to what the Avereth lorebook uses: constant
 * entries always, keyword entries when a key occurs (case-insensitive substring) in the scan text. The scan text is the
 * last `scanDepth` messages plus the engine's lore keys (realm, town, place), as the extension feeds them to ST.
 * Ordered by the entries' `order` (higher first), bounded by a character budget.
 * @returns {{entries: {uid, comment, content, order}[], chars: number, dropped: number}}
 */
export function activateLore(lorebook, { messages = [], loreKeys = [], scanDepth = 4, budgetChars = 9000 } = {}) {
    const entries = Object.values(lorebook?.entries || {}).filter((e) => e && !e.disable && e.content);
    if (!entries.length) return { entries: [], chars: 0, dropped: 0 };
    const scan = lower([...messages.slice(-scanDepth).map((m) => m?.mes || ''), ...loreKeys].join('\n'));
    const hit = (e) => e.constant || (e.key || []).some((k) => k && scan.includes(lower(k)));
    const active = entries.filter(hit).sort((a, b) => (b.order ?? 100) - (a.order ?? 100) || (a.uid ?? 0) - (b.uid ?? 0));
    const out = [];
    let chars = 0, dropped = 0;
    for (const e of active) {
        if (chars + e.content.length > budgetChars && !e.constant) { dropped++; continue; }
        out.push({ uid: e.uid, comment: e.comment || '', content: e.content, order: e.order ?? 100 });
        chars += e.content.length;
    }
    return { entries: out, chars, dropped };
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
    const lore = activateLore(lorebook, { messages: visible, loreKeys });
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
