// Fachplan §4.3 (R3b), case 37: minutes beyond the stop are refused (past_stop). Does it hold when the report
// files the minutes AFTER the arrival that is redirected to the stop?
import { foldChat, upTo, FX, playerAgain, replyAgain, outcomeOf, evs, scores, NEVER, S2, S3, HALL, ENGINE } from './lib.mjs';
const T = (seq, minutes, evidence) => ({ seq, type: 'time', during: 'travel', evidence, minutes });
const A = (seq, at, evidence) => ({ seq, type: 'arrive', at, evidence });
const E1 = 'took the long stair up through the galleries', E2 = 'gave the swept ring a wide berth and passed on through part 1 and out the entry stair', E3 = "the road back to Alderwatch, mud, a carter's cart, crows in a stubble field";
const variants = {
    'A archived order (time, arrive s3, time, time, arrive hall)': [T(1, 15, E1), A(2, S3, 'took the long stair up'), T(3, 20, E2), T(4, 60, E3), A(5, HALL, 'pushed open the Guild hall door')],
    'B minutes after the hall arrive (time, arrive s3, arrive hall, time, time)': [T(1, 15, E1), A(2, S3, 'took the long stair up'), A(3, HALL, 'pushed open the Guild hall door'), T(4, 20, E2), T(5, 60, E3)],
    'C one arrive, minutes after it (arrive hall, time 95)': [A(1, HALL, 'pushed open the Guild hall door'), T(2, 95, E3)],
    'D one arrive, minutes before it (time 95, arrive hall)': [T(1, 95, E3), A(2, HALL, 'pushed open the Guild hall door')],
};
console.log('engine:', ENGINE);
await scores({ moderate: NEVER }, async () => {
    for (const [name, deltas] of Object.entries(variants)) {
        const chat = upTo(50);
        await playerAgain(chat, 49, FX.answers['49']);
        const stop = outcomeOf(chat, 49).auth.gos.map((g) => g.stop).find(Boolean);
        await replyAgain(chat, 50, [{ purpose: 'extract', content: JSON.stringify({ expected: { 1: { arrived: true }, 2: { arrived: true }, 3: { handled_by: 'npc.counter_woman' } }, deltas }) }]);
        const s = foldChat(chat).state;
        const mins = evs(chat, 50, 'time.advanced').map((e) => `${e.d.minutes}(${e.d.why || ''})`);
        const rej = evs(chat, 50, 'delta.rejected').map((e) => `${e.d.rule}${e.d.item?.minutes ? ':' + e.d.item.minutes : ''}`);
        console.log(`${name}\n   stop=${stop} at=${s.scene.at === S2 ? 'S2 (stop)' : s.scene.at} minutes booked=[${mins.join(', ')}] total=${evs(chat, 50, 'time.advanced').reduce((n, e) => n + e.d.minutes, 0)} rejected=[${rej.join(', ')}]`);
    }
});
