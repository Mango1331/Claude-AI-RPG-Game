// #audit shows the RNG draw counter: one more draw when a hidden trap lies on the authorized way (rolled at authorization).
import { content, FX, S3, HALL, upTo, player, reply, plan, extract, foldChat } from './lib.mjs';
import { runCommands } from '../src/commands.js';
for (const variant of ['trap', 'none']) {
    const chat = upTo(50);
    if (variant === 'none') { const r = chat[30].extra.avereth; r.events = r.events.filter((e) => !(e.t === 'feature.set' && e.d.feature.id === 'feat.1')); }
    const MES = 'I leave the dungeon and make my way back to the guild hall';
    await player(chat, 49, MES, plan([{ seq: 1, type: 'go', to: HALL, quote: MES }]));
    await reply(chat, 50, 'He climbs back through the dark to part 3 of the level and stops to listen.', extract({ expected: { 1: { arrived: false, at: S3, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: S3, with: null, forced_by: null }] }));
    console.log(variant.padEnd(5), runCommands(foldChat(chat).state, content, '#audit').panels.join('\n').split('\n').filter((l) => /RNG/.test(l)).join(''));
}
