import { engine, rootOf, SC, U20, show } from './lib.mjs';
const E = await engine(rootOf('275'));
for (const [name, chat] of [['s10', SC.s10_charakter.chat], ['s02', SC.s02_gildenbrett.chat], ['U20', U20.chat]]) {
    chat.forEach((m, i) => { for (const e of (E.rec(m)?.events || [])) if (/^dungeon\.(established|pass|gate)/.test(e.t) || (e.t.startsWith('dungeon.') && e.d?.gate)) console.log(name, i, e.t, JSON.stringify(e.d).slice(0, 400)); });
    const s = E.foldChat(chat).state;
    console.log(name, 'dungeons:', JSON.stringify(Object.fromEntries(Object.entries(s.dungeons || {}).map(([k, v]) => [k, { gate: v.gate, capacity: v.capacity, pass: v.pass, parties: (v.parties || []).length, inside: v.inside }]))).slice(0, 700));
}
