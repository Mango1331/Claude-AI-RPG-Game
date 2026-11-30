// How often would a typed travel choice be sent twice in a row in natural play? Count, in real chats, consecutive player
// turns that each authorize a GO to the same destination from the same place (the same option, hence the same "Reise: …" text).
import { content, SC, U20, foldChat, rec } from './lib.mjs';
import { CHATS, loadChat } from './chats.mjs';
import { travelOptions } from '../src/v4/travel_options.js';
const sources = [...CHATS.map((c) => [c, loadChat(c)]), ['U20', U20.chat]];
let travelTurns = 0, pairs = 0, pairsRolled = 0;
for (const [name, chat] of sources) {
    const turns = [];
    for (let i = 0; i < chat.length; i++) {
        if (!chat[i].is_user) continue;
        const o = rec(chat[i])?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
        if (!o) { turns.push(null); continue; }
        const go = (o.auth?.gos || [])[0];
        turns.push(go ? { i, to: go.to || go.newName || go.journey || '?', only: (o.resolutions || []).length === 1, pulse: o.auth?.pulse, mes: chat[i].mes.slice(0, 70) } : null);
    }
    let n = 0;
    for (let k = 0; k < turns.length; k++) {
        if (!turns[k]) continue;
        travelTurns++;
        const prev = turns[k - 1];
        if (prev && prev.to === turns[k].to) {
            // same place before both? (then the same option card would be shown)
            const at1 = foldChat(chat.slice(0, prev.i)).state.scene.at, at2 = foldChat(chat.slice(0, turns[k].i)).state.scene.at;
            const s2 = foldChat(chat.slice(0, turns[k].i)).state;
            const o1 = travelOptions(foldChat(chat.slice(0, prev.i)).state, content).options.find((x) => x.to === prev.to && !x.disabled);
            const o2 = travelOptions(s2, content).options.find((x) => x.to === turns[k].to && !x.disabled);
            const sameLabel = o1 && o2 && o1.label === o2.label;
            if (sameLabel) { pairs++; n++; if (turns[k].pulse?.rolled) pairsRolled++; if (n <= 3) console.log(`  ${name} #${prev.i}->#${turns[k].i}: "${prev.mes}" / "${turns[k].mes}" -> label "${o2.label}" (at ${at1} / ${at2}); 2nd turn pulse rolled=${turns[k].pulse?.rolled} reason=${turns[k].pulse?.reason || ''}`); }
        }
    }
    console.log(`${name}: consecutive same-option travel pairs ${n}`);
}
console.log({ travelTurns, pairs, pairsRolled });
