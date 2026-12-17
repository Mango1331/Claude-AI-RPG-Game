// The natural NPC/PULSE pilot 01 (09.11.2026, build .174, runner 2a8b54e; main testrun_10b/npc-20261109-160250Z):
// its 141 original chat messages with their records (the narrator's reasoning text left out). A case replays one
// message the way tools/replay does: the chat up to it, its own record removed, the product reprocessing it with the
// model answers the original record holds (the extractor's final answer, the planner's raw answers).
import fs from 'node:fs';
import zlib from 'node:zlib';
import { foldChat, rec } from '../../src/host.js';
import { hasTradeContract, tradeText } from '../../tools/replay/contract_s3.mjs';
import { processReplyAny, runExtraction, prepareGenerationAsync } from '../../src/v4/runtime.js';
// ADAPTED (Arch-P3, area model): the pilot recording's hunts predate areas (no migration of old saves); exactly they are excepted
import { validateRecorded as validateState } from '../helpers/area_model.js';
import { linesModel } from './adapted/runtime.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)

export const pilot = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/pilot01_npc_pulse.json.gz', import.meta.url))));

/** The chat before message i plus message i without its record. */
export function upTo(i) {
    const chat = structuredClone(pilot.slice(0, i + 1));
    delete chat[i].extra.avereth;
    return chat;
}
/**
 * .190 (A2, D2): T61's player turn as an explicit ride ("I ride with the carter to the crossroads"): the original plan
 * had only the GO to the yard, and a question to the carter moves nobody, so the reply's arrival at the crossroads
 * cairn is not his step. Tests of what follows that arrival (K5, K6a) give the turn the step they presuppose.
 */
export function withRide(chat, i = 121) {
    const o = chat[i].extra.avereth.events.find((e) => e.t === 'outcome.recorded').d.outcome;
    o.auth.gos.push({ seq: 2, to: null, name: 'the crossroads cairn on the south road', hall: false, newName: 'the crossroads cairn on the south road' });
    return chat;
}
/** Reprocess the narrator reply i with an extractor answer (default: the original final answer). */
export async function replyCase(content, i, { answer = null, chat = null } = {}) {
    const c = chat || upTo(i);
    const raw = answer ?? JSON.stringify(pilot[i].extra.avereth.extraction.raw);
    const p = processReplyAny(c, i, content, {});
    if (p.extract) await runExtraction(c, i, content, linesModel(async () => (typeof raw === 'function' ? raw() : raw))); // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
    return { chat: c, r: rec(c[i]) };
}
/** Reprocess the player message i with the planner's original raw answers. */
export async function playerCase(content, i, { answers = null, chat = null } = {}) {
    const c = chat || upTo(i);
    const queue = [...(answers || pilot[i].extra.avereth.plan?.raw || [])];
    // Handel Stufe 3: ein Plan aus der Zeit vor cmd-2.0 auf das Angebotsbuch des Zustands vor der Nachricht (contract_s3.mjs)
    const before = hasTradeContract(content.commandVocab) ? foldChat(c.slice(0, i)).state : null;
    const llm = async (req) => { const t = queue.length ? queue.shift() : '{}'; return before && /^(?:plan|interpret)/.test(req?.purpose || '') ? tradeText(t, before, content) : t; };
    const res = await prepareGenerationAsync(c, content, { type: 'normal', settings: {}, llm });
    return { chat: c, r: rec(c[i]), res };
}
/**
 * Arch P1C (gesondert gekennzeichnete Anpassung): T82's extractor reported 300 for the Primer's "three silver" (30), a
 * coin-conversion slip the old engine corrected to the words. With one coin a number other than its price words is no
 * price (no ladder to slip on), so the chains give T82 the story's own 30, the price A0 booked.
 */
export const P1C_ANSWERS = Object.freeze({
    82: (() => {
        const a = structuredClone(pilot[82].extra.avereth.extraction.raw);
        for (const d of a.deltas) if (d.type === 'offer') for (const l of d.lines) if (/primer/i.test(l.what) && l.price_gold === 300) l.price_gold = 30;
        return JSON.stringify(a);
    })(),
});
/**
 * Reprocess the original messages from..to in order on one chat (each with its original model answers, or the given
 * ones by index), so that what an earlier message now books (an offer, a link) is what the later ones meet.
 */
export async function chainCase(content, from, to, { chat = null, answers = {}, mes = {} } = {}) {
    const c = chat || structuredClone(pilot.slice(0, from));
    for (let i = from; i <= to; i++) {
        const m = structuredClone(pilot[i]);
        if (mes[i] != null) m.mes = mes[i];
        const had = m.extra?.avereth;
        if (m.extra) delete m.extra.avereth;
        c.push(m);
        if (!had || (m.is_system && !m.is_user)) { if (had) m.extra.avereth = structuredClone(had); continue; }
        if (m.is_user) await playerCase(content, i, { chat: c, answers: answers[i] || null });
        else await replyCase(content, i, { chat: c, answer: answers[i] || P1C_ANSWERS[i] || null });
    }
    return c;
}
export const events = (r, t) => (r?.events || []).filter((e) => (t instanceof RegExp ? t.test(e.t) : e.t === t));
export const rejected = (r, rule) => events(r, 'delta.rejected').filter((e) => !rule || e.d.rule === rule);
export function valid(chat, content) {
    const x = foldChat(chat);
    if (x.errors.length) throw new Error(`fold errors: ${x.errors.map((e) => e.message || e).join('; ')}`);
    const problems = validateState(x.state, content);
    if (problems.length) throw new Error(`validation: ${problems.slice(0, 3).join('; ')}`);
    return x.state;
}
