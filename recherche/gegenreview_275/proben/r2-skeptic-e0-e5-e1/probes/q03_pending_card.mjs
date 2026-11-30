// §5.5/§6.5: the card while the answer's world reading runs (record as runtime.js:1116 writes it: events [], status pending)
// for archived journeys that DID arrive once the reading was applied.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { foldChat, content, FX, SC, rec, ENGINE } from './lib.mjs';
const imp = (rel) => import(pathToFileURL(path.join(ENGINE, rel)).href);
const { turnChanges } = await imp('src/ui/model/turn_changes.js');
const { turnPairs } = await imp('src/ui/view/turncard.js');
const chats = { u20: FX.chat, ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])) };
let n = 0, wrong = 0; const ex = [];
for (const [name, chat] of Object.entries(chats)) {
    for (const [u, r] of turnPairs(chat, 1000)) {
        const o = rec(chat[u])?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
        const gos = (o?.auth?.gos || []).filter((g) => typeof g.to === 'string');
        if (!gos.length) continue;
        const applied = foldChat(chat, r + 1).state;
        if (!gos.some((g) => applied.scene.at === g.to)) continue; // only journeys that arrived
        n++;
        const pendingAnswer = { ...structuredClone(rec(chat[r])), events: [], extraction: { status: 'pending' } };
        const before = foldChat(chat, u).state;
        const afterPending = foldChat(chat, r).state; // the reply's record holds no events yet: the state after the player turn
        const m = turnChanges(before, afterPending, chat[u].extra?.avereth || null, pendingAnswer, content);
        const t = m.items.map((i) => i.text);
        if (t.some((x) => /nicht erreicht/.test(x))) { wrong++; if (ex.length < 4) ex.push(`${name} ${u}->${r}: pending ${JSON.stringify(t)} | applied: at ${applied.scene.at}`); }
    }
}
console.log(`arrived journeys: ${n}; card while the reading runs says "nicht erreicht": ${wrong}`);
for (const e of ex) console.log('  ' + e);
