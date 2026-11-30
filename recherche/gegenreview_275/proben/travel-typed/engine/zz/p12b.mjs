import { U20, rec } from './lib.mjs';
import { CHATS, loadChat } from './chats.mjs';
const sources = [...CHATS.map((c) => [c, loadChat(c)]), ['U20', U20.chat]];
let sameTo = 0, sameText = 0, playerTurns = 0, journeysOpen = 0;
for (const [name, chat] of sources) {
    const turns = chat.map((m, i) => ({ m, i })).filter((x) => x.m.is_user).map(({ m, i }) => { const o = rec(m)?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome; return { i, mes: m.mes, to: o?.auth?.gos?.[0] ? (o.auth.gos[0].to || o.auth.gos[0].newName || o.auth.gos[0].journey) : null, pulse: o?.auth?.pulse }; });
    playerTurns += turns.length;
    for (let k = 1; k < turns.length; k++) {
        if (turns[k].mes.trim().toLowerCase() === turns[k - 1].mes.trim().toLowerCase()) { sameText++; console.log('same text twice:', name, turns[k].i, JSON.stringify(turns[k].mes.slice(0, 60)), 'pulse', turns[k].pulse?.reason); }
        if (turns[k].to && turns[k].to === turns[k - 1].to) { sameTo++; console.log('same destination twice:', name, turns[k - 1].i, turns[k].i, turns[k].to, '|', JSON.stringify(turns[k - 1].mes.slice(0, 50)), '/', JSON.stringify(turns[k].mes.slice(0, 50)), 'pulse2', turns[k].pulse?.rolled, turns[k].pulse?.reason); }
    }
}
console.log({ playerTurns, sameTo, sameText });
