// Shared probe library: loads an engine checkout by root path (p270 or p275 or the private copy) and offers the helpers
// of tests/ui/ui1_travel.test.js. Usage: const E = await engine(root)
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

export const R = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275';
export const P275 = `${R}/p275/avereth-engine`;
export const P270 = `${R}/p270/avereth-engine`;
export const MINE = `${R}/agents/quest-pay-travel/engine`;
export const rootOf = (a) => (a === '270' ? P270 : a === 'mine' ? MINE : !a || a === '275' ? P275 : a);

export async function engine(root) {
    const imp = (rel) => import(pathToFileURL(path.join(root, rel)).href);
    const helpers = await imp('tests/helpers.js');
    const content = await helpers.loadProductContent();
    const runtime = await imp('src/v4/runtime.js');
    const host = await imp('src/host.js');
    const ai = await imp('src/action_input.js');
    const out = { root, content, ...runtime, rec: host.rec, foldChat: host.foldChat, playerFacingLines: host.playerFacingLines, showPanel: host.showPanel,
        actionPrefix: ai.actionPrefix, validateActionSelection: ai.validateActionSelection, reconcileHudPlan: ai.reconcileHudPlan, hudCommands: ai.hudCommands, imp };
    try { const to = await imp('src/v4/travel_options.js'); Object.assign(out, { travelOptions: to.travelOptions, travelById: to.travelById, travelChoice: to.travelChoice, travelCommands: to.travelCommands }); } catch { /* .270 */ }
    try { const tc = await imp('src/ui/model/turn_changes.js'); out.turnChanges = tc.turnChanges; } catch { /* .270 */ }
    try { const pn = await imp('src/ui/model/panes.js'); out.questsModel = pn.questsModel; } catch { /* .270 */ }
    return out;
}

export const U20 = JSON.parse(gunzipSync(fs.readFileSync(`${P275}/tests/v4/fixtures/user20_270.json.gz`)));
export const SC = JSON.parse(gunzipSync(fs.readFileSync(`${P275}/tests/ui/fixtures/scenarios.json.gz`))).scenarios;

export function scripted(queue, calls = []) {
    return async ({ purpose }) => {
        calls.push(purpose);
        const next = queue.shift();
        if (next?.purpose !== purpose) throw new Error(`unexpected ${purpose} call (next: ${next?.purpose})`);
        return next.content;
    };
}
export async function scores(content, set, fn) {
    const was = { ...content.rules.checks.difficulty_scores };
    Object.assign(content.rules.checks.difficulty_scores, set);
    try { return await fn(); } finally { Object.assign(content.rules.checks.difficulty_scores, was); }
}
export async function forcePulse(content, force, fn) {
    const was = content.rules.pulse.force;
    content.rules.pulse.force = force;
    try { return await fn(); } finally { content.rules.pulse.force = was; }
}
export const NEVER = 1e9, ALWAYS = 0.0001;
export const outcomeOf = (E, chat, i) => E.rec(chat[i])?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
export const evs = (E, chat, i, t) => (E.rec(chat[i])?.events || []).filter((e) => e.t === t);

/** A free-text player message with a scripted plan. */
export async function say(E, chat, text, commands, { calls = [], extraAnswers = [] } = {}) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    const r = await E.prepareGenerationAsync(chat, E.content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands }) }, ...extraAnswers], calls) });
    return r;
}
/** A '#...' system message (no llm call expected unless given). */
export async function sys(E, chat, text, answers = []) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    return E.prepareGenerationAsync(chat, E.content, { type: 'normal', llm: scripted(structuredClone(answers)) });
}
/** A typed selection. mode hud_roleplay (no planner) or hud_free (plan given). */
export async function typed(E, chat, selection, { text = null, mode = 'hud_roleplay', plan = null, calls = [] } = {}) {
    const label = text ?? `Reise: ${selection.label || 'x'}`;
    const base = E.actionPrefix(chat);
    chat.push({ mes: label, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: base, encounter: null, mode, selection, text: label, label } } });
    return E.prepareGenerationAsync(chat, E.content, { type: 'normal', llm: scripted(plan ? [{ purpose: 'plan', content: JSON.stringify(plan) }] : [], calls) });
}
/** The narrator's reply and the extractor's reading of it. */
export async function reply(E, chat, prose, extract, { answers = null } = {}) {
    chat.push({ mes: prose, is_user: false, is_system: false, extra: {} });
    const i = chat.length - 1;
    const p = E.processReplyAny(chat, i, E.content, {});
    if (!p.extract) return { processed: p };
    const res = await E.runExtraction(chat, i, E.content, scripted(answers ?? [{ purpose: 'extract', content: JSON.stringify(extract) }]));
    return { processed: p, res };
}
export const arrive = (seqToAt, extra = {}) => ({ scene: 'here', expected: Object.fromEntries(Object.entries(seqToAt).map(([k, at]) => [k, at ? { arrived: true, at, with: null } : { arrived: false, at: null, with: null }])),
    deltas: Object.entries(seqToAt).filter(([, at]) => at).map(([k, at]) => ({ seq: Number(k), type: 'arrive', at, with: null, forced_by: null })), memory: null, ...extra });

/** The System panel lines shown to the player above a reply (display_text before the prose). */
export function panelLines(chat, i) {
    const msg = chat[i];
    const dt = String(msg.extra?.display_text || '');
    const head = msg.mes ? dt.split(msg.mes.slice(0, 20))[0] : dt;
    return head.replace(/<\/div>/g, '\n').replace(/<br>/g, '\n').replace(/<[^>]+>/g, '').split('\n').map((l) => l.trim()).filter(Boolean);
}
export function card(E, chat, u, a) {
    if (!E.turnChanges) return null;
    const m = E.turnChanges(E.foldChat(chat, u).state, E.foldChat(chat, a + 1).state, E.rec(chat[u]), a != null ? E.rec(chat[a]) : null, E.content);
    return { items: m.items.map((i) => i.text), details: m.details, world: m.world };
}
export function summary(E, chat, u) {
    const o = outcomeOf(E, chat, u);
    const r = E.rec(chat[u]);
    return {
        action_error: r?.action_error || (r?.interp?.failed ? `PLAN FAILED: ${r?.plan?.error || r?.interp?.error}` : null),
        resolutions: (o?.resolutions || []).map((x) => `${x.seq}:${x.type}:${x.status}${x.reason ? `(${x.reason})` : ''}${x.condition ? `[${x.condition}]` : ''}`),
        gos: (o?.auth?.gos || []).map((g) => `${g.seq}->${g.to || g.name}${g.stop ? ` stop=${g.stop}` : ''}${g.hall ? ' hall' : ''}`),
        conditionals: (o?.conditionals || []).map((k) => `${k.seq}:${k.kind}${k.kind === 'spring' ? `:${k.feature}:${k.success ? 'pass' : 'FAIL'}` : ''}${k.condition ? `[${k.condition}]` : ''}`),
        pulse: o?.auth?.pulse ? `${o.auth.pulse.rolled ? `rolled open=${o.auth.pulse.open} kind=${o.auth.pulse.kind}` : `no(${o.auth.pulse.reason})`} exp=${o.auth.pulse.exposure}` : null,
        booked: (r?.events || []).filter((e) => ['coin.changed', 'transaction.completed', 'quest.status', 'object.consumed', 'object.moved', 'time.advanced', 'xp.changed', 'decision.opened', 'decision.closed', 'offer.closed', 'item.changed', 'resource.changed'].includes(e.t)).map((e) => `${e.t}:${JSON.stringify(e.d).slice(0, 110)}`),
    };
}
export function replySummary(E, chat, a) {
    const r = E.rec(chat[a]);
    return {
        extraction: r?.extraction?.status,
        booked: (r?.events || []).filter((e) => ['scene.moved', 'coin.changed', 'transaction.completed', 'quest.status', 'object.consumed', 'cmd.expired', 'cmd.completed', 'time.advanced', 'xp.changed', 'check.recorded', 'decision.opened', 'decision.closed', 'proof.checked', 'resource.changed'].includes(e.t)).map((e) => `${e.t}:${JSON.stringify(e.d).slice(0, 120)}`),
        rejected: (r?.events || []).filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.item?.type}:${e.d.rule}`),
        system: r?.system || [],
    };
}
/** A realistic extraction: reached = {seq: true|false} (the GO's own target reached?), stops = the arrive deltas in order. */
export const ex = (reached, stops = [], extra = {}) => ({ scene: 'here', expected: Object.fromEntries(Object.entries(reached).map(([k, v]) => [k, typeof v === 'object' ? v : { arrived: !!v }])),
    deltas: stops.map((at, i) => (typeof at === 'string' ? { seq: i + 1, type: 'arrive', at, with: null, forced_by: null } : { seq: i + 1, ...at })), memory: null, ...extra });
export const show = (label, x) => console.log(`\n== ${label}\n${typeof x === 'string' ? x : JSON.stringify(x, null, 1)}`);
export { assert };
