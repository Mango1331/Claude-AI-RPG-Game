// Question 2: several traps. Synthetic hidden traps are added as events to the record of message 48 (as the existing test does).
import { content, FX, S4, S3, S2, S1, CATA, HALL, TOWN, NEVER, SURE, upTo, player, reply, plan, extract, outcomeOf, springs, summary, lines, foldChat, scores, rec, trap, evs } from './lib.mjs';
import { trapsOnWay, wayBetween } from '../src/v4/dungeon.js';
const arr = (at, seq = 1) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
const MES = 'I leave the dungeon and make my way back to the guild hall';
const GO = plan([{ seq: 1, type: 'go', to: HALL, quote: MES }]);
async function run(name, extraEvents, diff, report, { cmds = null, mes = MES } = {}) {
    const chat = upTo(48);
    rec(chat[48]).events.push(...extraEvents);
    const s0 = foldChat(chat).state;
    const w = wayBetween(s0, S4, HALL);
    const order = trapsOnWay(s0, w.path, w.ways).map((t) => `${t.feature}@${t.at.split('.').at(-1)}/${t.trigger}`);
    return scores(diff, async () => {
        await player(chat, 49, mes, cmds ? plan(cmds) : GO);
        const o = outcomeOf(chat, 49);
        const rng = rec(chat[49]).events.map((e) => e.rng_to).filter(Boolean).at(-1);
        console.log(`\n## ${name}\n   way order: ${order.join(', ')}\n   rolled:    ${JSON.stringify(springs(o).map((k) => `${k.feature}@${k.at}:${k.success ? 'pass' : 'FAIL'}${k.passed ? '(passed)' : ''}:d${k.roll}`))}  stop=${o.auth.gos.map((g) => g.stop?.split('.').at(-1) || '-')} halt-refused=${JSON.stringify(o.resolutions.filter((r) => r.reason === 'walk stopped').map((r) => r.seq))} rng_to=${rng} (state before: ${s0.rng.n})`);
        for (const l of lines(o).filter((l) => /HIDDEN|THE WAY|GOES|NOT DONE/.test(l))) console.log('     ·', l.slice(0, 260));
        if (!report) return;
        await reply(chat, 50, 'He went back up through the galleries.', extract(report));
        const s = summary(chat, 50);
        console.log(`   after reply: at=${s.at.split('.').slice(1).join('.')} hp=${s0.entities.pc.sheet.hp}->${s.hp} features=[${s.features}] checks=${JSON.stringify(s.checks)}`);
    });
}
const hall = { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [arr(HALL)] };
// (a) two traps in ONE room (part 2): feat.1 (archived, moderate) and feat.9 (hard)
await run('2a two in one room: first passes, second catches', [trap('feat.9', S2, { difficulty: 'hard', name: 'loose flagstone' })], { moderate: SURE, hard: NEVER }, hall);
await run('2a two in one room: first catches (second not rolled)', [trap('feat.9', S2, { difficulty: 'hard', name: 'loose flagstone' })], { moderate: NEVER, hard: SURE }, hall);
await run('2a two in one room: both pass', [trap('feat.9', S2, { difficulty: 'hard', name: 'loose flagstone' })], { moderate: SURE, hard: SURE }, hall);
// (b) a 'cross' trap on the transition into part 2 (on the feature of link.3 = part 2 <-> part 3) plus the 'enter' trap feat.1
const door = { t: 'feature.set', d: { feature: { id: 'feat.8', at: S3, name: 'iron door', kind: 'obstacle', hidden: false, status: 'passed', trigger: null, stat: 'STR', difficulty: 'moderate', harm: null, on: null, since: { turn: 20, minute: 800 }, found: { turn: 20, minute: 800, how: 'seen' }, history: [], by: 'test' } } };
const link = (s0) => null;
const linkEv = { t: 'link.set', d: { link: { id: 'link.3', a: S2, b: S3, name: null, both: true, hidden: false, feature: 'feat.8', dir: null, since: { turn: 15, minute: 770 }, found: null, by: 'dungeon' } } };
const wire = trap('feat.9', S3, { trigger: 'cross', on: 'feat.8', difficulty: 'hard', name: 'tripwire on the iron door' });
await run('2b cross trap on the way into part 2 + enter trap in part 2: both pass', [door, linkEv, wire], { moderate: SURE, hard: SURE }, hall);
await run('2b cross trap passes, enter trap catches', [door, linkEv, wire], { moderate: NEVER, hard: SURE }, hall);
await run('2b cross trap catches (enter trap of the same room not rolled)', [door, linkEv, wire], { moderate: SURE, hard: NEVER }, hall);
// (c) traps in consecutive rooms: feat.9 in part 3, feat.1 in part 2, feat.7 in part 1
await run('2c consecutive rooms 3,2,1: pass, pass, catch', [trap('feat.9', S3, { difficulty: 'easy' }), trap('feat.7', S1, { difficulty: 'hard' })], { easy: SURE, moderate: SURE, hard: NEVER }, hall);
await run('2c consecutive rooms 3,2,1: catch in part 3 (others not rolled)', [trap('feat.9', S3, { difficulty: 'easy' }), trap('feat.7', S1, { difficulty: 'hard' })], { easy: NEVER, moderate: SURE, hard: SURE }, hall);
// (f) a trap in the destination room itself (GO part 2), pass and catch; a later step after the catch
await run('2f trap in the destination room: pass', [], { moderate: SURE }, { expected: { 1: { arrived: true, at: S2, with: null } }, deltas: [arr(S2)] }, { mes: 'I go back to part 2', cmds: [{ seq: 1, type: 'go', to: S2, quote: 'I go back to part 2' }] });
await run('2f trap in the destination room: catch, then a later GO', [], { moderate: NEVER }, { expected: { 1: { arrived: true, at: S2, with: null } }, deltas: [arr(S2)] }, { mes: 'I go back to part 2 and then to part 1', cmds: [{ seq: 1, type: 'go', to: S2, quote: 'I go back to part 2' }, { seq: 2, type: 'go', to: S1, quote: 'then to part 1' }] });
