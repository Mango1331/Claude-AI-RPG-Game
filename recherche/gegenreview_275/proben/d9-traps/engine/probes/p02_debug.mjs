import { content, FX, HALL, upTo, player, plan, rec } from './lib.mjs';
const chat = upTo(50);
const r = await player(chat, 49, null, plan([{ seq: 1, type: 'go', to: HALL, quote: 'I leave the dungeon and make my way back to the guild hall' }]));
console.log(JSON.stringify(r, null, 1).slice(0, 3000));
console.log(Object.keys(chat[49].extra), rec(chat[49])?.events?.map(e => e.t));
