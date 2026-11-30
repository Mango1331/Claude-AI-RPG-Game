// D5 / §6.5: what does User20 M51->M52 (the D5 "no card when nothing changed" test case) actually contain?
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { foldChat, content, FX, rec, ENGINE } from './lib.mjs';
const imp = (rel) => import(pathToFileURL(path.join(ENGINE, rel)).href);
const { turnChanges } = await imp('src/ui/model/turn_changes.js');
const { turnCardHtml } = await imp('src/ui/view/turncard.js');
const U20 = FX.chat;
const u = 51, r = 52;
console.log('player text:', JSON.stringify(U20[u].mes).slice(0, 200));
const pr = rec(U20[u]);
const out = pr?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
console.log('resolutions:', JSON.stringify((out?.resolutions || []).map((x) => [x.seq, x.type, x.status, x.reason || ''])));
console.log('action lines:', JSON.stringify((out?.actions || []).map((l) => l.slice(0, 160))));
const ar = rec(U20[r]);
console.log('reply rejections:', JSON.stringify((ar?.events || []).filter((e) => e.t === 'delta.rejected').map((e) => [e.d.rule, e.d.item?.type])));
console.log('reply event types:', JSON.stringify([...new Set((ar?.events || []).map((e) => e.t))]));
const m = turnChanges(foldChat(U20, u).state, foldChat(U20, r + 1).state, U20[u].extra?.avereth || null, U20[r].extra?.avereth || null, content);
console.log('card items:', JSON.stringify(m.items.map((i) => i.text)), '| details:', JSON.stringify(m.details), '| html empty:', turnCardHtml(m) === '');
