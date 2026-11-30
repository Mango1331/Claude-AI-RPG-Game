// d9-traps F2 (stop holds only against the first arrive) and F3 (minutes after the cut arrive are booked).
// User20 M49 replaced by one GO part 4 -> hall; the hidden trap feat.1 in part 2 is forced to FAIL (stop in part 2).
// run: ENGINE=<root> node probes/d9_stop.mjs
import { BUILD, S4, S3, S2, S1, CATA, HALL, TOWN, NEVER, SURE, upTo, player, reply, plan, extract, outcomeOf, summary, foldChat, scores, arr, time, springs, lines } from './d9lib.mjs';
const MES = 'I leave the dungeon and make my way back to the guild hall';
const PROSE = 'He took the long stair up. In the second gallery a ring of swept stone clicked under his boot and the chipped stone bowl caught him across the thigh. He limped on through part 1 and out the entry stair. The road back to Alderwatch gave him mud and crows; he came in by the lower gate and pushed open the Guild hall door.';
const E = { stairs: 'He took the long stair up', road: 'The road back to Alderwatch gave him mud and crows' };
const cases = [
    ['F2', 'one arrive: hall', [time(1, 20, E.stairs), time(2, 60, E.road), arr(HALL, 3)]],
    ['F2', 'arrive part 3 (short), then hall', [arr(S3, 1), time(2, 60, E.road), arr(HALL, 3)]],
    ['F2', 'arrive part 2 (the stop), then hall', [time(1, 10, E.stairs), arr(S2, 2), time(3, 70, E.road), arr(HALL, 4)]],
    ['F2', 'arrive town (cut), then hall', [time(1, 80, E.road), arr(TOWN, 2), arr(HALL, 3)]],
    ['F2', 'arrive part 3, 2, 1, gate, hall', [arr(S3, 1), arr(S2, 2), arr(S1, 3), arr(CATA, 4), time(5, 60, E.road), arr(HALL, 6)]],
    ['F3', 'time 20 + time 60 + arrive hall (minutes BEFORE the arrive)', [time(1, 20, E.stairs), time(2, 60, E.road), arr(HALL, 3)]],
    ['F3', 'arrive hall, THEN time 60 (minutes AFTER the arrive)', [arr(HALL, 1), time(2, 60, E.road)]],
    ['F3', 'arrive hall only, no time', [arr(HALL, 1)]],
];
console.log(`=== build ${BUILD}`);
await scores({ moderate: NEVER }, async () => {
    for (const [tag, name, deltas] of cases) {
        const chat = upTo(50);
        const before = foldChat(chat.slice(0, 49)).state;
        await player(chat, 49, MES, plan([{ seq: 1, type: 'go', to: HALL, quote: MES }]));
        const o = outcomeOf(chat, 49);
        const lastAt = deltas.filter((d) => d.type === 'arrive').at(-1).at;
        await reply(chat, 50, PROSE, extract({ expected: { 1: { arrived: lastAt === HALL, at: lastAt, with: null } }, deltas }));
        const s = summary(chat, 50);
        console.log(`${tag} ${name.padEnd(58)} stop=${o.auth.gos[0].stop?.split('.').at(-1)} spring=${JSON.stringify(springs(o).map((k) => `${k.feature}@${k.at}:${k.success ? 'pass' : 'FAIL'}`))} -> at=${s.at.split('.').slice(1).join('.').padEnd(24)} hp ${before.entities.pc.sheet.hp}->${s.hp} +${s.minute - before.clock.minute} min time=${JSON.stringify(s.time)} moved=${JSON.stringify(s.moved.map((m) => m.split('.').at(-1)))}`);
        console.log(`      rejected=${JSON.stringify(s.rejected.map((r) => r.slice(0, 90)))}`);
    }
    // the lines the narrator gets for the stop (R3a)
    const chat = upTo(50);
    await player(chat, 49, MES, plan([{ seq: 1, type: 'go', to: HALL, quote: MES }]));
    console.log('narrator lines at the stop:\n   ' + lines(outcomeOf(chat, 49)).filter((l) => /GOES|WAY|ROAD|walk stops|HIDDEN|next decision/i.test(l)).map((l) => l.slice(0, 260)).join('\n   '));
});
