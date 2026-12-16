import { turns } from './select.mjs';
import { chatAt, historyMessages, withHistory } from './history.mjs';
import fs from 'node:fs'; import zlib from 'node:zlib';
let ok = 0, bad = 0, miss = 0; const ex = [];
for (const k of ['ivo','linn','mara','pilot']) {
  const rows = JSON.parse(zlib.gunzipSync(fs.readFileSync(`cap/${k}/rows.json.gz`))).filter(r => r.kind === 'ctx');
  for (const r of rows) {
    const stepNo = r.step.split('/').pop();
    const chat = chatAt(k, stepNo, r.i);
    if (!chat) { miss++; continue; }
    const rebuilt = withHistory(r.narr.request.messages, historyMessages(chat, 4));
    const same = JSON.stringify(rebuilt) === JSON.stringify(r.narr.request.messages);
    same ? ok++ : bad++;
    if (!same && ex.length < 2) ex.push([k, stepNo, rebuilt.length, r.narr.request.messages.length, rebuilt.map(m => m.role + ':' + String(m.content).length).join(' '), r.narr.request.messages.map(m => m.role + ':' + String(m.content).length).join(' ')]);
  }
}
console.log({ ok, bad, miss }); for (const e of ex) console.log(e.join('\n'));
