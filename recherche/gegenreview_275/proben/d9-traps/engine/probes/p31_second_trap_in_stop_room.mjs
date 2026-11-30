// Two hidden 'enter' traps in part 2. The first catches him (stop in part 2), the second is not rolled (plan §4.4 rule 3).
// He now stands in the room of the second trap. Does leaving roll it? Does coming back roll it?
import { content, FX, S4, S3, S2, S1, CATA, HALL, NEVER, SURE, upTo, player, reply, plan, extract, outcomeOf, springs, summary, foldChat, scores, rec, trap, prepareGenerationAsync, scripted } from './lib.mjs';
const arr = (at, seq = 1) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
const MES = 'I leave the dungeon and make my way back to the guild hall';
const chat = upTo(48);
rec(chat[48]).events.push(trap('feat.9', S2, { difficulty: 'hard', name: 'loose flagstone' }));
await scores({ moderate: NEVER, hard: NEVER }, async () => {
    await player(chat, 49, MES, plan([{ seq: 1, type: 'go', to: HALL, quote: MES }]));
    console.log('turn 1 rolled:', JSON.stringify(springs(outcomeOf(chat, 49)).map((k) => `${k.feature}:${k.success ? 'pass' : 'FAIL'}`)));
    await reply(chat, 50, 'In the second gallery the bowl caught him across the thigh.', extract({ expected: { 1: { arrived: false, at: S2, with: null } }, deltas: [arr(S2)] }));
    console.log('after turn 1:', summary(chat, 50).at.split('.').at(-1), summary(chat, 50).features);
    chat.push({ mes: '#go ' + S1, is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([]) });
    console.log('turn 2 (leaves part 2 for part 1) rolled:', JSON.stringify(springs(outcomeOf(chat, 51)).map((k) => `${k.feature}:${k.success ? 'pass' : 'FAIL'}`)));
    chat.push({ mes: 'He went on to part 1.', is_user: false, is_system: false, extra: {} });
    await reply(chat, 52, null, extract({ expected: { 1: { arrived: true, at: S1, with: null } }, deltas: [arr(S1)] }));
    console.log('after turn 2:', summary(chat, 52).at.split('.').at(-1), summary(chat, 52).features);
    chat.push({ mes: '#go ' + S2, is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([]) });
    console.log('turn 3 (comes back into part 2) rolled:', JSON.stringify(springs(outcomeOf(chat, 53)).map((k) => `${k.feature}:${k.success ? 'pass' : 'FAIL'}`)));
});
