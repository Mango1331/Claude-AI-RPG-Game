// Synthetische Projektion, keine Reisebuchung oder echte Modellantwort.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const mod = file=>import(pathToFileURL(resolve(process.argv[2],file+'.js')));
const {loadProductContent}=await mod('tests/helpers');
const {campaign}=await mod('tests/v4/patch8_lib');
const {atlasPlaces}=await mod('src/v4/geography');
const {rangePreview}=await mod('src/v4/ranges');
const {wildChoices}=await mod('src/v4/wild_search');
const {wildBrief}=await mod('src/v4/local_context');
const {estimateTokens}=await mod('src/util');
const c=await loadProductContent(), start=(await campaign(c,{seed:31})).state();
const results=[];
for (const row of atlasPlaces.values()) {
    if (row.type!=='wild') continue;
    const s=structuredClone(start);
    const id='loc.probe';
    s.places[id]={id,name:row.name,kind:'wilderness',atlas:row.id,parent:row.realm,realm:row.realm,tags:[],known:'reported'};
    const auth={c:true,gos:[{seq:1,to:id,mode:'travel'}],
        pulse:{governs:true,rolled:true,open:false,exposure:'travel',leg:1}};
    const prior=structuredClone(s);
    const line=wildBrief(s,c,{kind:'v4',auth});
    assert.deepEqual(s,prior);
    const range=rangePreview(row.id), key=range.camp?'camp':range.ruin?'ruin':null;
    const sign=key && range[key].sign;
    assert.ok(line.startsWith('WILD COUNTRY · Only on actual arrival, never en route.'));
    assert.equal(line.includes('High risk'),row.risk>=3);
    assert.ok(estimateTokens(line)<=140);
    if(range.camp) for(const hidden of [range.camp.name,range.camp.leader]) assert.ok(!line.includes(hidden));
    s.scene.at=id;
    s.scene.place=row.name;
    const choices=wildChoices(s,c);
    const links=choices.filter(x=>['camp','ruin'].includes(x.key));
    assert.deepEqual(links.map(x=>x.key),key?[key]:[]);
    if(sign) {
        assert.ok(line.includes(sign));
        assert.ok(links[0].hint.includes(sign));
    }
    results.push({atlas:row.id,area:row.name,risk:row.risk,field:key,
        kind:range.camp?.kind||null,rank:range.ruin?.rank||null,sign,estimate:estimateTokens(line)});
}
const count=f=>results.filter(f).length;
console.log(JSON.stringify({total:results.length,
    byRisk:[1,2,3,4].map(r=>count(x=>x.risk===r)),
    camps:['bandit','goblin','orc'].map(k=>[k,count(x=>x.kind===k)]),
    ruins:['F','E'].map(k=>[k,count(x=>x.rank===k)]),
    maxHintEstimate:Math.max(...results.map(x=>x.estimate)),results},null,2));
