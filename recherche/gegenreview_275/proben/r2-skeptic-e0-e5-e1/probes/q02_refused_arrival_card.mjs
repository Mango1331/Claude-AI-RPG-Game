// §6.5 "Reiseunterbrechung und nicht erreichtes Ziel" / "abgelehnte ... Ankunft im Klartext": cards of archived turns
// whose reply refused an arrival (scenario fixtures + User20), counted by run.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { foldChat, content, FX, SC, rec, ENGINE } from './lib.mjs';
const imp = (rel) => import(pathToFileURL(path.join(ENGINE, rel)).href);
const { turnChanges } = await imp('src/ui/model/turn_changes.js');
const { turnPairs } = await imp('src/ui/view/turncard.js');
const chats = { u20: FX.chat, ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])) };
let n = 0, told = 0;
for (const [name, chat] of Object.entries(chats)) {
    for (const [u, r] of turnPairs(chat, 1000)) {
        const ar = rec(chat[r]);
        const refused = (ar?.events || []).filter((e) => e.t === 'delta.rejected' && (e.d.item?.type === 'arrive' || (e.d.item?.type === 'expected' && e.d.rule === 'arrival_evidence')));
        if (!refused.length) continue;
        n++;
        const m = turnChanges(foldChat(chat, u).state, foldChat(chat, r + 1).state, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, content);
        const t = m.items.map((i) => i.text);
        const says = t.some((x) => /nicht erreicht|Reise unterbrochen|Ankunft/.test(x));
        if (says) told++;
        console.log(`${name} ${u}->${r} rules=[${refused.map((e) => e.d.item.type + '/' + e.d.rule).join(',')}] card=${JSON.stringify(t)} ${says ? 'TOLD' : 'SILENT'}`);
    }
}
console.log(`turns with a refused arrival: ${n}; told on the card: ${told}`);
