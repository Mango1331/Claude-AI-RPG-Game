// Corollary of the stop bypass: does anything of the hall get booked when a second arrive delta carries him past the stop?
import { content, FX, S4, S3, S2, S1, CATA, HALL, QUEST, NEVER, upTo, player, reply, plan, extract, outcomeOf, summary, foldChat, scores } from './lib.mjs';
const arr = (at, seq) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
const PROSE = 'In the second gallery the bowl caught him across the thigh. He limped on and out, down the road to Alderwatch, pushed open the Guild hall door and laid the slip on the counter; the clerk counted out nine silver.';
for (const [name, mes, cmds] of [
    ['GO hall, then turn-in (usual order)', 'I make my way back to the guild hall and turn the quest in', [{ seq: 1, type: 'go', to: HALL, quote: 'make my way back to the guild hall' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the quest in' }]],
    ['turn-in planned BEFORE the GO', 'I turn the quest in once I make my way back to the guild hall', [{ seq: 1, type: 'quest.turn_in', quest: QUEST, quote: 'turn the quest in' }, { seq: 2, type: 'go', to: HALL, quote: 'make my way back to the guild hall' }]],
]) await scores({ moderate: NEVER }, async () => {
    const chat = upTo(50);
    const before = foldChat(chat.slice(0, 49)).state;
    await player(chat, 49, mes, plan(cmds));
    const o = outcomeOf(chat, 49);
    await reply(chat, 50, PROSE, extract({ expected: Object.fromEntries(cmds.map((c) => [c.seq, c.type === 'go' ? { arrived: true, at: HALL, with: null } : { handled_by: 'npc.counter_woman' }])), deltas: [arr(S2, 1), { seq: 2, type: 'time', during: 'travel', evidence: 'down the road to Alderwatch', minutes: 70 }, arr(HALL, 3)] }));
    const s = summary(chat, 50);
    console.log(`${name.padEnd(38)} | plan: ${o.resolutions.map((r) => `${r.type}:${r.status}${r.reason ? `(${r.reason})` : ''}`).join(' ')} | stop ${o.auth.gos[0].stop.split('.').at(-1)} → at=${s.at.split('.').at(-1)} hp ${before.entities.pc.sheet.hp}->${s.hp} +${s.minute - before.clock.minute} min quest=${s.quest} coin=${JSON.stringify(s.coin)} completed=${JSON.stringify(s.completed)}`);
});
