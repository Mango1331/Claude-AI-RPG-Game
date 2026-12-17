// Mechanikrunde nach dem Naturtest (Paket 0, ENT-426/427): replay one original player turn of a natural OpenRouter run
// (tests/replay/naturtest/, built by tools/replay/build_naturtest.mjs) through an engine, with the run's recorded planner
// and extractor answers. The prefix before the turn is the original chat (its recorded events fold as played); the turn
// itself is run anew: the player message through prepareGenerationAsync, then, when the run has it, the recorded narrator
// reply through the extraction with its recorded extractor answers. Returns the folded state before and after and the
// events of both messages. A request the recording does not hold is a visible replay error (REPLAY_UNSCRIPTED).
//   node tools/replay/naturtest.mjs <run-id> <turn> [--engine <dir>] [--no-reply]   print the turn's events
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { engineAt } from './replay.mjs';
import { hasTradeContract, tradeText } from './contract_s3.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
export const NATURTEST_DIR = path.join(root, 'tests/replay/naturtest');
const cache = new Map();
/** A run of the corpus: {id, source, sha256, messages, answers}. An id with a slash is a file of that form elsewhere
 * (Mechanik-Naturtest: the Phase-1 originals of tests/replay/fixtures/mechnt, kept out of the corpus' chain runs). */
export function loadNaturtest(id) {
    if (!cache.has(id)) cache.set(id, JSON.parse(gunzipSync(fs.readFileSync(id.includes('/') ? path.resolve(root, id) : path.join(NATURTEST_DIR, `${id}.json.gz`)))));
    return cache.get(id);
}
/** The chat index of the n-th player message (the evaluation's turn, 1-based). */
export function userIndex(run, turn) {
    const users = run.messages.map((m, i) => (m.is_user ? i : -1)).filter((i) => i >= 0);
    if (turn < 1 || turn > users.length) throw new Error(`${run.id}: no player turn ${turn}`);
    return users[turn - 1];
}
function scripted(answers = [], convert = null) {
    const queue = [...answers];
    const asked = [], prompts = [];
    const role = (p) => String(p).replace(/_(?:repair|recovery|emergency)$/, '');
    const llm = async ({ purpose, messages }) => {
        asked.push(purpose);
        prompts.push({ purpose, messages });
        const next = queue.shift();
        if (!next || role(next.purpose) !== role(purpose)) throw Object.assign(new Error(`replay: recorded ${next?.purpose || 'nothing'}, asked ${purpose}`), { code: 'REPLAY_UNSCRIPTED' });
        if (next.error) throw Object.assign(new Error('replayed provider error'), { code: 'LLM_PROVIDER' });
        return convert ? convert(next.content, purpose) : next.content;
    };
    return { llm, asked, prompts, unused: () => queue.length };
}

/**
 * Chain mode (Mechanikrunde P6, gekoppelte Originalketten): a recorded answer names the ids of the state it was made in.
 * Where the chain's state made the same thing under another id (N4 B lays a hunting ground in the town's Umland,
 * loc.glassmere.umland.the_reed_beds… instead of realm.caelreth.the_reed_beds…), an id the state does not know becomes
 * the one id the state knows with the same name in the original's own state at that point (a creature the chain made under
 * another population id), else with the same last name segment, of the same kind (loc/realm, mon, npc, obj, quest). The
 * recordings stay as they are; nothing else of an answer changes. Returns the answers and the ids it carried over.
 */
export function carryIds(answers, state, original = null) {
    const known = new Set([...Object.keys(state.places || {}), ...Object.keys(state.entities || {}), ...Object.keys(state.quests || {}), ...Object.keys(state.objects || {})]);
    const kind = (x) => (/^(?:loc|realm|area)\./.test(x) ? 'place' : x.split('.')[0]);
    const tail = (x) => x.split('.').at(-1);
    const byTail = new Map();
    for (const k of known) { const key = `${kind(k)}:${tail(k)}`; byTail.set(key, byTail.has(key) ? null : k); }
    const carried = {};
    const out = (answers || []).map((a) => (typeof a.content !== 'string' ? a : { ...a, content: a.content.replace(/"((?:loc|realm|area|mon|npc|obj|quest)\.[A-Za-z0-9_.]+)"/g, (m, x) => {
        if (known.has(x)) return m;
        const name = (original?.entities?.[x] || original?.places?.[x])?.name;
        const same = name ? [...known].filter((k) => kind(k) === kind(x) && (state.entities?.[k] || state.places?.[k])?.name === name && (!state.entities?.[k] || state.entities[k].status !== 'dead' || original.entities?.[x]?.status === 'dead')) : [];
        const to = same.length === 1 ? same[0] : byTail.get(`${kind(x)}:${tail(x)}`);
        if (!to) return m;
        carried[x] = to;
        return `"${to}"`;
    }) }));
    return { answers: out, carried };
}

/**
 * Replay player turn `turn` of run `id` on engine E (tools/replay/replay.mjs engineAt). With `chat` (a chat of an earlier
 * replay: chain mode) the prefix is that chat instead of the original. Returns {chat, index, before, after, events,
 * replyEvents, action, asked, errors}. answers: planner answers in place of the recorded ones ({purpose, content}); text: his words in place of the recorded ones (with answers that quote them).
 * extracted: extractor answers of the reply in place of the recorded ones (the answer a corrected extractor prompt asks for).
 */
export async function replayTurn(E, id, turn, { reply = true, chat = null, answers = null, extracted = null, text = null, carry = false } = {}) {
    const run = loadNaturtest(id);
    const i = userIndex(run, turn);
    const prefix = chat ? chat.slice(0, i) : run.messages.slice(0, i);
    const copy = structuredClone(prefix);
    const user = structuredClone(run.messages[i]);
    const command = !!user.extra?.avereth?.command;
    delete user.extra.avereth;
    if (command) user.is_system = false;
    if (text != null) user.mes = text;
    copy.push(user);
    const errors = [];
    // answers: other planner answers for this turn (a counter-check of the same state, e.g. the plan the corrected
    // planner rule asks for); the recorded ones otherwise
    const carried = {};
    const carryOver = (list, at) => { if (!carry || !list) return list; const c = carryIds(list, E.host.foldChat(copy, at).state, E.host.foldChat(run.messages, at).state); Object.assign(carried, c.carried); return c.answers; };
    // Handel Stufe 3: ein Plan aus der Zeit vor cmd-2.0 auf das Angebotsbuch des Zustands vor dem Zug übersetzt (contract_s3.mjs)
    const trade3 = hasTradeContract(E.content.commandVocab) ? E.host.foldChat(copy, i).state : null;
    const plan = scripted(answers || carryOver(run.answers[i], i), trade3 ? (t, p) => (/^(?:plan|interpret)/.test(p) ? tradeText(t, trade3, E.content) : t) : null);
    let action = null, context = null;
    try { const prepared = await E.runtime.prepareGenerationAsync(copy, E.content, { llm: plan.llm }); action = prepared.action; context = prepared.context?.text ?? null; }
    catch (e) { errors.push(`plan: ${e.message}`); }
    const events = E.host.rec(copy[i])?.events || [];
    let replyEvents = [];
    const extract = scripted(extracted || (reply && run.messages[i + 1] && !run.messages[i + 1].is_user ? carryOver(run.answers[i + 1], i + 1) : run.answers[i + 1]));
    if (reply && run.messages[i + 1] && !run.messages[i + 1].is_user) {
        const narr = structuredClone(run.messages[i + 1]);
        delete narr.extra.avereth;
        copy.push(narr);
        try { if (E.runtime.processReplyAny(copy, i + 1, E.content).extract) await E.runtime.runExtraction(copy, i + 1, E.content, extract.llm); }
        catch (e) { errors.push(`extract: ${e.message}`); }
        replyEvents = E.host.rec(copy[i + 1])?.events || [];
    }
    const before = E.host.foldChat(copy, i).state;
    const folded = E.host.foldChat(copy);
    if (folded.errors?.length) errors.push(...folded.errors.map((e) => `fold: ${e.message || e}`));
    return { chat: copy, index: i, before, after: folded.state, events, replyEvents, action, context, asked: [...plan.asked, ...extract.asked], prompts: [...plan.prompts, ...extract.prompts], errors, carried };
}

/** Replay player turns from..to in a chain: each on the chat the previous replay left (narrator texts stay the original). */
export async function replayChain(E, id, from, to, opts = {}) {
    let chat = null;
    const turns = [];
    for (let t = from; t <= to; t++) {
        const r = await replayTurn(E, id, t, { ...opts, chat });
        const run = loadNaturtest(id);
        // keep the rest of the original after this turn's messages so the next prefix has the same shape
        chat = [...r.chat, ...structuredClone(run.messages.slice(r.chat.length))];
        turns.push(r);
    }
    return turns;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    const args = process.argv.slice(2);
    const opt = (f) => (args.includes(f) ? args[args.indexOf(f) + 1] : null);
    const [id, turn] = args;
    const E = await engineAt(path.resolve(opt('--engine') || root));
    const r = await replayTurn(E, id, Number(turn), { reply: !args.includes('--no-reply') });
    const show = (e) => `${e.t} ${JSON.stringify(e.d).slice(0, 220)}`;
    console.log(`${id} turn ${turn} (chat #${r.index}) engine ${E.version}; asked ${r.asked.join(',')}; errors ${JSON.stringify(r.errors)}`);
    console.log('-- player message events'); for (const e of r.events) console.log('  ', show(e));
    console.log('-- reply events'); for (const e of r.replyEvents) console.log('  ', show(e));
    console.log('-- at', r.before.scene?.at, '->', r.after.scene?.at, 'minute', r.before.clock?.minute, '->', r.after.clock?.minute);
}
