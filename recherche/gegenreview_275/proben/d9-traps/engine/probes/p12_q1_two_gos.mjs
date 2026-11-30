// Question 1/2: passed trap with TWO GO legs in one message (the planner's split of "exit the dungeon, then go to the hall").
import { content, FX, S4, S3, S2, S1, CATA, HALL, TOWN, VERGE, REALM, upTo, player, reply, plan, extract, outcomeOf, springs, summary, lines, foldChat } from './lib.mjs';
const arr = (at, seq = 1) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
const MES = '*i turn back and exit the dungeon. I then make my way back to the guild hall*';
const PROSE = 'He took the long stair up. In the second gallery a ring of swept stone clicked under his boot and a chipped stone bowl spat from the wall; he twisted aside and it missed him. Part 1 was empty, then he was out on the hillside. The road back to Alderwatch gave him mud and crows; he came in by the lower gate and pushed open the Guild hall door.';
const plans = {
    'GO gate + GO hall': [{ seq: 1, type: 'go', to: CATA, quote: 'i turn back and exit the dungeon' }, { seq: 2, type: 'go', to: HALL, quote: 'I then make my way back to the guild hall' }],
    'GO part 2 + GO hall': [{ seq: 1, type: 'go', to: S2, quote: 'i turn back and exit the dungeon' }, { seq: 2, type: 'go', to: HALL, quote: 'I then make my way back to the guild hall' }],
    'GO part 1 + GO hall': [{ seq: 1, type: 'go', to: S1, quote: 'i turn back and exit the dungeon' }, { seq: 2, type: 'go', to: HALL, quote: 'I then make my way back to the guild hall' }],
    'GO part 3 + GO hall (User20 plan)': [{ seq: 1, type: 'go', to: S3, quote: 'i turn back and exit the dungeon' }, { seq: 2, type: 'go', to: HALL, quote: 'I then make my way back to the guild hall' }],
};
const reports = {
    'arrive hall only': { expected: { 1: { arrived: true, at: null, with: null }, 2: { arrived: true, at: HALL, with: null } }, deltas: [arr(HALL)] },
    'arrive leg-1 target, arrive hall': (first) => ({ expected: { 1: { arrived: true, at: first, with: null }, 2: { arrived: true, at: HALL, with: null } }, deltas: [arr(first, 1), arr(HALL, 2)] }),
    'arrive leg-1 target, arrive town': (first) => ({ expected: { 1: { arrived: true, at: first, with: null }, 2: { arrived: false, at: TOWN, with: null } }, deltas: [arr(first, 1), arr(TOWN, 2)] }),
};
for (const [pn, cmds] of Object.entries(plans)) {
    for (const [rn, rep] of Object.entries(reports)) {
        const chat = upTo(50);
        await player(chat, 49, MES, plan(cmds));
        const o = outcomeOf(chat, 49);
        await reply(chat, 50, PROSE, extract(typeof rep === 'function' ? rep(cmds[0].to) : rep));
        const s = summary(chat, 50);
        const f = foldChat(chat).state.features['feat.1'];
        const beyond = ![S4, S3].includes(s.at);
        console.log(`${pn.padEnd(34)} | ${rn.padEnd(34)} | at=${s.at.split('.').slice(1).join('.').padEnd(28)} feat.1=${(f.hidden ? 'hidden' : 'found') + '/' + f.status} ${beyond && f.hidden ? '<< CONTRADICTION' : ''}  rejected=${JSON.stringify(s.rejected.map((r) => r.slice(0, 70)))}`);
        if (rn === 'arrive hall only') console.log('     springs', JSON.stringify(springs(o)));
    }
}
