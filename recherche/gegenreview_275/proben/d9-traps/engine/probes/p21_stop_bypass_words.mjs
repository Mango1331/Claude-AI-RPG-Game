// viaStop is skipped where the arrival is resolved by sectionArrival (world.js: `part?.id ? {id: part.id} : viaStop(...)`):
// a known room his GO goes to, reported "in other words" as a new place. Trap in part 2 FAILS (stop), GO from part 4 to part 1.
import { content, FX, S4, S3, S2, S1, CATA, HALL, NEVER, SURE, upTo, player, reply, plan, extract, outcomeOf, springs, summary, lines, foldChat, scores } from './lib.mjs';
const MES = 'I go back to part 1';
for (const [name, at] of [['by id', S1], ['in other words, parent omitted', { new: { name: 'the first gallery by the entry stair', kind: 'interior', parent: null } }], ['in other words, parent = the Dungeon', { new: { name: 'the first gallery by the entry stair', kind: 'interior', parent: CATA } }]]) {
    for (const fail of [true, false]) await scores({ moderate: fail ? NEVER : SURE }, async () => {
        const chat = upTo(50);
        const before = foldChat(chat.slice(0, 49)).state;
        await player(chat, 49, MES, plan([{ seq: 1, type: 'go', to: S1, quote: MES }]));
        const o = outcomeOf(chat, 49);
        await reply(chat, 50, 'He went back up through the galleries to the first gallery by the entry stair.', extract({ expected: { 1: { arrived: true, at, with: null } }, deltas: [{ seq: 1, type: 'arrive', at, with: null, forced_by: null }] }));
        const s = summary(chat, 50);
        console.log(`${(fail ? 'FAIL ' : 'PASS ') + name.padEnd(38)} stop=${o.auth.gos[0].stop?.split('.').at(-1) || '-'} → at=${s.at.split('.').at(-1)} hp ${before.entities.pc.sheet.hp}->${s.hp} feat.1=${s.features} checks=${JSON.stringify(s.checks)} rejected=${JSON.stringify(s.rejected.map((r) => r.slice(0, 80)))}`);
    });
}
