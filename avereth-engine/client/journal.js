// The story log of the standalone client: one entry per transcript message, rendered from the message and its
// engine record. Display only; the session is the only writer.
//
//   greeting      -> chapter heading (place of the start)
//   player input  -> your line (with the GUI choice it carries), or a compact command row for '#' commands
//   System panel  -> a receipt card (the engine's booked result; a combat commentary above it in prose)
//   session notice-> a notice card (offline refusal, dropped action, failed narration)
//   narrator reply-> prose (streamed), the engine lines booked with it, the "what changed" chips, swipe / narrate
//                    again / world-reading state on the latest reply
// Entries are keyed by message index and re-rendered only when their signature changes, so a long campaign costs one
// DOM update per changed message, not a rebuild of the log.
import { rec, lastReplyIndex, lastPlayerIndex } from '../src/host.js';
import { turnChanges } from '../src/ui/model/turn_changes.js';
import { roundLines, roundCardHtml } from './round_card.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// The engine's own interactive pieces of a message's display (src/hud.js): the guild board with its Accept buttons, the
// options of a clarification, a target choice. Only these are taken over from the display text, never the rest of it
// (SillyTavern's duplicate Character/World panels stay out of the log). The display text is not engine-only: it holds the
// narrator's reply, and an imported save holds whatever its file says. So the reply's own text is cut out first, and
// what is taken is rebuilt from an allowlist (the tags and attributes hud.js writes; no handler, link, image or style).
const FRAGMENTS = '.avereth-board, .avereth-clarify-options, [data-avereth-target-choice]';
const TAGS = new Set(['SECTION', 'ARTICLE', 'HEADER', 'H4', 'STRONG', 'B', 'EM', 'I', 'BR', 'BUTTON', 'DIV', 'SPAN', 'P', 'UL', 'LI', 'SMALL', 'DETAILS', 'SUMMARY', 'PRE']);
const ATTR = /^(?:class|role|title|type|disabled|aria-[a-z-]+|data-[a-z0-9-]+)$/;
const parser = typeof DOMParser === 'function' ? new DOMParser() : null;
function clean(el) {
    for (const a of [...el.attributes]) if (!ATTR.test(a.name) || (a.name === 'type' && a.value !== 'button')) el.removeAttribute(a.name);
    for (const c of [...el.children]) { if (!TAGS.has(c.tagName)) c.remove(); else clean(c); }
    return el;
}
export function engineFragments(display, { last = false, mes = '' } = {}) {
    if (!parser || typeof display !== 'string' || !/class="avereth-|data-avereth-target-choice/.test(display)) return '';
    const own = mes && mes.length >= 16 && display.includes(mes) ? display.split(mes).join('') : display;
    const doc = parser.parseFromString(own, 'text/html');
    return [...doc.querySelectorAll(FRAGMENTS)]
        .filter((el) => TAGS.has(el.tagName))
        // a clarification's options belong to the latest message only (they answer the question just asked)
        .filter((el) => last || !el.matches('.avereth-clarify-options'))
        .map((el) => clean(el).outerHTML).join('');
}

const ICON = { where: '⌖', time: '◷', res: '♥', xp: '✦', coin: '◎', items: '⚱', quest: '✉', people: '☉', check: '⚄', note: '!' };

/** Narrator prose: paragraphs, *emphasis*, **strong**, > quotes. Everything else is text. */
export function proseHtml(text) {
    const blocks = String(text || '').replace(/\r/g, '').split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
    return blocks.map((b) => {
        let h = esc(b).replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>').replace(/\n/g, '<br>');
        if (/^&gt;\s?/.test(b)) return `<blockquote>${h.replace(/^&gt;\s?/, '').replace(/<br>&gt;\s?/g, '<br>')}</blockquote>`;
        return `<p>${h}</p>`;
    }).join('');
}

/** A System panel message -> {comment, sections: [{title, lines}]} */
export function receiptOf(mes) {
    const text = String(mes || '');
    const comment = text.match(/^\*([^]*?)\*\n\n```/)?.[1] || null;
    const body = [...text.matchAll(/```\n?([^]*?)```/g)].map((m) => m[1]).join('\n').trim() || text.trim();
    const sections = [];
    for (const raw of body.split('\n')) {
        const head = raw.match(/^\[SYSTEM\s*\/\/\s*([^\]]+)\]\s*$/);
        if (head || !sections.length) sections.push({ title: head ? head[1].trim() : '', lines: [] });
        if (!head) sections.at(-1).lines.push(raw);
    }
    return { comment, sections: sections.map((s) => ({ title: s.title, lines: s.lines.join('\n').trim() })).filter((s) => s.title || s.lines) };
}

function kindOf(m, i) {
    if (i === 0) return 'chapter';
    if (m.extra?.avereth_session_notice) return 'notice';
    if (m.is_user) return m.is_system ? 'command' : 'you';
    if (m.is_system) return 'receipt';
    return 'reply';
}

/**
 * @param {object} o
 * @param {HTMLElement} o.root the log element
 * @param {object} o.session
 * @param {object} o.content
 * @param {object} o.projection src/ui/projection.js (cached folds for the chips)
 * @param {(action: string, detail: object) => void} o.act the client's actions (rewind, swipe, renarrate, reread)
 * @param {() => {chips: boolean}} o.prefs
 */
export function createJournal({ root, session, content, projection, act, prefs }) {
    const nodes = new Map();      // index -> {el, sig}
    let streamingIndex = null;

    /** One fold pair per answered turn, for both its chips and its round card (the projection memoizes by answer). */
    function turnModel(chat, u, r) {
        if (u < 0) return null;
        try {
            return projection.turns(chat, [[u, r]], (before, after) => {
                const combat = (rec(chat[u])?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
                return {
                    chips: turnChanges(before, after, rec(chat[u]), r === u || chat[r]?.is_system ? null : rec(chat[r]), content),
                    round: combat?.kind === 'combat' || combat?.opened ? roundLines(before, after, rec(chat[u]), content) : null,
                };
            }).get(r) || null;
        } catch { return null; }
    }
    function chipsFor(chat, u, r) {
        if (!prefs().chips || u < 0) return '';
        const model = turnModel(chat, u, r)?.chips;
        // the reply's own row says how its world reading went (badge, 'Apply again' where it can work): the engine's chips
        // for the same thing would repeat it, and SillyTavern's 'Swipe' is 'Narrate again' here
        const items = (model?.items || []).filter((x) => !/^(Incomplete world update|World update failed)/.test(x.text))
            .map((x) => ({ ...x, text: String(x.text).replace(/ · Swipe$/, ' · Narrate again') }));
        if (!items.length) return '';
        return `<div class="avc-chips" aria-label="What changed">${items.map((x) => `<span class="avc-chip" data-tone="${esc(x.tone || '')}">${ICON[x.group] || ''} ${esc(x.text)}</span>`).join('')}</div>`;
    }
    /** The round card of a fight turn (the player message u, its answer r), or ''. */
    const roundFor = (chat, u, r) => roundCardHtml(turnModel(chat, u, r)?.round);
    // the player message a reply or receipt answers
    const playerBefore = (chat, i) => { for (let k = i - 1; k > 0; k--) { if (chat[k]?.is_user) return k; if (!chat[k]?.is_system && !chat[k]?.is_user) return -1; } return -1; };

    function html(m, i, chat) {
        const kind = kindOf(m, i);
        if (kind === 'chapter') {
            const place = String(m.mes).match(/Location:\s*([^`\n]+)/)?.[1]?.trim();
            return `<div class="avc-chapter"><b>${esc(place || 'Avereth')}</b><span>A new story begins</span></div>`;
        }
        if (kind === 'notice') {
            const r = receiptOf(m.mes);
            const bad = ['narration_failed', 'error', 'blocked'].includes(m.extra.avereth_session_notice);
            const again = m.extra.avereth_session_notice === 'narration_failed' && i === chat.length - 1;
            return `<div class="avc-notice${bad ? ' avc-bad' : ''}">${r.sections.map((s) => esc(s.lines || s.title)).join('<br>')}${again ? ` <button class="avc-btn avc-small" data-act="renarrate">Narrate again</button>` : ''}</div>`;
        }
        if (kind === 'you' || kind === 'command') {
            const input = m.extra?.avereth_action_input;
            const rewind = `<button class="avc-btn avc-small avc-ghost avc-rewind" data-act="rewind" data-index="${i}" title="Rewind to before this turn" aria-label="Rewind to before this turn">↶</button>`;
            // a '#' command is no line of the story: its receipt card below says what it did
            if (kind === 'command') return '';
            const sel = input?.label && input.label !== m.mes ? `<span class="avc-sel">${input.mode === 'hud_roleplay' ? '◆' : '◇'} ${esc(input.label)}</span>` : '';
            // booked before the story: while his latest turn is still being told, what the engine already booked with his
            // message shows under it (the chips of the player record alone); the reply's chips take over once it is told
            const answered = chat.slice(i + 1).some((x) => !x.is_user && rec(x) && !(chat.indexOf(x) === streamingIndex));
            const early = i === lastPlayerIndex(chat) && !answered && rec(m)?.events?.length ? chipsFor(chat, i, i) : '';
            // a told turn whose story never came (stopped, failed, or the page was closed meanwhile): after a reload no
            // notice is left to offer 'Narrate again', so the line itself does
            const untold = untoldTurn(m, i, chat) ? '<div class="avc-untold">This turn was not told yet. <button class="avc-btn avc-small" data-act="renarrate">Narrate it</button></div>' : '';
            return `<div class="avc-you">${rewind}${esc(m.mes).replace(/\n/g, '<br>')}${sel}</div>${early}${untold}`;
        }
        if (kind === 'receipt') {
            const r = receiptOf(m.mes);
            const u = playerBefore(chat, i);
            const extra = engineFragments(m.extra?.display_text, { last: i === chat.length - 1, mes: m.mes });
            const round = roundFor(chat, u, i);
            if (round) return `<div class="avc-receipt avc-fight">${round}${extra}${chipsFor(chat, u, i)}<details class="avc-details"><summary>Engine detail</summary>${r.sections.map((s) => `${s.title ? `<h3>${esc(s.title)}</h3>` : ''}${s.lines ? `<div class="avc-lines">${esc(s.lines)}</div>` : ''}`).join('')}</details></div>`;
            return `<div class="avc-receipt">${r.comment ? `<div class="avc-comment">${esc(r.comment)}</div>` : ''}${r.sections.map((s) => `${s.title ? `<h3>${esc(s.title)}</h3>` : ''}${s.lines ? `<div class="avc-lines">${esc(s.lines)}</div>` : ''}`).join('')}${extra}${chipsFor(chat, u, i)}</div>`;
        }
        // reply
        const record = rec(m);
        const latest = i === lastReplyIndex(chat, chat.length) && i > lastPlayerIndex(chat);
        const u = playerBefore(chat, i);
        // the engine lines booked with this reply (SillyTavern shows them as a System panel above the prose); inline-code
        // marks of the chat markdown are dropped
        // (the 'WORLD TAKEOVER INCOMPLETE … Apply again · Swipe' line is SillyTavern's control text: the row's own badge and
        // button say it here, in this client's words)
        const lines = typeof record?.panel === 'string' ? record.panel.trim().split('\n').map((l) => l.replace(/^`|`$/g, '')).filter((l) => !/^WORLD TAKEOVER INCOMPLETE\b/.test(l)).join('\n').trim() : '';
        const panel = lines ? `<div class="avc-receipt avc-booked"><div class="avc-lines">${esc(lines)}</div></div>` : '';
        const extra = i === streamingIndex ? '' : engineFragments(m.extra?.display_text, { last: i === chat.length - 1, mes: m.mes });
        const world = record?.extraction?.status;
        const tools = [];
        if (m.extra?.avereth_chronicle) tools.push('<span class="avc-badge" title="Told by the offline chronicle (no language model)">Chronicle</span>');
        if (world === 'pending') tools.push('<span class="avc-badge avc-reading">Reading the world…</span>');
        // 'Apply again' only where it works: the latest told reply, before the next turn is booked (rereadableReply). An
        // older failed reading stays as it is: a quiet mark with the reason, no dead button (online run 19.12.)
        const rereadable = rereadableNow === i;
        const why = worldWhy(record?.extraction);
        if (world === 'failed' && rereadable) tools.push(`<span class="avc-badge avc-failed" title="${esc(why)}">World reading failed</span> <button class="avc-btn avc-small" data-act="reread" data-index="${i}" title="Read this story into the world again">Apply again</button>`);
        else if (world === 'failed' || world === 'late') tools.push(`<span class="avc-badge avc-quiet" title="${esc(why)}">World not read from this story</span>`);
        else if (rereadable) tools.push(`<span class="avc-badge" title="${esc(why)}">World partly read</span> <button class="avc-btn avc-small" data-act="reread" data-index="${i}" title="Read this story into the world again">Apply again</button>`);
        if (latest && i === streamingIndex) { /* no tools while it streams */ }
        else if (latest && u > 0) {
            const n = m.swipes?.length || 1, k = (m.swipe_id ?? 0);
            if (n > 1) tools.push(`<button class="avc-btn avc-small avc-ghost" data-act="swipe" data-index="${i}" data-k="${k - 1}" ${k <= 0 ? 'disabled' : ''} aria-label="Previous telling">◀</button><span>${k + 1}/${n}</span><button class="avc-btn avc-small avc-ghost" data-act="swipe" data-index="${i}" data-k="${k + 1}" ${k >= n - 1 ? 'disabled' : ''} aria-label="Next telling">▶</button>`);
            tools.push('<button class="avc-btn avc-small avc-ghost" data-act="renarrate" title="A new telling of this turn; the engine results stay as booked">Narrate again</button>');
        }
        const round = i === streamingIndex ? '' : roundFor(chat, u, i);
        return `${round}${panel}<div class="avc-prose">${proseHtml(m.mes)}</div>${extra}${i === streamingIndex ? '' : chipsFor(chat, u, i)}${tools.length ? `<div class="avc-entry-tools">${tools.join(' ')}</div>` : ''}`;
    }

    /** The last line of the log is a player turn the engine began, nothing answers it, nothing runs, and no notice offers
     *  'Narrate again' already. */
    function untoldTurn(m, i, chat) {
        return i === chat.length - 1 && m.is_user && !m.is_system && session.status === 'idle' && !session.queued
            && !!rec(m)?.events?.some((e) => e.t === 'turn.begun') && !session.notices().length;
    }

    /** What a failed or partial world reading means for the player, with the reason the record keeps. */
    function worldWhy(ex) {
        if (!ex) return '';
        const ran = (ex.llm || []).some((c) => c.finish === 'length');
        const reason = ran ? 'the model ran out of room before it answered' : ex.error ? String(ex.error) : 'the answer could not be read';
        return `The story stands as told, and the engine results of this turn are booked. People, things and facts that only this story mentioned were ${ex.status === 'failed' || ex.status === 'late' ? 'not' : 'not all'} added to the world (${reason}).`;
    }

    function signature(m, i, chat) {
        const r = rec(m);
        // only what this entry's html reads: the latest player line also shows whether its answer is booked yet; a reply
        // whether it comes after the latest player line (no raw global index: a new turn re-renders only the entries it touches)
        const lp = lastPlayerIndex(chat);
        const answered = i === lp ? `${chat.length}:${streamingIndex}:${chat.slice(i + 1).filter((x) => !x.is_user && rec(x)).length}:${untoldTurn(m, i, chat)}` : 0;
        return [m.mes?.length, m.mes?.slice(-24), m.extra?.display_text?.length, answered, m.swipe_id, m.swipes?.length, m.is_system, r?.events?.length, r?.extraction?.status, r?.extraction?.partial, i === streamingIndex,
            !m.is_user && !m.is_system && rereadableNow === i,
            i === lastReplyIndex(chat, chat.length), i === chat.length - 1, i > lp, prefs().chips].join('|');
    }

    function renderOne(i) {
        const chat = session.chat;
        const m = chat[i];
        let entry = nodes.get(i);
        if (!m) { entry?.el.remove(); nodes.delete(i); return; }
        const sig = signature(m, i, chat);
        if (entry && entry.sig === sig) return;
        if (!entry) {
            const el = document.createElement('article');
            el.className = 'avc-entry';
            el.dataset.index = String(i);
            const next = [...nodes.keys()].filter((k) => k > i).sort((a, b) => a - b)[0];
            if (next !== undefined) root.insertBefore(el, nodes.get(next).el); else root.append(el);
            entry = { el, sig: null };
            nodes.set(i, entry);
        }
        entry.el.className = `avc-entry avc-k-${kindOf(m, i)}${i === streamingIndex ? ' avc-streaming' : ''}`;
        entry.el.setAttribute('aria-busy', String(i === streamingIndex));
        entry.el.innerHTML = html(m, i, chat);
        entry.sig = sig;
    }

    /** Bring the log in line with the transcript (cheap: only changed entries are rendered). */
    // the reply 'Apply again' can read again: one look per sync, not one per entry
    let rereadableNow = -1;
    function sync() {
        const chat = session.chat;
        rereadableNow = session.rereadable?.() ?? -1;
        for (const k of [...nodes.keys()]) if (k >= chat.length) { nodes.get(k).el.remove(); nodes.delete(k); }
        for (let i = 0; i < chat.length; i++) renderOne(i);
        notices();
    }

    /**
     * Streaming: only the prose of one entry changes, no chips or tools until it is done. Deltas are drawn at most once
     * a frame (a long reply would otherwise be re-rendered whole for every token).
     */
    let pending = null;
    const raf = globalThis.requestAnimationFrame || ((f) => setTimeout(f, 16));
    function draw() {
        const p = pending; pending = null;
        if (!p) return;
        const entry = nodes.get(p.index);
        const prose = entry?.el.querySelector('.avc-prose');
        if (!prose) { renderOne(p.index); return; }
        prose.innerHTML = proseHtml(p.text);
        entry.el.classList.add('avc-streaming');
        entry.el.setAttribute('aria-busy', 'true');
    }
    function stream(index, text) {
        streamingIndex = index;
        if (!pending) raf(draw);
        pending = { index, text };
    }
    function streamEnd() { pending = null; const i = streamingIndex; streamingIndex = null; if (i != null) { const e = nodes.get(i); if (e) e.sig = null; } }

    root.addEventListener('click', (e) => {
        const b = e.target.closest('[data-act]');
        if (!b || b.disabled) return;
        act(b.dataset.act, { index: Number(b.dataset.index), k: Number(b.dataset.k) });
    });
    // the session's transient notices (offline refusal, dropped action, failed narration): after the log, never in it
    const tail = document.createElement('div');
    tail.className = 'avc-notices';
    tail.setAttribute('aria-live', 'assertive');
    function notices() {
        if (!tail.isConnected) root.after(tail);
        const list = session.notices();
        // a dismissed or new notice changes whether the last player line offers 'Narrate it' itself
        if (session.chat.length) renderOne(session.chat.length - 1);
        tail.innerHTML = list.map((n) => {
            const bad = ['narration_failed', 'error', 'blocked'].includes(n.kind);
            const again = ['narration_failed', 'stopped', 'cut'].includes(n.kind) ? ' <button class="avc-btn avc-small" data-act="renarrate">Narrate again</button>' : '';
            return `<div class="avc-notice${bad ? ' avc-bad' : ''}" data-notice="${n.id}">${esc(n.text)}${again} <button class="avc-btn avc-small avc-ghost" data-act="dismiss" data-index="${n.id}" aria-label="Dismiss">✕</button></div>`;
        }).join('');
    }
    tail.addEventListener('click', (e) => {
        const b = e.target.closest('[data-act]');
        if (!b) return;
        if (b.dataset.act === 'dismiss') { session.dismissNotice(Number(b.dataset.index)); notices(); return; }
        act(b.dataset.act, {});
    });
    function reset() { nodes.clear(); root.innerHTML = ''; streamingIndex = null; notices(); }
    return { sync, stream, streamEnd, reset, renderOne, notices };
}
