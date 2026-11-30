// Probe 8 (question 6): a rest cut short by PULSE with later steps in the same message (the rule GPR2 refers to).
// The same scripted turns on .270 and .275; the output is compared block by block.
import { engine, rootOf, U20, SC, scripted, forcePulse, say, sys, reply, ex, panelLines, card, summary, replySummary, show, outcomeOf } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const HALL = 'loc.alderwatch.guild_hall', STALL = 'loc.alderwatch.provisioners_stall_on_the_north_row_of_the_market';
const QUEST = 'quest.clear_the_old_crown_catacombs_level_1';
const norm = (chat, i) => (E.rec(chat[i])?.events || []).filter((e) => !['turn.begun', 'extract.applied', 'memory.recorded'].includes(e.t)).map((e) => e.t + ':' + JSON.stringify(e.d, (k, v) => (['ms', 'input_hash', 'perf'].includes(k) ? undefined : v)).slice(0, 300));
async function run(label, scenario, text, plan, { force, extraction = null, prose = 'He rests.' } = {}) {
    await forcePulse(E.content, force, async () => {
        const chat = structuredClone(scenario);
        const before = E.foldChat(chat).state;
        const r = text.startsWith('#') ? await sys(E, chat, text) : await say(E, chat, text, plan);
        const u = chat.length - 1;
        const o = outcomeOf(E, chat, u);
        const mid = E.foldChat(chat).state;
        const out = { action: r.action, player: summary(E, chat, u), lines: [...(o?.actions || []), ...(o?.extra || [])].map((l) => l.slice(0, 200)), interrupt: o?.auth?.pulse?.interrupt || null,
            minutesAtPlayerTurn: mid.clock.minute - before.clock.minute, coinMid: mid.entities.pc.sheet.coin_cp, events: norm(chat, u), panelsUser: r.panels || null };
        if (r.action === 'context' && extraction) {
            await reply(E, chat, prose, extraction);
            const a = chat.length - 1, s = E.foldChat(chat).state;
            Object.assign(out, { at: s.scene.at, coin: s.entities.pc.sheet.coin_cp, quest: Object.values(s.quests).filter((q) => q.status !== 'listed' && q.status !== 'expired').map((q) => q.status), minutes: s.clock.minute - before.clock.minute, reply: replySummary(E, chat, a), panel: panelLines(chat, a), card: card(E, chat, u, a)?.items });
        }
        show(label, out);
    });
}
const s10 = SC.s10_charakter.chat, s05 = SC.s05_pulse_halt.chat;
const REST = (min) => ({ type: 'activity', kind: 'rest', what: null, minutes: min, until: null, learn: null, learn_rank: null, teacher: null, tags: null, aspects: null, material: null });
const TI = { type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' };
// R1: rest, then go and turn in; the window opens with danger (exposed place: the rest is cut short)
await run('R1 rest 120 + go hall + turn-in, OPEN danger', s10, 'I rest for two hours, then walk to the guild hall and turn the contract in.',
    [{ seq: 1, ...REST(120), quote: 'I rest for two hours' }, { seq: 2, type: 'go', to: HALL, quote: 'walk to the guild hall' }, { seq: 3, ...TI }],
    { force: { open: true, kind: 'danger' }, extraction: { scene: 'here', expected: { 1: { minutes: 0, done: true } }, deltas: [], memory: null }, prose: 'Men come out of the trees while he dozes.' });
await run('R2 rest 120 + go hall + turn-in, closed', s10, 'I rest for two hours, then walk to the guild hall and turn the contract in.',
    [{ seq: 1, ...REST(120), quote: 'I rest for two hours' }, { seq: 2, type: 'go', to: HALL, quote: 'walk to the guild hall' }, { seq: 3, ...TI }],
    { force: { open: false }, extraction: ex({ 1: { minutes: 0, done: true }, 2: true, 3: { handled_by: null } }, [{ type: 'arrive', at: HALL, with: null, forced_by: null }]), prose: 'He rests, then walks to the hall.' });
await run('R3 rest 20 (under 30: at its end) + pay + go, OPEN danger', s10, 'I rest twenty minutes, then go to the stall.',
    [{ seq: 1, ...REST(20), quote: 'I rest twenty minutes' }, { seq: 2, type: 'go', to: STALL, quote: 'go to the stall' }],
    { force: { open: true, kind: 'danger' }, extraction: { scene: 'here', expected: { 1: { minutes: 0, done: true } }, deltas: [], memory: null } });
await run('R4 go hall, then rest (arrival pending), closed', s10, 'I walk to the guild hall and rest there for an hour.',
    [{ seq: 1, type: 'go', to: HALL, quote: 'I walk to the guild hall' }, { seq: 2, ...REST(60), quote: 'rest there for an hour' }],
    { force: { open: false }, extraction: ex({ 1: true, 2: { minutes: 0, done: false } }, [HALL]) });
await run('R5 #rest 120 on the road (s05), OPEN danger', s05, '#rest 120', null, { force: { open: true, kind: 'danger' } });
await run('R6 #rest 120 at the gate (s10), closed', s10, '#rest 120', null, { force: { open: false } });
await run('R7 #rest until morning at the gate (s10), OPEN obstacle', s10, '#rest until morning', null, { force: { open: true, kind: 'obstacle' } });
// inside the dungeon (U20@48): rest + go out + turn-in
const UQ = 'quest.clear_old_crown_catacombs_level_1';
await run('R8 U20 inside: rest 60 + go hall + turn-in, forced open danger', U20.chat.slice(0, 49), 'I rest an hour, then go to the guild hall and turn the contract in.',
    [{ seq: 1, ...REST(60), quote: 'I rest an hour' }, { seq: 2, type: 'go', to: HALL, quote: 'go to the guild hall' }, { seq: 3, type: 'quest.turn_in', quest: UQ, quote: 'turn the contract in' }],
    { force: { open: true, kind: 'danger' }, extraction: { scene: 'here', expected: { 1: { minutes: 0, done: true }, 2: { arrived: false }, 3: { handled_by: null } }, deltas: [], memory: null } });
