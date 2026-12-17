// Fachplan Reise/Ort/Szene (main: recherche/AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE.md, Fassung 3.1) E0: the
// movement chain. One turn over the full data path the extension runs:
//   planner (scripted answer) -> commands/PULSE -> narrator block -> reply -> extractor (scripted answer) -> parser
//   -> World -> fold -> persistView/JSON/fold -> the next turn's narrator block (WHERE, CORRECTIONS), the prompt
//   history the narrator reads, the player's panel and turn card.
// Archived chats keep their own records up to the turn a case replays (the prefix folds as it was saved); the turn
// itself and everything after it runs through the current runtime. A replaced answer is the case's own variant: an
// archived answer stays as it was recorded (a repaired one is marked), a contract or failure variant is named in the
// case. No provider is called.
import fs from 'node:fs';
import zlib from 'node:zlib';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec, projectPromptHistory } from '../../src/host.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { persistView } from '../../src/v4/persist_view.js';
import { turnChanges } from '../../src/ui/model/turn_changes.js';
import { travelOptions } from '../../src/v4/travel_options.js';
import { placeName, lineage } from '../../src/v4/domain.js';
import { narratedInside, holderOf, placeIdentity } from '../../src/v4/place_refs.js';
import { actionPrefix } from '../../src/action_input.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs';
import { hasTradeContract, tradeText } from '../../tools/replay/contract_s3.mjs';

export const content = await loadProductContent();

/** An archived SillyTavern chat (.jsonl, gzipped or not; the first line is the chat metadata) as its messages. */
export function loadChat(url) {
    const raw = fs.readFileSync(url);
    const text = String(url).endsWith('.gz') ? zlib.gunzipSync(raw).toString('utf8') : raw.toString('utf8');
    return text.split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
}

/** The record a message (or one of its swipes) carries. */
export function recordOf(msg, swipe = null) {
    if (swipe == null || !Array.isArray(msg.swipe_info)) return rec(msg);
    return msg.swipe_info[swipe]?.extra?.avereth || null;
}

/** The prose of a reply (or of one of its swipes). */
export function proseOf(msg, swipe = null) {
    return swipe == null || !Array.isArray(msg.swipes) ? msg.mes : msg.swipes[swipe];
}

/**
 * The model answers a message's own record archived, in request order: a player message's planner answers (with the
 * purposes the record names), a reply's extractor answer. A repaired extraction archived only its final answer: it is
 * played as the one answer and marked `repaired`.
 */
export function archivedAnswers(msg, swipe = null) {
    const r = recordOf(msg, swipe) || {};
    if (msg.is_user) {
        const calls = r.plan?.llm || [];
        return (r.plan?.raw || []).map((text, i) => ({ purpose: calls[i]?.purpose || (i ? 'plan_repair' : 'plan'), content: text }));
    }
    if (r.extraction?.raw) return [{ purpose: 'extract', content: JSON.stringify(r.extraction.raw), ...(r.extraction.repaired ? { repaired: true } : {}) }];
    return [];
}

/** The extractor answer object a reply (or swipe) archived. */
export function archivedReport(msg, swipe = null) {
    return structuredClone(recordOf(msg, swipe)?.extraction?.raw || null);
}

/** A fresh copy of a message without its record (the turn it starts is played again). */
export function bare(msg, { prose = null } = {}) {
    const m = structuredClone(msg);
    if (m.extra) { delete m.extra.avereth; delete m.extra.display_text; }
    delete m.avereth_prior_display;
    if (!m.is_user) {
        const text = prose ?? m.mes;
        m.mes = text;
        delete m.swipes; delete m.swipe_info; delete m.swipe_id;
    }
    return m;
}

/** A scripted model: the answers in order; a request of another role, or one too many, fails the case. */
export function scripted(answers, where = '', map = null) {
    const queue = [...answers];
    const asked = [];
    const llm = async ({ purpose }) => {
        asked.push(purpose);
        const next = queue.shift();
        if (!next) throw new Error(`movement chain: no scripted answer for ${purpose}${where ? ` at ${where}` : ''}`);
        const role = (p) => String(p).replace(/_(?:repair|recovery|emergency)$/, ''); // Arch-P4: the emergency retry
        if (role(next.purpose) !== role(purpose)) throw new Error(`movement chain: scripted ${next.purpose}, asked ${purpose}${where ? ` at ${where}` : ''}`);
        const text = typeof next.content === 'string' ? next.content : JSON.stringify(next.content);
        // ADAPTED MOCK (Arch-P4): a recorded extractor answer of the old envelope is converted to JSON Lines
        // (tools/extract_adapter.mjs; no engine path); JSON Lines and any other text pass unchanged
        return role(purpose) === 'extract' ? toJsonLines(text) : map ? map(text, purpose) : text;
    };
    return { llm, asked, left: () => queue.length, rest: () => queue.map((x) => x.purpose) };
}

const PLAN = (commands) => ({ purpose: 'plan', content: JSON.stringify({ commands }) });
const EXTRACT = (report) => ({ purpose: 'extract', content: typeof report === 'string' ? report : JSON.stringify(report) });
export { PLAN, EXTRACT };

/**
 * One player turn through the runtime: the player message (planner answers) and its reply (prose, extractor answers).
 * @param chat the chat before the turn (kept)
 * @param player the player message (its record is dropped) or a text
 * @param reply the reply message (record dropped) or its prose
 * @returns the chat with both messages, the indices and what was asked
 */
export async function playTurn(chat, player, reply, { plan = null, extract = null } = {}) {
    const out = structuredClone(chat);
    const u = out.length;
    out.push(typeof player === 'string' ? { name: 'You', is_user: true, is_system: false, send_date: '', mes: player, extra: {} } : bare(player));
    // a HUD input binds to the chat it was given on (the extension sets the same revision when it books the input)
    if (out[u].extra?.avereth_action_input) out[u].extra.avereth_action_input.base_revision = actionPrefix(out, u);
    // Handel Stufe 3: ein Plan aus der Zeit vor cmd-2.0 auf das Angebotsbuch des Zustands vor dem Zug übersetzt
    // (tools/replay/contract_s3.mjs; ein Plan in cmd-2.0 bleibt unverändert)
    const before = hasTradeContract(content.commandVocab) ? foldChat(chat).state : null;
    const p = scripted(plan ?? archivedAnswers(typeof player === 'string' ? out[u] : player), `M${u}`,
        before ? (text, purpose) => (/^(?:plan|interpret)/.test(purpose) ? tradeText(text, before, content) : text) : null);
    const prep = await prepareGenerationAsync(out, content, { type: 'normal', llm: p.llm });
    // Handel Stufe 3: a plan the old engine had repaired can be valid translated; its repair answer is left over then
    assert.equal(p.rest().filter((x) => !(before && /_repair$/.test(x))).length, 0, `movement chain: unused planner answers at M${u}`);
    const x = out.length;
    out.push(typeof reply === 'string' ? { name: 'Avereth Engine Test v4', is_user: false, is_system: false, send_date: '', mes: reply, extra: {} } : bare(reply));
    processReplyAny(out, x, content, {});
    const e = scripted(extract ?? archivedAnswers(typeof reply === 'string' ? out[x] : reply), `M${x}`);
    await runExtraction(out, x, content, e.llm);
    return { chat: out, u, x, prep, asked: { plan: p.asked, extract: e.asked } };
}

/** The extractor answer's claims of where he got: every arrive (place id or new name) and every receipt's place. */
export function toldPlaces(report, state = null) {
    const out = [];
    // a new place the report says is a known place (realizes = its id: a Dungeon's gate, Fachplan §4.4 I3) is that place
    for (const d of report?.deltas || []) if (d?.type === 'arrive' && !d.forced_by && d.at) out.push(typeof d.realizes === 'string' && state?.places?.[d.realizes] ? d.realizes : d.at);
    for (const e of Object.values(report?.expected || {})) if (e?.at) out.push(e.at);
    return out;
}

const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
/**
 * Whether a told place is where he stands or on his line (the same id, or a place of that name). With the places the
 * reply booked him at (`moved`), the place around him counts only once the reply moved him (the hall of the town he
 * set out for); standing still inside it is not being out in it (the town around the guild hall he did not leave).
 */
export function placeBooked(state, told, moved = null) {
    const line = moved && !moved.length ? [state.scene.at] : lineage(state, state.scene.at) || [state.scene.at];
    const ids = [...line, ...(moved || [])];
    if (typeof told === 'string') return ids.includes(told);
    // Arch-Paket 2 (Fachplan §13.3.3): an inside told in a persistent place outside a Dungeon is that place, by the
    // engine's own rule (place_refs.js narratedInside/holderOf)
    const p0 = told?.new?.parent;
    const parent = typeof p0?.new === 'string' ? Object.keys(state.places || {}).find((id) => norm(state.places[id].name) === norm(p0.new))
        : p0 && typeof p0 === 'object' ? placeIdentity(state, p0, content) : p0;
    if (typeof parent === 'string' && narratedInside(state, told.new.kind, parent, true)) return ids.includes(holderOf(state, parent));
    const name = norm(told?.new?.name || told?.name);
    return !!name && ids.some((id) => norm(state.places?.[id]?.name) === name);
}
/** A told place as words. */
export function toldName(state, told) {
    return typeof told === 'string' ? (state.places?.[told] ? placeName(state, told) : told) : told?.new?.name || told?.name || null;
}

/**
 * What the end of a reply shows and leaves (AK1–AK5): the folded state and its save round trip, the player's panel
 * and turn card, the next turn's narrator block (a plain look around, no command) and the prompt history.
 */
export async function observe(chat, x, { next = '*i look around*', nextPlan = PLAN([]) } = {}) {
    const reply = chat[x];
    const r = rec(reply);
    const u = chat.slice(0, x).findLastIndex((m) => m.is_user);
    const before = foldChat(chat, u).state;
    const { state, errors } = foldChat(chat, x + 1);
    const saved = JSON.parse(JSON.stringify(persistView(chat.slice(0, x + 1))));
    const reloaded = foldChat(saved);
    const card = turnChanges(before, state, rec(chat[u]), r, content);
    const nextChat = [...structuredClone(chat.slice(0, x + 1)), { name: 'You', is_user: true, is_system: false, send_date: '', mes: next, extra: {} }];
    const s = scripted([nextPlan], 'next turn');
    const prep = await prepareGenerationAsync(nextChat, content, { type: 'normal', llm: s.llm });
    const block = prep?.context?.text || '';
    const history = structuredClone(nextChat);
    projectPromptHistory(history, { keepTurns: 0 });
    const replyText = history.find((m) => !m.is_user && typeof m.mes === 'string' && m.mes.startsWith(String(reply.mes).slice(0, 40)))?.mes || '';
    return {
        state, errors, reloaded: reloaded.state, reloadErrors: reloaded.errors, record: r, before,
        panel: String(r?.panel || ''), card: card.items || [], cardDetails: card.details || [],
        next: prep, block, where: block.split('\n').filter((l) => /^(?:WHERE|Standpoint|TRAVEL THIS TURN|NOT HERE)\b/.test(l)),
        corrections: (block.match(/CORRECTIONS[^\n]*\n((?:- [^\n]*\n?)*)/)?.[1] || '').split('\n').filter(Boolean),
        historyMark: replyText.match(/\[ENGINE:[^\]]*\]/)?.[0] || null,
        travel: travelOptions(state, content),
    };
}

/** AK1: one consistent end state – no fold error, the save round trip folds to the same state, his place exists, no
 * second place of the same name and parent, and nothing of the named unreached things is with him. */
export function assertAK1(o, { notWithPc = [] } = {}) {
    assert.deepEqual(o.errors, [], 'AK1: fold errors');
    assert.deepEqual(o.reloadErrors, [], 'AK1: fold errors after the save round trip');
    assert.equal(JSON.stringify(o.reloaded), JSON.stringify(o.state), 'AK1: the saved chat folds to another state');
    assert.ok(o.state.places?.[o.state.scene.at], 'AK1: his place is not in the place book');
    const seen = new Map();
    for (const p of Object.values(o.state.places || {})) {
        const k = `${p.parent || ''}|${norm(p.name)}`;
        assert.ok(!seen.has(k), `AK1: second place of the same name: ${p.id} and ${seen.get(k)}`);
        seen.set(k, p.id);
    }
    for (const who of notWithPc) {
        const ids = typeof who === 'function' ? Object.keys(o.state.entities).filter((id) => who(o.state.entities[id], id)) : [who];
        for (const id of ids) assert.ok(!o.state.scene.present.includes(id), `AK1: ${id} is with him although its place was not reached`);
    }
}

/** AK2: the next turn builds on the booked state: a narrator block, travel options from the booked place, no repair. */
export function assertAK2(o) {
    assert.equal(o.next?.action, 'context', `AK2: the next turn gave no narrator block (${o.next?.action})`);
    assert.ok(o.block.length > 0, 'AK2: empty narrator block');
    assert.ok(Array.isArray(o.travel?.options || o.travel), 'AK2: no travel options');
}

/** The told places of a report that the end state did not book. */
export function missed(o, report) {
    const moved = (o.record?.events || []).filter((e) => e.t === 'scene.moved' && e.d?.at).map((e) => e.d.at);
    return toldPlaces(report, o.state).filter((t) => !placeBooked(o.state, t, moved));
}

/** No line the player or the next narrator reads says that the place he stands at was not reached. */
export function assertNoSelfContradiction(o) {
    const at = o.state.scene.at;
    const own = new Set([norm(placeName(o.state, at)), norm(String(at).replace(/^(?:loc|realm)\./, '').replace(/[._]/g, ' '))]);
    const lines = [...o.panel.split('\n'), ...o.card.map((i) => i.text), ...o.where, o.historyMark || ''];
    const named = [/;\s*([^;]+?) (?:was|were) not reached/i, /last reply's ([^;]+?) (?:was|were) not reached/i, /did not reach ([^;\]]+?)[;\]]/i, /Reise unterbrochen: (.+?) nicht erreicht/i];
    for (const l of lines) for (const re of named) {
        const m = l.match(re);
        if (m) assert.ok(!own.has(norm(m[1])), `contradiction: a line says the place he stands at was not reached: ${l}`);
    }
}

/** AK3: the next narrator knows where he is; when the reply told him somewhere he did not get, the block and the
 * prompt history say so. */
export function assertAK3(o, report = null) {
    assertNoSelfContradiction(o);
    const here = placeName(o.state, o.state.scene.at);
    assert.ok(o.where.some((l) => l.startsWith('WHERE') && l.includes(here)), `AK3: WHERE does not name ${here}: ${o.where.join(' | ')}`);
    const gone = report ? missed(o, report) : [];
    if (gone.length) {
        assert.ok(o.where.some((l) => /not reached|did not get|is at\b/i.test(l)) || o.corrections.some((l) => /still (?:in|at)|not reached|did not get/i.test(l)),
            `AK3: the next block does not say that ${gone.map((t) => toldName(o.state, t)).join(', ')} was not reached`);
        assert.ok(o.historyMark, 'AK3: the prompt history does not mark the reply whose arrival was not booked');
    }
}

/** AK4: what the reply told and the engine did not book is said to the player in the same turn: an unreached place,
 * and the things of the reply the engine dropped for the scene they were told at (scene_context) – those only behind
 * an unreached place, never silently next to a booked arrival. E2: things told at another place he never set out for
 * (no told arrival there) may fall too, when the player's panel line and turn card say so in the same turn (§4.9). */
export function assertAK4(o, report = null) {
    assertNoSelfContradiction(o);
    const gone = report ? missed(o, report) : [];
    const lines = [o.panel, ...o.card.map((i) => i.text)].join('\n');
    const dropped = (o.record?.rejected || []).filter((x) => x.rule === 'scene_context');
    const said = /Part of the last reply was told at a place he did not reach/.test(o.panel) && o.card.some((i) => /^Nicht gebucht: Teile der Antwort an einem nicht erreichten Ort/.test(i.text));
    if (dropped.length) assert.ok(gone.length || said, `AK4: ${dropped.length} reported changes dropped for their scene (${dropped.map((x) => x.type).join(', ')}) although no told place was missed`);
    if (!gone.length) return;
    assert.ok(/NOT ARRIVED|Nicht angekommen|Reise unterbrochen|not reached/i.test(lines),
        `AK4: no player line for ${gone.map((t) => toldName(o.state, t)).join(', ')} (panel: ${o.panel.split('\n').filter((l) => /REFUSED|ARRIVED|CORRECT/i.test(l)).join(' | ') || '–'})`);
}
