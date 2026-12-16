import zlib from 'node:zlib'; import fs from 'node:fs';
const { contractModules } = await import('/home/user/cma/avereth-engine/src/v4/contract_modules.js');
const out = { n: 0, chars: [], removed: {} };
for (const k of ['ivo','linn','mara','pilot']) {
  const rows = JSON.parse(zlib.gunzipSync(fs.readFileSync(`cap/${k}/rows.json.gz`)));
  for (const r of rows.filter(r => r.kind === 'ctx' && r.narr?.request)) {
    const msgs = r.narr.request.messages; const res = contractModules(msgs, 'situational');
    out.n++; out.chars.push(res.chars); for (const id of res.removed) out.removed[id] = (out.removed[id]||0)+1;
  }
}
out.chars.sort((a,b)=>a-b);
console.log(JSON.stringify({ n: out.n, median: out.chars[out.chars.length>>1], min: out.chars[0], max: out.chars.at(-1), removed: out.removed }));
