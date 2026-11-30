// GPR2 / viaStop: a FAILED trap fixes the stop in part 2. Does a reply with SEVERAL arrive deltas get him past the stop?
import { content, FX, S4, S3, S2, S1, CATA, HALL, TOWN, VERGE, REALM, NEVER, upTo, player, reply, plan, extract, outcomeOf, springs, summary, lines, foldChat, scores } from './lib.mjs';
const arr = (at, seq = 1, extra = {}) => ({ seq, type: 'arrive', at, with: null, forced_by: null, ...extra });
const time = (seq, minutes, evidence) => ({ seq, type: 'time', during: 'travel', evidence, minutes });
const MES = 'I leave the dungeon and make my way back to the guild hall';
const PROSE = 'He took the long stair up. In the second gallery a ring of swept stone clicked under his boot and the chipped stone bowl caught him across the thigh. He limped on through part 1 and out the entry stair. The road back to Alderwatch gave him mud and crows; he came in by the lower gate and pushed open the Guild hall door.';
const cases = {
    'one arrive: hall': { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [time(1, 20, 'He took the long stair up'), time(2, 60, 'The road back to Alderwatch gave him mud and crows'), arr(HALL, 3)] },
    'arrive part 2, then hall': { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [time(1, 10, 'He took the long stair up'), arr(S2, 2), time(3, 70, 'The road back to Alderwatch gave him mud and crows'), arr(HALL, 4)] },
    'arrive part 3, part 2, part 1, gate, hall': { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [arr(S3, 1), arr(S2, 2), arr(S1, 3), arr(CATA, 4), time(5, 60, 'The road back to Alderwatch gave him mud and crows'), arr(HALL, 6)] },
    'arrive town, then hall': { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [time(1, 80, 'The road back to Alderwatch gave him mud and crows'), arr(TOWN, 2), arr(HALL, 3)] },
    'arrive hall, time AFTER the arrive': { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [arr(HALL, 1), time(2, 80, 'The road back to Alderwatch gave him mud and crows')] },
};
await scores({ moderate: NEVER }, async () => {
    for (const [name, ex] of Object.entries(cases)) {
        const chat = upTo(50);
        const before = foldChat(chat.slice(0, 49)).state;
        await player(chat, 49, MES, plan([{ seq: 1, type: 'go', to: HALL, quote: MES }]));
        const o = outcomeOf(chat, 49);
        await reply(chat, 50, PROSE, extract(ex));
        const s = summary(chat, 50);
        console.log(`${name.padEnd(44)} stop=${o.auth.gos[0].stop?.split('.').at(-1)} → at=${s.at.split('.').slice(1).join('.').padEnd(26)} hp ${before.entities.pc.sheet.hp}->${s.hp} minutes +${s.minute - before.clock.minute} time=${JSON.stringify(s.time)} moved=${JSON.stringify(s.moved.map((m) => m.split('.').at(-1)))}`);
        console.log('      rejected=', JSON.stringify(s.rejected));
    }
});
