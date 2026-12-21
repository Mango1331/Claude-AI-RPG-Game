// Aus dem Berichtsordner: node vergleich.mjs /pfad/zur/avereth-engine
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const root = resolve(process.argv[2] || '.');
const mod = file => import(pathToFileURL(resolve(root,'src',file+'.js')));
const {loadContentPack} = await mod('content');
const {atlasPlaces} = await mod('v4/geography');
const {localInitiative} = await mod('v4/pulse_encounter');
const content=await loadContentPack(async name=>JSON.parse(await readFile(resolve(root,'content',name),'utf8')));
const read = async file=>(await readFile(new URL(file,import.meta.url),'utf8')).trim().split('\n');
const map = async edition=>new Map((await read(edition+'.tsv')).slice(1).map(l=>l.split('\t')).map(([id,...rest])=>[id,rest]));
const D=await map('D'), now=await map('D2');
assert.equal(D.size,74);assert.deepEqual([...D.keys()],[...now.keys()]);
const changes=[...D.keys()].filter(k=>D.get(k)[5]!==now.get(k)[5]);
for (const k of changes) console.log(k,'Gegnerzahl',D.get(k)[5],'→',now.get(k)[5]);
const logs=async edition=>(await read(edition+'.jsonl')).slice(0,-1).map(l=>JSON.parse(l));
const original=await logs('D'), probe=await logs('D2');
const same=x=>[x.tag,x.reply,x.lines,x.before.pulse.roll,x.before.pulse.p,x.before.pulse.open,x.before.pulse.reason,x.before.at];
assert.equal(probe.length,32);assert.deepEqual(probe.map(same),original.map(same));
for (const x of probe) {
  const wins={I1:1,I2:1,N15:1,N16:1,G1:2,G2:1,G3:1,G5:2,B2:1};
  assert.equal(x.after.foes,wins[x.tag]??0,x.tag);
  if (!x.after.foes) assert(!x.events.some(e=>['combat.pending','combat.intent','encounter.started'].includes(e.t)),x.tag);
}
const foes=key=>probe.find(x=>x.tag===key).events.filter(e=>e.t==='combat.pending').map(e=>e.d.by);
assert.deepEqual(foes('G2'),['mon.pack_2']);assert.deepEqual(foes('G3'),['mon.pack_1']);
const nr=(x,tag)=>x.find(y=>y.tag===tag);
assert.equal(nr(original,'N8').after.intents['npc.nela'],'attack');
assert.equal(nr(probe,'N8').after.intents?.['npc.nela'],undefined);
assert.equal(nr(probe,'I12').after.foes,0);
for (const label of ['D','D2']) {
  const records = (await read(label+'-bandit.jsonl')).map(x=>JSON.parse(x)).filter(x=>x.mode);
  for(const x of records) {
    assert.equal(x.encounter,false);
    assert.equal(x.template,x.run==='Ford' ? label==='D'?'laborer':'bandit':'hunter');
  }
}
console.log('32 Zusatzpaare mit denselben Texten, Zeilen und Fenstern · Ziel- und Gruppenprüfungen erfolgreich.');
// Reiner Filtertest. Modell, Erreichbarkeit, Häufigkeit und tatsächlichen Wurf nicht simulieren.
const all=[...atlasPlaces.values()].filter(r=>r.type==='wild');
const ctx={auth:{gos:[]},resolutions:[{seq:1,status:'resolved'}],searchChecks:[]};
const order=[{seq:1,type:'other'}];
const pulse={governs:true,rolled:true,open:false,frame:'wild',exposure:'scene'};
for (const level of [1,5,10,15,20]) {
    const accepted=[];
    for (const row of all) {
        const at=row.id;
        const s={places:{[at]:{id:at,atlas:at,kind:row.kind}},scene:{at},entities:{pc:{sheet:{level}}}};
        const read = (a=ctx,o=order,pulsePatch={})=>localInitiative(s,content,a,o,{...pulse,...pulsePatch});
        const permit=read();
        if (!permit)continue;
        assert(row.risk>=3);
        assert.equal(permit.group.count,1);
        assert.deepEqual(read({...ctx,resolutions:[{...ctx.resolutions[0],reason:'within the place'}]},[{type:'go',seq:1}]),permit);
        for(const patch of [{open:true},{exposure:'travel'},{exposure:'pause'},{governs:false},{rolled:false},{sought:['one']},{hunts:['two']}])assert.equal(read(ctx,order,patch),undefined);
        for(const patch of [{sneak:true},{rest:true},{gos:[{}]}])assert.equal(read({...ctx,auth:{...ctx.auth,...patch}}),undefined);
        accepted.push(row.id);
    }
    console.log(JSON.stringify({level,allWild:all.length,dangerous:all.filter(r=>r.risk>=3).length,accepted:accepted.length,...(level===1?{places:accepted}: {})}));
}
