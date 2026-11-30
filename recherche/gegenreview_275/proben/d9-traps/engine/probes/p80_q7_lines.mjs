// Question 7: the narrator lines of each situation, printed whole, for reading.
import { content, FX, S4, S3, S2, S1, CATA, HALL, TOWN, QUEST, NEVER, SURE, upTo, player, reply, plan, extract, outcomeOf, springs, summary, lines, foldChat, scores, rec, evs } from './lib.mjs';
const arr = (at, seq = 1) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
async function show(name, diff, mes, cmds) {
    await scores(diff, async () => {
        const chat = upTo(49);
        await player(chat, 49, mes, plan(cmds));
        const o = outcomeOf(chat, 49);
        console.log(`\n## ${name}   [stop=${o.auth.gos.map((g) => g.stop?.split('.').at(-1) || '-')} pulse=${o.auth.pulse?.reason}]`);
        for (const l of lines(o)) console.log('   ·', l);
        const all = lines(o).join('\n');
        const drives = /until he arrives|carry the travel forward|Carry the way forward/.test(all), stops = /walk stops|walk ends/.test(all);
        console.log(`   → drives-on line: ${drives}; stop line: ${stops}; THE ROAD: ${/THE ROAD/.test(all)}; TURNS IN: ${/TURNS IN/.test(all)}  ${drives && stops ? '<< CONTRADICTION' : ''}`);
    });
}
const ONE = [{ seq: 1, type: 'go', to: HALL, quote: 'make my way back to the guild hall' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the quest in' }];
const TWO = [{ seq: 1, type: 'go', to: S3, quote: 'i turn back and exit the dungeon' }, { seq: 2, type: 'go', to: HALL, quote: 'I then make my way back to the guild hall' }, { seq: 3, type: 'quest.turn_in', quest: QUEST, quote: 'turn the quest in' }];
const M1 = 'I make my way back to the guild hall and turn the quest in', M2 = FX.chat[49].mes;
await show('1 combined way out, trap CATCHES him (stop)', { moderate: NEVER }, M1, ONE);
await show('2 combined way out, trap AVOIDED', { moderate: SURE }, M1, ONE);
await show('3 two GO steps (User20 plan), trap CATCHES him in leg 2', { moderate: NEVER }, M2, TWO);
await show('4 two GO steps (User20 plan), trap AVOIDED', { moderate: SURE }, M2, TWO);
await show('5 trap in the destination room, CATCHES him', { moderate: NEVER }, 'I go back to part 2', [{ seq: 1, type: 'go', to: S2, quote: 'I go back to part 2' }]);
await show('6 trap in the destination room, AVOIDED', { moderate: SURE }, 'I go back to part 2', [{ seq: 1, type: 'go', to: S2, quote: 'I go back to part 2' }]);
await show('7 two GO steps, leg 1 ends in the trap room (avoided), leg 2 goes on through it', { moderate: SURE }, M2, [{ seq: 1, type: 'go', to: S2, quote: 'i turn back and exit the dungeon' }, { seq: 2, type: 'go', to: HALL, quote: 'I then make my way back to the guild hall' }]);
