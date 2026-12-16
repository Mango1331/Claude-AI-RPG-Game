import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path';
const E='/home/user/cma/avereth-engine';
const { loadContentPack } = await import(`${E}/src/content.js`);
const { foldChat, rec } = await import(`${E}/src/host.js`);
const { extractionRequest, applyExtraction } = await import(`${E}/src/v4/runtime.js`);
const B = await import(`${E}/tools/bench_extract.mjs`);
const content = await loadContentPack(async f => JSON.parse(fs.readFileSync(path.join(E, 'content', f), 'utf8')));
const out=[];
for (const f of fs.readdirSync('chats')) {
  const x = JSON.parse(zlib.gunzipSync(fs.readFileSync('chats/'+f)));
  let r={key:x.key};
  try {
    const live = B.worldEvidence(x.chat, x.i);
    const c = B.pendingChat(x.chat, x.i);
    const req = extractionRequest(c, x.i, content);
    r.req = !!req; r.chars = req ? req.messages.reduce((n,m)=>n+m.content.length,0) : 0;
    const p = B.readPhysical(x.original, req, content, c[x.i].mes);
    r.origValid = p.valid; r.missing = p.missing; r.errors=(p.errors||[]).slice(0,2);
    if (p.valid) { applyExtraction(c, x.i, content, p, { hash: req.hash, readGuildOnArrival: true }); const now = B.worldEvidence(c, x.i); r.worldEqual = B.summaryDiff(live.state, now.state).length===0; }
  } catch (e) { r.err = e.message.slice(0,160); }
  out.push(r);
}
const n=out.length, ok=out.filter(r=>r.req).length, v=out.filter(r=>r.origValid).length, eq=out.filter(r=>r.worldEqual).length;
console.log({n, requests:ok, originalValidOn300:v, sameWorldOn300:eq, errors:out.filter(r=>r.err).length});
console.log(out.filter(r=>!r.origValid).slice(0,5));
fs.writeFileSync('check300.json', JSON.stringify(out));
