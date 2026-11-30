// Question 1: when are the consequences of a PASSED (avoided) trap booked? One GO to the hall (#go form: a single GO),
// archived dice (d100 10 → success), then replies with different confirmed arrivals.
import { content, FX, S4, S3, S2, S1, CATA, HALL, TOWN, VERGE, REALM, upTo, player, reply, plan, extract, outcomeOf, springs, summary, lines, foldChat } from './lib.mjs';

const ONE_GO = plan([{ seq: 1, type: 'go', to: HALL, quote: 'I leave the dungeon and make my way back to the guild hall' }]);
const arr = (at, seq = 1) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
const NEWSTOP = { new: { name: 'wayside shrine on the west road', kind: 'site', parent: REALM } };
const cases = [
    ['a  hall (authorized destination)', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [arr(HALL)] }],
    ['b1 part 3 (before the trap room)', { expected: { 1: { arrived: false, at: S3, with: null } }, deltas: [arr(S3)] }],
    ['b2 part 2 (the trap room)', { expected: { 1: { arrived: false, at: S2, with: null } }, deltas: [arr(S2)] }],
    ['b3 part 1 (after the trap room)', { expected: { 1: { arrived: false, at: S1, with: null } }, deltas: [arr(S1)] }],
    ['b4 gate / dungeon root (after)', { expected: { 1: { arrived: false, at: CATA, with: null } }, deltas: [arr(CATA)] }],
    ['c1 town instead of its hall', { expected: { 1: { arrived: false, at: TOWN, with: null } }, deltas: [arr(TOWN)] }],
    ['c2 the realm road', { expected: { 1: { arrived: false, at: REALM, with: null } }, deltas: [arr(REALM)] }],
    ['c3 a new stop on the road', { expected: { 1: { arrived: false, at: NEWSTOP, with: null } }, deltas: [arr(NEWSTOP)] }],
    ['c4 another place of the town (verge)', { expected: { 1: { arrived: false, at: VERGE, with: null } }, deltas: [arr(VERGE)] }],
    ['d1 part 3, then hall', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [arr(S3, 1), arr(HALL, 2)] }],
    ['d2 gate, then town', { expected: { 1: { arrived: false, at: TOWN, with: null } }, deltas: [arr(CATA, 1), arr(TOWN, 2)] }],
    ['d3 town, then hall', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [arr(TOWN, 1), arr(HALL, 2)] }],
    ['d4 realm road, then hall', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [arr(REALM, 1), arr(HALL, 2)] }],
    ['d5 part 3, then town', { expected: { 1: { arrived: false, at: TOWN, with: null } }, deltas: [arr(S3, 1), arr(TOWN, 2)] }],
    ['e  no arrival', { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [] }],
];
const PROSE = 'He took the long stair up. In the second gallery a ring of swept stone clicked under his boot and a chipped stone bowl spat from the wall; he twisted aside and it missed him. Part 1 was empty, the entry stair breathed daylight, and then he was out on the hillside and on the road back toward Alderwatch.';
for (const [name, ex] of cases) {
    const chat = upTo(50);
    await player(chat, 49, 'I leave the dungeon and make my way back to the guild hall', ONE_GO);
    const o = outcomeOf(chat, 49);
    await reply(chat, 50, PROSE, extract(ex));
    const s = summary(chat, 50);
    const f = foldChat(chat).state.features['feat.1'];
    const walkedThrough = !['loc.old_crown_catacombs.l1_s4', S3].includes(s.at);
    const verdict = walkedThrough && f.hidden ? 'CONTRADICTION: beyond the trap room, trap still hidden+active' : !walkedThrough && !f.hidden ? 'CONTRADICTION: booked without passage' : 'ok';
    console.log(`${name.padEnd(40)} at=${s.at.padEnd(34)} feat.1=${f.hidden ? 'hidden' : 'found'}/${f.status} checks=${JSON.stringify(s.checks)} rejected=${JSON.stringify(s.rejected.map((r) => r.slice(0, 60)))} → ${verdict}`);
    if (name.startsWith('a ')) console.log('   springs', JSON.stringify(springs(o)), '\n   lines', lines(o).filter((l) => /HIDDEN|THE WAY|GOES|THE ROAD/.test(l)).map((l) => l.slice(0, 200)));
}
