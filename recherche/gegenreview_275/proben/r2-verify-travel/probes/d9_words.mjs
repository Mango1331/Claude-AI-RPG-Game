// d9-traps F2 variant: GO part 4 -> part 1 (a known room beyond the trap room part 2); the reply names part 1 in other
// words (a {new} place). sectionArrival resolves it to the GO's section and viaStop is skipped.
import { BUILD, S4, S3, S2, S1, CATA, NEVER, SURE, upTo, player, reply, plan, extract, outcomeOf, summary, foldChat, scores, arr, springs } from './d9lib.mjs';
const MES = 'I go back to part 1';
console.log(`=== build ${BUILD}`);
for (const [name, at] of [['by id', S1], ['in other words (parent = the Dungeon)', { new: { name: 'the first gallery by the entry stair', kind: 'interior', parent: CATA } }]]) {
    for (const fail of [true, false]) await scores({ moderate: fail ? NEVER : SURE }, async () => {
        const chat = upTo(50);
        const before = foldChat(chat.slice(0, 49)).state;
        await player(chat, 49, MES, plan([{ seq: 1, type: 'go', to: S1, quote: MES }]));
        const o = outcomeOf(chat, 49);
        await reply(chat, 50, 'He went back up through the galleries to the first gallery by the entry stair.', extract({ expected: { 1: { arrived: true, at, with: null } }, deltas: [arr(at, 1)] }));
        const s = summary(chat, 50);
        console.log(`${(fail ? 'FAIL ' : 'PASS ') + name.padEnd(40)} stop=${o.auth.gos[0].stop?.split('.').at(-1) || '-'} -> at=${s.at.split('.').at(-1)} hp ${before.entities.pc.sheet.hp}->${s.hp} ${s.features} checks=${JSON.stringify(s.checks)} rejected=${JSON.stringify(s.rejected.map((r) => r.slice(0, 70)))}`);
    });
}
