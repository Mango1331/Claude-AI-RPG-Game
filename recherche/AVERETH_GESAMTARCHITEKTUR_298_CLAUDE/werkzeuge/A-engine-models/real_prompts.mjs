// Fold a real user chat (build .290) with A0 and build the planner/extractor/narrator requests A0 would send (no model call).
import fs from 'node:fs';
const E='/home/user/a0/avereth-engine/';
const { loadProductContent } = await import(E+'tests/helpers.js');
const H = await import(E+'src/host.js');
const R = await import(E+'src/v4/runtime.js');
const P = await import(E+'src/v4/planner.js');
const C = await import(E+'src/v4/catalog.js');
const { estimateTokens } = await import(E+'src/util.js');
const content = await loadProductContent();
const file = process.argv[2];
const chat = fs.readFileSync(file,'utf8').split('\n').slice(1).filter(Boolean).map(l=>JSON.parse(l));
console.log('messages', chat.length, 'support', R.campaignSupport(chat)?.reason || 'ok');
const rows = [];
for (let u = 0; u < chat.length; u++) {
  const m = chat[u];
  if (!m.is_user) continue;
  let fold;
  try { fold = H.foldChat(chat, u); } catch (e) { rows.push({u, err: 'fold '+e.message}); continue; }
  if (fold.failures?.length || fold.errors?.length) { rows.push({u, err: 'fold failures '+(fold.failures||fold.errors).length}); }
  const before = fold.state;
  try {
    const p = H.lastReplyIndex(chat, u);
    const catalog = C.buildCatalog(before, content, { known: true, c: true, caps: true, mentions: [m.mes, p >= 0 ? chat[p].mes : ''].join('\n'), player: m.mes });
    const ctx = P.withContentSkills(P.planContext(before, content, catalog), content, before);
    const req = P.plannerRequest(content.commandVocab, ctx, m.mes, { recent: p >= 0 ? P.recentText(chat[p].mes) : '' });
    const sys = req.messages[0].content, usr = req.messages.slice(1).map(x=>x.content).join('\n');
    rows.push({ u, sysTok: estimateTokens(sys), usrTok: estimateTokens(usr), fight: !!ctx.fight });
  } catch (e) { rows.push({ u, err: 'plan '+e.message.slice(0,80) }); }
}
const ok = rows.filter(r=>!r.err && r.sysTok);
const med = (a) => { const s=[...a].sort((x,y)=>x-y); return s[Math.floor(s.length/2)]; };
console.log('planner requests built', ok.length, 'errors', rows.filter(r=>r.err).length, [...new Set(rows.filter(r=>r.err).map(r=>r.err))].slice(0,3));
console.log('system tok median', med(ok.map(r=>r.sysTok)), 'user(catalog+msg) tok median', med(ok.map(r=>r.usrTok)), 'max user', Math.max(...ok.map(r=>r.usrTok)), 'fight turns', ok.filter(r=>r.fight).length);
// extractor requests for replies
const xs = [];
for (let id = 1; id < chat.length; id++) {
  const m = chat[id]; if (m.is_user || m.is_system) continue;
  const r = H.rec(m); if (!r?.extraction) continue;
  const clone = chat.slice(0, id+1).map(x=>x===m ? {...m, extra:{...m.extra, avereth:{...r, extraction:{status:'pending'}, events:[]}}} : x);
  try {
    const req = R.extractionRequest(clone, id, content, {});
    if (!req) { xs.push({id, err:'null'}); continue; }
    xs.push({ id, sys: estimateTokens(req.messages[0].content), usr: estimateTokens(req.messages.slice(1).map(x=>x.content).join('\n')) });
  } catch (e) { xs.push({ id, err: e.message.slice(0,80) }); }
}
const xo = xs.filter(x=>!x.err);
console.log('extractor requests built', xo.length, 'errors', xs.filter(x=>x.err).length, [...new Set(xs.filter(x=>x.err).map(x=>x.err))].slice(0,3));
if (xo.length) console.log('extractor system tok median', med(xo.map(x=>x.sys)), 'user tok median', med(xo.map(x=>x.usr)), 'max', Math.max(...xo.map(x=>x.usr)));
