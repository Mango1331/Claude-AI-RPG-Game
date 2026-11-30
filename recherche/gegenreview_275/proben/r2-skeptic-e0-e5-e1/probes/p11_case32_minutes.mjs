// Case 32: the story ends before the trap room: no trap booking, the trap stays hidden and active, NO MINUTES BEYOND;
// the next way rolls anew. The suite's case-32 report has no time delta, so "no minutes beyond" is not asserted there.
import { foldChat, upTo, FX, playerAgain, replyAgain, hashGo, outcomeOf, evs, S2, S3, HALL, CATA, ENGINE } from './lib.mjs';
const T = (seq, minutes, evidence) => ({ seq, type: 'time', during: 'travel', evidence, minutes });
const A = (seq, at) => ({ seq, type: 'arrive', at, evidence: 'took the long stair up' });
const E1 = 'took the long stair up through the galleries', E2 = 'gave the swept ring a wide berth and passed on through part 1 and out the entry stair', E3 = "the road back to Alderwatch, mud, a carter's cart, crows in a stubble field";
const variants = {
    'a time 15, arrive part 3, time 20, time 60 (no further arrival)': [T(1, 15, E1), A(2, S3), T(3, 20, E2), T(4, 60, E3)],
    'b arrive part 3, time 95': [A(1, S3), T(2, 95, E3)],
    'c time 95, arrive part 3': [T(1, 95, E3), A(2, S3)],
    'd arrive part 3 only (the suite\'s report)': [A(1, S3)],
};
console.log('engine:', ENGINE, '(archived plan of M49: GO part 3, GO hall, turn-in; archived dice: the trap in part 2 is avoided)');
for (const [name, deltas] of Object.entries(variants)) {
    const chat = upTo(50);
    await playerAgain(chat, 49, FX.answers['49']);
    const t0 = foldChat(chat.slice(0, 50)).state.clock.minute;
    await replyAgain(chat, 50, [{ purpose: 'extract', content: JSON.stringify({ expected: { 1: { arrived: true }, 2: { arrived: false } }, deltas }) }]);
    const s = foldChat(chat).state;
    const told = deltas.filter((d) => d.type === 'time').reduce((n, d) => n + d.minutes, 0);
    const rej = evs(chat, 50, 'delta.rejected').map((e) => `${e.d.rule}${e.d.item?.minutes ? ':' + e.d.item.minutes : ''}`);
    console.log(`${name}\n   at=${s.scene.at === S3 ? 'part 3' : s.scene.at} trap hidden=${s.features['feat.1'].hidden}/${s.features['feat.1'].status} told ${told} min, booked ${s.clock.minute - t0} min [${evs(chat, 50, 'time.advanced').map((e) => e.d.minutes + '/' + (e.d.why || '')).join(', ')}] rejected=[${rej.join(', ')}]`);
    if (name.startsWith('a')) {
        await hashGo(chat, CATA);
        const o = outcomeOf(chat, 51);
        console.log('   next way (#go the gate): spring conditionals', JSON.stringify(o.conditionals.filter((k) => k.kind === 'spring').map((k) => [k.feature, k.success, k.record?.roll])));
    }
}
