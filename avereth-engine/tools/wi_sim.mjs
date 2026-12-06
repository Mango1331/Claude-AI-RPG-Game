// SillyTavern World Info activation, re-implemented for audits and tests of the Avereth lorebook (lorebook/).
// Mirrors checkWorldInfo() of SillyTavern 1.19.1 (public/scripts/world-info.js, tag 1.19.1 / 82b64a4) for the entry
// fields a lorebook file can carry. Line numbers below refer to that file unless another file is named.
//   * scan text (WorldInfoBuffer.get, 279-328): '\x01' + the last `depth` chat messages, newest first, each trimmed,
//     joined by '\n\x01'; the current user message counts as depth 1. Chat = SillyTavern's coreChat: messages with
//     is_system (hidden messages, System panels) are not in it (script.js:4496). With "Include Names" (default on)
//     every message is "Name: text" (script.js:4624). After the messages: the entry's opted-in card fields
//     (matchPersonaDescription ...), then every scan-enabled extension prompt as ONE element each (the engine's Lore
//     Bridge: its keys joined by '\n'; checkWorldInfo 4719-4726 -> addInject), then the recursion buffer. Extension
//     prompts never count toward the depth. An effective depth of 0 scans nothing, not even the extension prompts.
//   * key matching (matchKeys, 337-366): a key written /pattern/flags is a regex on the raw text; otherwise both sides
//     are lower-cased unless the entry (or, when the entry says null, the global setting) is case-sensitive; with
//     "match whole words" a key without whitespace needs a JS \W (ASCII non-word) character or the text edge on both
//     sides, a key with whitespace is a plain substring (no boundaries at all); without it every key is a substring.
//     No plural, stemming, apostrophe or hyphen normalisation. Secondary keys only when `selective` is set.
//   * order: entries sorted by Insertion Order, highest first; ties keep the file order (getSortedEntries 4590-4644,
//     stable sort). Constant entries are sorted and budgeted like every other entry.
//   * budget (5009-5077): per scan loop, the activated contents are added as `content + '\n'` in that order; when
//     tokens(earlier recursion-eligible text) + tokens(this loop's text) >= budget, that entry is dropped and every
//     later one too (only `ignoreBudget` entries still pass). No gap filling. Tokens: SillyTavern counts with the
//     chat-completion tokenizer of the source (tiktoken cl100k "gpt-3.5-turbo" for GLM via OpenRouter or Custom) as
//     ONE message, which adds 6 tokens to every non-empty count (tokenizers.js:564; endpoints/tokenizers.js:998-1017).
//     Budget = min(round(percent * maxPromptTokens / 100) || 1, cap if cap > 0) (4736-4741): see stBudget().
//   * recursion (5097-5144): only with the global "Recursive scan", only from entries without preventRecursion, only
//     while the budget has not overflowed; excludeRecursion and delayUntilRecursion as in 4859-4873; at most
//     maxSteps loops (0 = unlimited, SillyTavern's default).
//   * min activations (5109-5126), inclusion groups (5388-5475), probability (5028-5055), generation-type triggers
//     (4807), @@activate / @@dont_activate decorators (4652, 4875-4884) and the delay timed effect (666-677) are
//     modelled; sticky and cooldown need the chat's stored timed effects and are not.
// Token estimate: chars / 4.3 (the engine's GLM estimate). Pass `countTokens` for a real tokenizer.
import { readFileSync } from 'node:fs';

export const tokens = (s) => Math.ceil(String(s).length / 4.3);
// utils.js:1377
const escapeRegex = (s) => s.replace(/[/\-\\^$*+?.()|[\]{}]/g, '\\$&');

/** world-info.js:2901 parseRegexFromString: "/pattern/flags" -> RegExp, anything else -> null. */
export function parseRegexKey(input) {
    const match = String(input).match(/^\/([\w\W]+?)\/([gimsuy]*)$/);
    if (!match) return null;
    let [, pattern, flags] = match;
    if (pattern.match(/(^|[^\\])\//)) return null;
    pattern = pattern.replace('\\/', '/');
    try { return new RegExp(pattern, flags); } catch { return null; }
}

/**
 * WorldInfoBuffer.matchKeys (world-info.js:337-366). `entry` carries caseSensitive / matchWholeWords (null = global).
 * Called with two arguments it matches like the Avereth entries (case-insensitive, whole words).
 */
export function matchKey(haystack, key, entry = { caseSensitive: false, matchWholeWords: true }, globals = {}) {
    const needle = String(key).trim(); // checkWorldInfo trims the substituted key (4916)
    if (!needle) return false;
    const re = parseRegexKey(needle);
    if (re) return re.test(String(haystack));
    const cs = entry.caseSensitive ?? globals.caseSensitive ?? false;
    const ww = entry.matchWholeWords ?? globals.matchWholeWords ?? false;
    const h = cs ? String(haystack) : String(haystack).toLowerCase();
    const k = cs ? needle : needle.toLowerCase();
    if (!ww || k.split(/\s+/).length > 1) return h.includes(k);
    return new RegExp(`(?:^|\\W)(${escapeRegex(k)})(?:$|\\W)`).test(h);
}

/** Entries of a SillyTavern World Info export, enabled ones only, sorted like SillyTavern (order descending, stable). */
export function loadLorebook(path) {
    return lorebookEntries(JSON.parse(readFileSync(path, 'utf8')));
}

export function lorebookEntries(book) {
    return Object.values(book.entries).filter((e) => !e.disable).map(withDecorators).sort((a, b) => b.order - a.order);
}

// world-info.js:4652 parseDecorators: leading @@ lines are decorators and are removed from the content
function withDecorators(e) {
    const content = String(e.content || '');
    if (!content.startsWith('@@')) return { ...e, decorators: [] };
    const lines = content.split('\n');
    const decorators = [];
    let rest = content;
    let fallbacked = false;
    for (let i = 0; i < lines.length; i++) {
        if (!lines[i].startsWith('@@')) { rest = lines.slice(i).join('\n'); break; }
        if (lines[i].startsWith('@@@') && !fallbacked) continue;
        const d = lines[i].startsWith('@@@') ? lines[i].slice(1) : lines[i];
        if (['@@activate', '@@dont_activate'].some((k) => d.startsWith(k))) { decorators.push(d); fallbacked = false; } else fallbacked = true;
    }
    return { ...e, decorators, content: rest };
}

/** world-info.js:4736-4741: the World Info budget in tokens. maxPromptTokens = context size minus response length. */
export function stBudget({ percent = 25, maxPromptTokens, cap = 0 }) {
    let budget = Math.round(percent * maxPromptTokens / 100) || 1;
    if (cap > 0 && budget > cap) budget = cap;
    return budget;
}

/**
 * @param {object[]} entries sorted entries (lorebookEntries / loadLorebook)
 * @param {(string|{mes: string, name?: string, is_system?: boolean})[]} messages chat, oldest first. Strings are taken
 *        as they are; objects are filtered (is_system) and prefixed with their name when includeNames is set.
 * @returns {{kept: {e, how, key}[], cut: {e, how, key}[], tokens: number, budgetTokens: number, before: string, after: string, loops: number}}
 */
export function activate(entries, messages, {
    depth = 2, recursive = false, maxSteps = 0, budget = 1800, inject = [],
    includeNames = true, caseSensitive = false, matchWholeWords = true, useGroupScoring = false,
    minActivations = 0, minActivationsDepthMax = 0, trigger = 'normal', globalScanData = {},
    countTokens = tokens, overhead = 6, rng = null,
} = {}) {
    const globals = { caseSensitive, matchWholeWords };
    const chat = messages
        .filter((m) => typeof m === 'string' || !m.is_system)
        .map((m) => (typeof m === 'string' ? m : includeNames && m.name !== undefined ? `${m.name}: ${m.mes}` : m.mes))
        .reverse()
        .map((m) => String(m).trim());
    const injects = inject.filter(Boolean);
    const recurseBuffer = [];
    let skew = 0;
    const count = (s) => (s ? countTokens(s) + overhead : 0); // getTokenCountAsync('') === 0 (tokenizers.js:444)
    const scanText = (e, state) => {
        const d = Math.min(e.scanDepth ?? depth + skew, 1000);
        if (d <= 0) return '';
        let text = '\x01' + chat.slice(0, d).join('\n\x01');
        const fields = [['matchPersonaDescription', 'personaDescription'], ['matchCharacterDescription', 'characterDescription'],
            ['matchCharacterPersonality', 'characterPersonality'], ['matchCharacterDepthPrompt', 'characterDepthPrompt'],
            ['matchScenario', 'scenario'], ['matchCreatorNotes', 'creatorNotes']];
        for (const [flag, field] of fields) if (e[flag] && globalScanData[field]) text += '\n\x01' + globalScanData[field];
        if (injects.length) text += '\n\x01' + injects.join('\n\x01');
        if (recurseBuffer.length && state !== 'min') text += '\n\x01' + recurseBuffer.join('\n\x01');
        return text;
    };
    const score = (e, text) => {
        const p = (e.key || []).filter((k) => matchKey(text, k, e, globals)).length;
        const sec = e.keysecondary || [];
        const s = sec.filter((k) => matchKey(text, k, e, globals)).length;
        if (!(e.key || []).length) return 0;
        if (sec.length && (e.selectiveLogic ?? 0) === 0) return p + s;
        if (sec.length && e.selectiveLogic === 3) return s === sec.length ? p + s : p;
        return p;
    };
    const recursionLevels = [...new Set(entries.filter((e) => e.delayUntilRecursion).map((e) => (e.delayUntilRecursion === true ? 1 : e.delayUntilRecursion)))].sort((a, b) => a - b);
    let level = recursionLevels.shift() ?? 0;

    const active = new Map(); // activation order, like allActivatedEntries
    const cut = [];
    const failed = new Set();
    let overflow = false;
    let state = 'initial';
    let loops = 0;
    let activatedText = ''; // only recursion-eligible text, like allActivatedText (5143)
    let budgetTokens = 0;
    while (state) {
        if (maxSteps && maxSteps <= loops) break;
        loops += 1;
        let next = null;
        const now = [];
        for (const e of entries) {
            if (failed.has(e) || active.has(e) || cut.some((x) => x.e === e)) continue;
            if (Array.isArray(e.triggers) && e.triggers.length && !e.triggers.includes(trigger)) continue;
            if (e.delay && chat.length < e.delay) continue; // 672: chat = coreChat length
            if (state !== 'recursion' && e.delayUntilRecursion) continue;
            if (state === 'recursion' && e.delayUntilRecursion && e.delayUntilRecursion > level) continue;
            if (state === 'recursion' && recursive && e.excludeRecursion) continue;
            if (e.decorators?.includes('@@activate')) { now.push({ e, how: '@@activate' }); continue; }
            if (e.decorators?.includes('@@dont_activate')) continue;
            if (e.constant) { now.push({ e, how: 'constant' }); continue; }
            if (!Array.isArray(e.key) || !e.key.length) continue;
            const text = scanText(e, state);
            const key = e.key.find((k) => matchKey(text, k, e, globals));
            if (!key) continue;
            const sec = e.selective && Array.isArray(e.keysecondary) && e.keysecondary.length ? e.keysecondary : null;
            if (sec) {
                const hits = sec.map((k) => matchKey(text, k, e, globals));
                const logic = e.selectiveLogic ?? 0;
                const ok = logic === 0 ? hits.some(Boolean) : logic === 1 ? hits.some((h) => !h) : logic === 2 ? !hits.some(Boolean) : hits.every(Boolean);
                if (!ok) continue;
            }
            now.push({ e, how: state === 'initial' ? 'direct' : state, key });
        }
        // inclusion groups (5388-5475), without sticky
        const grouped = {};
        for (const x of now) for (const g of String(x.e.group || '').split(/,\s*/).filter(Boolean)) (grouped[g] ||= []).push(x);
        const drop = (x) => { const i = now.indexOf(x); if (i >= 0) now.splice(i, 1); };
        for (const [g, group] of Object.entries(grouped)) {
            if (!useGroupScoring && !group.some((x) => x.e.useGroupScoring)) continue;
            const scores = group.map((x) => score(x.e, scanText(x.e, state)));
            const max = Math.max(...scores);
            for (let i = 0; i < group.length; i++) {
                if (!(group[i].e.useGroupScoring ?? useGroupScoring)) continue;
                if (scores[i] < max) { drop(group[i]); group.splice(i, 1); scores.splice(i, 1); i--; }
            }
            grouped[g] = group;
        }
        for (const [g, group] of Object.entries(grouped)) {
            if ([...active.keys()].some((e) => e.group === g)) { group.forEach(drop); continue; }
            if (group.length <= 1) continue;
            const prio = group.filter((x) => x.e.groupOverride).sort((a, b) => b.e.order - a.e.order)[0];
            let winner = prio || null;
            if (!winner) {
                const total = group.reduce((a, x) => a + (x.e.groupWeight ?? 100), 0);
                const roll = (rng ? rng() : 0) * total;
                let acc = 0;
                for (const x of group) { acc += x.e.groupWeight ?? 100; if (roll <= acc) { winner = x; break; } }
            }
            if (winner) group.filter((x) => x !== winner).forEach(drop);
        }
        // budget (5009-5077)
        const before = count(activatedText);
        let added = '';
        let ignoring = now.filter((x) => x.e.ignoreBudget).length;
        for (const x of now) {
            ignoring -= x.e.ignoreBudget ? 1 : 0;
            if (overflow && !x.e.ignoreBudget) { cut.push(x); if (ignoring > 0) continue; for (const y of now.slice(now.indexOf(x) + 1)) cut.push(y); break; }
            if (x.e.useProbability && x.e.probability !== 100 && (rng ? rng() * 100 : 0) > x.e.probability) { failed.add(x.e); continue; }
            added += `${x.e.content}\n`;
            const used = before + count(added);
            if (!x.e.ignoreBudget && used >= budget) { overflow = true; cut.push(x); continue; }
            budgetTokens = used;
            active.set(x.e, x);
        }
        const forRecursion = now.filter((x) => !failed.has(x.e) && !x.e.preventRecursion);
        if (recursive && !overflow && forRecursion.length) next = 'recursion';
        if (recursive && !overflow && state === 'min' && recurseBuffer.length) next = 'recursion';
        if (!next && !overflow && minActivations > 0 && active.size < minActivations) {
            const d = depth + skew;
            if (!((minActivationsDepthMax > 0 && d > minActivationsDepthMax) || d > chat.length)) { next = 'min'; skew += 1; }
        }
        if (!next && recursionLevels.length) { next = 'recursion'; level = recursionLevels.shift(); }
        state = next;
        if (state) {
            const text = forRecursion.map((x) => x.e.content).join('\n');
            if (text) { recurseBuffer.push(text); activatedText = `${text}\n${activatedText}`; }
        }
    }
    const kept = [...active.values()];
    // prompt building (5203-5266): order descending, then unshift -> ascending order, ties in reverse activation order
    const ordered = kept.slice().sort((a, b) => b.e.order - a.e.order);
    const pos = (p) => ordered.filter((x) => (x.e.position ?? 0) === p && x.e.content).map((x) => x.e.content).reverse().join('\n');
    return { kept, cut, tokens: kept.reduce((a, x) => a + tokens(x.e.content), 0), budgetTokens, before: pos(0), after: pos(1), loops };
}
