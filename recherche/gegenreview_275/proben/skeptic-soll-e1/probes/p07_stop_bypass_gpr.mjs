// Re-derivation of the rows GPR2 / case 35 / case 37 (teilweise: the stop holds only against the first arrival beyond it)
// and GPR1 (teilweise: a trap an earlier GO rolled as its destination, reply reports only the later arrival).
import { foldChat, upTo, content, typed, planned, reply, playerAgain, replyAgain, outcomeOf, evs, scores, NEVER, FX, S1, S2, S3, S4, CATA, HALL, TOWN, QUEST, ENGINE } from './lib.mjs';
const arr = (seq, at) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
console.log('engine:', ENGINE);
console.log('--- GPR2: a trap that catches him (forced failure); one typed GO to the hall; reply patterns');
await scores({ moderate: NEVER }, async () => {
    for (const [name, places] of [['hall only', [HALL]], ['part 3, hall (archived pattern)', [S3, HALL]], ['part 3, part 2, hall', [S3, S2, HALL]], ['part 2, hall', [S2, HALL]], ['part 3, town, hall', [S3, TOWN, HALL]], ['hall, hall', [HALL, HALL]]]) {
        const chat = upTo(48);
        const hp0 = foldChat(chat).state.entities.pc.sheet.hp;
        await typed(chat, { id: 'sel-1', kind: 'go', move: 'go', to: HALL, label: "Hinaus und weiter: Adventurers' Guild hall, Alderwatch" });
        const o = outcomeOf(chat, 49);
        await reply(chat, 'He goes back the way he came.', { scene: 'here', expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: places.map((p, i) => arr(i + 1, p)), memory: null });
        const s = foldChat(chat).state;
        console.log(`  ${name.padEnd(34)} stop=${o.auth.gos[0].stop === S2 ? 'part 2' : o.auth.gos[0].stop} -> at=${String(s.scene.at).replace('loc.old_crown_catacombs', 'cata').padEnd(26)} hp ${hp0}->${s.entities.pc.sheet.hp} trap=${s.features['feat.1'].status} minutes=${evs(chat, 50, 'time.advanced').reduce((n, e) => n + e.d.minutes, 0)} ${s.scene.at === S2 ? 'STOP HOLDS' : 'PAST THE STOP'}`);
    }
});
console.log('--- GPR1: plan GO part 2 (the trap room as destination), GO hall, turn-in; archived dice; reply reports only the hall');
{
    const chat = upTo(49);
    const plan = JSON.parse(FX.answers['49'][0].content);
    plan.commands[0] = { seq: 1, type: 'go', to: S2, quote: plan.commands[0].quote };
    await playerAgain(chat, 49, [{ purpose: 'plan', content: JSON.stringify(plan) }]);
    const o = outcomeOf(chat, 49);
    console.log('  conditionals:', JSON.stringify(o.conditionals.map((k) => ({ kind: k.kind, seq: k.seq, at: k.at, success: k.success, passed: k.passed, hasPath: Array.isArray(k.path) }))));
    await reply(chat, 'He walks out and back to the hall and lays the slip on the counter.', { scene: 'here', expected: { 1: { arrived: true, at: S2, with: null }, 2: { arrived: true, at: HALL, with: null }, 3: { handled_by: null } }, deltas: [arr(1, HALL)], memory: null });
    const s = foldChat(chat).state;
    console.log(`  at=${s.scene.at} quest=${s.quests[QUEST].status} trap: hidden=${s.features['feat.1'].hidden} status=${s.features['feat.1'].status} checks=${evs(chat, 50, 'check.recorded').length} coin=${evs(chat, 50, 'coin.changed').reduce((n, e) => n + e.d.delta, 0)}`);
}
