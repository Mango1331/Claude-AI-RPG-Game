// node replay-differenzen.mjs PRODUCT/avereth-engine > batch-review.json
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { gunzipSync } from 'node:zlib';
const root = path.resolve(process.argv[2]);
const mod = await import(pathToFileURL(path.join(root,'tools/replay/replay.mjs')));
const corpus = path.join(root,'tests/replay/corpus');
const before = JSON.parse(gunzipSync(fs.readFileSync(path.join(root,'tests/replay/reference/batch.json.gz'))));
const result = await mod.replayCorpus(root,corpus);
const engine = await mod.engineAt(root);
const runs = Object.fromEntries(mod.loadCorpus(corpus).map(r=>[r.source.label,r]));
const { compared, diffs } = mod.compareToBaseline(before,result);
// Align the event sequence by exact normalized events. Group the remaining inserts and removals.
// The complete-record fingerprint separately binds order, quantities, every field and all diagnostic records.
function eventDiff(a,b) {
    const x = a.map(mod.canonicalJson), y = b.map(mod.canonicalJson);
    const lcs = Array.from({length:x.length+1},()=>new Uint32Array(y.length+1));
    for (let i=x.length-1;i>=0;i--) for(let j=y.length-1;j>=0;j--)
        lcs[i][j] = x[i]===y[j] ? 1+lcs[i+1][j+1] : Math.max(lcs[i+1][j],lcs[i][j+1]);
    let i=0, j=0;
    const edits=[];
    while (i<x.length || j<y.length) {
        if(i<x.length && j<y.length && x[i]===y[j]) { i++; j++; }
        else if(i<x.length && (j===y.length || lcs[i+1][j]>=lcs[i][j+1])) { edits.push({removed:i,event:a[i]}); i++; }
        else { edits.push({added:j,event:b[j]}); j++; }
    }
    return edits;
}
const cases = diffs.map(d => {
    const arm=d.id.split('#')[0], a=before.runs[arm]?.cases[d.id], b=result.runs[arm]?.cases[d.id];
    if(!a || !b) throw Error(JSON.stringify(d));
    const fields = Object.fromEntries(Object.keys({...a,...b}).filter(k=>k!=='events' && mod.canonicalJson(a[k])!==mod.canonicalJson(b[k])).map(k=>[k,{before:a[k],after:b[k]}]));
    const chat=runs[arm].chat, i=Number(d.id.split('#')[1]);
    return {id:d.id,...mod.classifyDiff(engine,runs,before,result,d), fingerprint:mod.recordFingerprint(b),
        input:chat.slice(0,i+1).findLast(m=>m.is_user)?.mes, fields, edits:eventDiff(a.events,b.events)};
});
console.log(JSON.stringify({reference:before.sha, compared, cases},null,2));
