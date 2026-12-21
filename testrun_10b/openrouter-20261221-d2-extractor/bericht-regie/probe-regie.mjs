// Offline. Nur Kontextbildung auf damaligen gebuchten Zügen. Keine neuen Modellaufrufe.
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
const [product, report] = process.argv.slice(2);
const mod = file => import(pathToFileURL(resolve(product,file+'.js')));
const { loadProductContent } = await mod('tests/helpers');
const { fold } = await mod('src/state');
const { turnContext } = await mod('src/engine');
const { validateState } = await mod('src/validate');
const { wildBrief } = await mod('src/v4/local_context');
const { NARRATOR_CONTRACT_REVISION } = await mod('src/util');
const content=await loadProductContent();
const contract=await readFile(resolve(product,'content/narrator/Avereth_Narrator_Contract_v4.txt'),'utf8');
assert.ok(contract.split('\n').includes(NARRATOR_CONTRACT_REVISION));
const source=await readFile(resolve(report,'auswertung/wege.tsv'),'utf8');
const read=async (name,file)=>gunzipSync(await readFile(resolve(report,'kampagnen',name,file))).toString();
const lines=source.trim().split(/\r?\n/).slice(1).map(l=>l.split('\t')).filter(r=>r[3]==='Weg');
const archives=new Map(), samples=[];
for(const [run,M,,,,,,pulse,exposure,,,,,,,,input,refs] of lines) {
    if(!archives.has(run)) {
        const events=JSON.parse(await read(run,'auswertung/events.json.gz'));
        const receipts=(await read(run,'tape.jsonl.gz.raw.jsonl.receipts.gz')).trim().split('\n').map(l=>JSON.parse(l));
        archives.set(run,{events,receipts});
    }
    const {events,receipts}=archives.get(run);
    const authLines=JSON.parse(refs).map(i=>receipts[i-1]);
    const sent=authLines.find(r=>/^narrat/.test(r.role));
    assert.ok(sent, run+M);
    const before=JSON.stringify(sent.request.messages).includes('WILD COUNTRY');
    const m=events.find(row=>row.i===Number(M));
    const s=fold(events.filter(row=>row.i<=m.i).flatMap(row=>row.events));
    assert.deepEqual(validateState(s,content),[]);
    const prior=structuredClone(s);
    const outcome=m.events.find(e=>e.t==='outcome.recorded').d.outcome;
    const brief=wildBrief(s,content,outcome);
    const ctx=turnContext(s,content,{input:s.last.input||input,outcome});
    assert.deepEqual(s,prior);
    const delivered=ctx.text.split('\n').find(l=>l.startsWith('WILD COUNTRY'));
    const pop=ctx.text.split('\n').filter(l=>l.includes('body-plan') && l.includes('individual levels'));
    const risk=ctx.text.split('\n').filter(l=>l.includes('local risk'));
    if(pulse.startsWith('open') || pulse==='not_rolled') assert.equal(delivered,undefined);
    if(delivered) assert.equal(delivered,brief);
    const go=outcome.auth.go;
    const dest=s.places[go?.to];
    samples.push({run,M:Number(M),pulse,exposure,receipt:JSON.parse(refs),originalHint:before,
        at:s.scene.at,to:go?.to||null,known:dest?.known||null,kind:dest?.kind||null,
        commands:outcome.resolutions.map(r=>r.type+' '+(r.reason||r.status)),sneak:!!outcome.auth.sneak,
        existingHint:!!outcome.occasions?.length,eligible:!!brief,delivered:delivered||null,pop,risk});
}
assert.equal(samples.length,33);
console.log(JSON.stringify({version:NARRATOR_CONTRACT_REVISION,characters:contract.length,
    original:samples.filter(x=>x.originalHint).length,
    optional:samples.filter(x=>x.eligible).length,delivered:samples.filter(x=>x.delivered).length,
    populations:samples.filter(x=>x.pop.length).length,risks:samples.filter(x=>x.risk.length).length,samples},null,2));
