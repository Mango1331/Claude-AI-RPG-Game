// Consequence of the unbooked passage (variant F of probe_passedon.mjs): the walk out with the archived plan, the reply
// reporting part 3, the town, the hall. The story told the trap of part 2 as sprung and avoided; the state keeps it
// hidden and armed. He goes back in: the same trap rolls again and, with a failed roll, hurts him.
import { content, FX, upTo, playerAgain, hashGo, typed, reply, scores, NEVER, outcomeOf, evs, foldChat, rec, S3, S2, S1, CATA, HALL, TOWN, QUEST } from './lib.mjs';
import { travelOptions } from '../engine/src/v4/travel_options.js';
const arr = (seq, at) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
const chat = upTo(48);
chat.push(structuredClone(FX.chat[49])); await playerAgain(chat, 49, FX.answers['49']);
const told = outcomeOf(chat, 49).extra.find((l) => /HIDDEN DANGER/.test(l));
console.log('narrator was told:', told.slice(0, 230));
await reply(chat, FX.chat[50].mes, { scene: 'here', expected: { 1: { arrived: true, at: S3, with: null }, 2: { arrived: true, at: HALL, with: null }, 3: { handled_by: null } }, deltas: [arr(1, S3), arr(2, TOWN), arr(3, HALL)], memory: null });
let s = foldChat(chat).state;
console.log(`after the walk out (reply: the archived M50 prose; report: part 3, town, hall): at ${s.scene.at.split('.').at(-1)} | quest ${s.quests[QUEST].status} | feat.1 hidden=${s.features['feat.1'].hidden} status=${s.features['feat.1'].status} | checks booked ${evs(chat, 50, 'check.recorded').length}`);
// back to the gate, in, and on to part 2
await hashGo(chat, CATA);
await reply(chat, 'He walks back out to the ruined chapel and stops at the stair.', { scene: 'here', expected: { 1: { arrived: true, at: CATA, with: null } }, deltas: [arr(1, CATA)], memory: null });
s = foldChat(chat).state;
const enter = travelOptions(s, content).options.find((o) => o.enter);
await typed(chat, { id: 'e', kind: 'go', move: 'go', to: CATA, enter: true, label: enter.label });
await reply(chat, 'He goes down the stair into the first gallery.', { scene: 'here', expected: { 1: { arrived: true, at: S1, with: null } }, deltas: [arr(1, S1)], memory: null });
s = foldChat(chat).state;
console.log(`back inside: at ${s.scene.at.split('.').at(-1)} | feat.1 hidden=${s.features['feat.1'].hidden} status=${s.features['feat.1'].status} | HP ${s.entities.pc.sheet.hp}`);
await scores({ moderate: NEVER }, async () => {
    await hashGo(chat, S2);
    const o = outcomeOf(chat, chat.length - 1);
    console.log('next walk into part 2:', JSON.stringify(o.conditionals.filter((k) => k.kind === 'spring').map((k) => [k.feature, k.success])), '|', o.extra.find((l) => /HIDDEN DANGER/.test(l))?.slice(0, 200));
    await reply(chat, 'He steps into the second gallery and the swept ring clicks under his boot.', { scene: 'here', expected: { 1: { arrived: true, at: S2, with: null } }, deltas: [arr(1, S2)], memory: null });
    const z = foldChat(chat).state;
    console.log(`after it: at ${z.scene.at.split('.').at(-1)} | HP ${s.entities.pc.sheet.hp} -> ${z.entities.pc.sheet.hp} | feat.1 status=${z.features['feat.1'].status}`);
});
