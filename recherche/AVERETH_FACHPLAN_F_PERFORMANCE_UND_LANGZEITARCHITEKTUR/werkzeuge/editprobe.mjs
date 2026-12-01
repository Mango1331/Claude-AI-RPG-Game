// Read-only probe: product edit path (onEditedV4 + revision model) vs. the research prototype's raw-text M4.
//   node editprobe.mjs <checkout>/avereth-engine   (liest die User22-Fixture des Checkouts, schreibt nichts)
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
const ENGINE = process.argv[2];
const imp = (p) => import(path.join(ENGINE, p));
const { foldChat, messageEvents, rec } = await imp('src/host.js');
const { onEditedV4, onSwipedV4 } = await imp('src/v4/runtime.js');
const { reconcileRevisions, rememberRevision, activeMessage } = await imp('src/v4/revisions.js');
const { loadContentPack } = await imp('src/content.js');
const content = await loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(ENGINE, 'content', n), 'utf8')));
const raw = zlib.gunzipSync(fs.readFileSync(path.join(ENGINE, 'tests/v4/fixtures/user22_277.jsonl.gz'))).toString('utf8');
const chat0 = raw.split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const S = (c) => JSON.stringify(foldChat(c).state);
const base = S(chat0);
const users = chat0.map((m, i) => (m.is_user && rec(m)?.events?.length ? i : -1)).filter((i) => i > 0);
const mid = users[Math.floor(users.length / 2)];
// (a) prototype M4: raw text change, no host handler
const a = structuredClone(chat0); a[mid].mes += ' (edited)';
const rawEdit = foldChat(a);
// (b) product path: remember revisions, edit, run the host's edit handler
const b = structuredClone(chat0); reconcileRevisions(b); for (const m of b) rememberRevision(m);
const before = b[mid].mes; b[mid].mes = before + ' (edited)';
const r1 = onEditedV4(b, mid, content, {});
const afterEdit = foldChat(b);
const inactive = b.filter((m) => !activeMessage(m)).length;
const unplayed = !!b[mid].avereth_unplayed;
b[mid].mes = before; const r2 = onEditedV4(b, mid, content, {});
const restored = S(b) === base;
console.log(JSON.stringify({ messages: chat0.length, editedUserMessage: mid,
  prototypeRawEdit: { stateUnchanged: JSON.stringify(rawEdit.state) === base, failures: rawEdit.failures.length },
  productEdit: { result: r1, unplayed, inactiveMessages: inactive, eventsOfEdited: messageEvents(b[mid]).length, stateUnchanged: JSON.stringify(afterEdit.state) === base, turnAfterEdit: afterEdit.state.turn, turnBase: JSON.parse(base).turn },
  productRestore: { result: r2, stateRestored: restored } }));
