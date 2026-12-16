import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path';
const E='/home/user/cma/avereth-engine';
const { loadContentPack } = await import(`${E}/src/content.js`);
const { extractionRequest } = await import(`${E}/src/v4/runtime.js`);
const B = await import(`${E}/tools/bench_extract.mjs`);
const content = await loadContentPack(async f => JSON.parse(fs.readFileSync(path.join(E, 'content', f), 'utf8')));
let full=0, compact=0, none=0, fullChars=0, n=0, sys=0, user=0;
for (const f of fs.readdirSync('chats')) {
  const x = JSON.parse(zlib.gunzipSync(fs.readFileSync('chats/'+f)));
  const c = B.pendingChat(x.chat, x.i); const req = extractionRequest(c, x.i, content); if(!req) continue; n++;
  const all = req.messages.map(m=>m.content).join('\n');
  sys += req.messages[0].content.length; user += req.messages.slice(1).reduce((a,m)=>a+m.content.length,0);
  const m = all.match(/GEAR MARKET — [^\n]*/g) || [];
  if (!m.length) none++; else if (m.some(l=>/compact/.test(l))) compact++; else { full++; fullChars += m.join('').length; }
}
console.log({n, full, compact, none, avgFull: full? Math.round(fullChars/full):0, sysAvg: Math.round(sys/n), userAvg: Math.round(user/n)});
