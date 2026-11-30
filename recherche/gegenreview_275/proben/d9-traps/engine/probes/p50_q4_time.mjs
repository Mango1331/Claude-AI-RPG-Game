// Question 4 (R3b): time with a stop. Single GO to the hall from part 4; trap in part 2.
import { content, FX, S4, S3, S2, S1, CATA, HALL, TOWN, NEVER, SURE, upTo, player, reply, plan, extract, outcomeOf, summary, foldChat, scores } from './lib.mjs';
const arr = (at, seq = 1) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
const time = (seq, minutes, evidence, during = 'travel') => ({ seq, type: 'time', during, evidence, minutes });
const MES = 'I leave the dungeon and make my way back to the guild hall';
const PROSE = 'He took the long stair up through the galleries. In the second gallery the swept ring clicked under his boot. He passed on through part 1 and out the entry stair. The road back to Alderwatch gave him mud and crows; he pushed open the Guild hall door.';
const E = { stairs: 'He took the long stair up through the galleries', out: 'He passed on through part 1 and out the entry stair', road: 'The road back to Alderwatch gave him mud and crows' };
const cases = [
    ['FAIL', 'no time deltas, arrive hall (cut to part 2)', [arr(HALL, 1)]],
    ['FAIL', 'time 15 + arrive part 3, time 20 + time 60 + arrive hall (User20 form)', [time(1, 15, E.stairs), arr(S3, 2), time(3, 20, E.out), time(4, 60, E.road), arr(HALL, 5)]],
    ['FAIL', 'time 20 + time 60 + arrive hall', [time(1, 20, E.stairs), time(2, 60, E.road), arr(HALL, 3)]],
    ['FAIL', 'arrive hall, THEN time 60 (time after the arrive)', [arr(HALL, 1), time(2, 60, E.road)]],
    ['FAIL', 'time 10 + arrive part 2 (the stop itself)', [time(1, 10, E.stairs), arr(S2, 2)]],
    ['FAIL', 'arrive part 3 only (short of the stop), time 5', [time(1, 5, E.stairs), arr(S3, 2)]],
    ['PASS', 'no time deltas, arrive hall', [arr(HALL, 1)]],
    ['PASS', 'time 20 + time 60 + arrive hall', [time(1, 20, E.stairs), time(2, 60, E.road), arr(HALL, 3)]],
    ['PASS', 'arrive part 1 only, no time (three rooms walked)', [arr(S1, 1)]],
    ['PASS', 'arrive gate only, no time (four rooms walked, out)', [arr(CATA, 1)]],
];
for (const [roll, name, deltas] of cases) {
    await scores({ moderate: roll === 'FAIL' ? NEVER : SURE }, async () => {
        const chat = upTo(50);
        const before = foldChat(chat.slice(0, 49)).state;
        await player(chat, 49, MES, plan([{ seq: 1, type: 'go', to: HALL, quote: MES }]));
        const last = deltas.filter((d) => d.type === 'arrive').at(-1).at;
        await reply(chat, 50, PROSE, extract({ expected: { 1: { arrived: last === HALL, at: last, with: null } }, deltas }));
        const s = summary(chat, 50);
        console.log(`${roll} ${name.padEnd(72)} → at=${s.at.split('.').at(-1).padEnd(20)} +${String(s.minute - before.clock.minute).padStart(3)} min  time=${JSON.stringify(s.time)}  rejected=${JSON.stringify(s.rejected.filter((r) => /time/.test(r)).map((r) => r.split(':').slice(0, 2).join(':')))}`);
    });
}
