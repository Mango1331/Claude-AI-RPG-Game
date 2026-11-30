// After a trap stop: the panel's way on (a GO) against the typed "I continue" (journey.continue), with a SECOND hidden trap
// in part 1 on the rest of the way. Case 42 (the panel at the stop room) on the side.
import { content, FX, S4, S3, S2, S1, CATA, HALL, TOWN, QUEST, NEVER, SURE, upTo, player, reply, plan, extract, outcomeOf, springs, summary, lines, foldChat, scores, rec, evs, prepareGenerationAsync, scripted, trap } from './lib.mjs';
import { travelOptions } from '../src/v4/travel_options.js';
const arr = (at, seq = 1) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
const MES = 'I leave the dungeon and make my way back to the guild hall';
async function setup() {
    const chat = upTo(48);
    rec(chat[48]).events.push(trap('feat.9', S1, { difficulty: 'hard', name: 'loose flagstone' }));
    await scores({ moderate: NEVER }, async () => {
        await player(chat, 49, MES, plan([{ seq: 1, type: 'go', to: HALL, quote: MES }]));
        await reply(chat, 50, 'In the second gallery the bowl caught him across the thigh and he stopped there.', extract({ expected: { 1: { arrived: false, at: S2, with: null } }, deltas: [arr(S2)] }));
    });
    return chat;
}
{
    const chat = await setup();
    const s = foldChat(chat).state;
    console.log('at the stop:', s.scene.at.split('.').at(-1), '| features', Object.values(s.features).map((f) => `${f.id}:${f.hidden ? 'hidden' : 'found'}/${f.status}@${f.at.split('.').at(-1)}`).join(' '));
    console.log('panel options at the stop (case 42):', travelOptions(s, content).options.map((o) => `${o.kind}:${o.label}${o.disabled ? ' [' + o.disabled + ']' : ''}`).join(' | '));
}
for (const [name, mes, cmds] of [['#go hall (panel / GO)', '#go ' + HALL, null], ['"I continue on my way" (journey.continue)', 'I continue on my way.', [{ seq: 1, type: 'journey.continue', quote: 'I continue on my way' }]]]) {
    const chat = await setup();
    await scores({ hard: NEVER }, async () => {
        chat.push({ mes, is_user: true, is_system: false, extra: {} });
        await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(cmds ? plan(cmds) : []) });
        const o = outcomeOf(chat, 51);
        console.log(`\n${name}: ${o.resolutions.map((x) => `${x.type}:${x.status}`).join(' ')} | springs ${JSON.stringify(springs(o).map((k) => `${k.feature}:${k.success ? 'pass' : 'FAIL'}`))} | stop ${o.auth.gos.map((g) => g.stop?.split('.').at(-1) || '-')}`);
        chat.push({ mes: 'He went on through part 1 and out, down the road to Alderwatch and into the Guild hall.', is_user: false, is_system: false, extra: {} });
        await reply(chat, 52, null, extract({ expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [arr(HALL)] }));
        const s = summary(chat, 52);
        console.log(`   after the reply: at=${s.at.split('.').at(-1)} hp=${s.hp} features=[${s.features}] checks=${JSON.stringify(s.checks)}`);
    });
}
