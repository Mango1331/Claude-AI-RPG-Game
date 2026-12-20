import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';

function read(name) {
    const [heads,...rows]=readFileSync(new URL(name+'.csv',import.meta.url),'utf8').trim().split('\n').map(l=>l.split(','));
    return rows.map(fields=>Object.fromEntries(fields.map((v,i)=>[heads[i],/^\d+$/.test(v)?Number(v):v])));
}

const data=read('main');
function compare(rows,axis,base,candidate,filter=()=>true) {
    const pairs=new Map();
    for(const r of rows.filter(filter)) if([base,candidate].includes(r[axis])) {
        const key=['scene','opening','build','armor','sort','policy','sta','reserve','first','n']
            .filter(k=>k!==axis).map(k=>r[k]).join('.');
        if(!pairs.has(key)) pairs.set(key,{});
        assert.ok(!pairs.get(key)[r[axis]]);
        pairs.get(key)[r[axis]]=r;
    }
    const result={base,candidate,n:0,wA:0,wB:0,gain:0,loss:0};
    for(const pair of pairs.values()) {
        const a=pair[base],b=pair[candidate];
        assert.equal(a.results.length,b.results.length);
        for(let i=0;i<a.n;i++) {
            result.n++;
            if(a.results[i]!=='W' && b.results[i]==='W') result.gain++;
            if(a.results[i]==='W' && b.results[i]!=='W') result.loss++;
        }
        result.wA+=a.wins;
        result.wB+=b.wins;
    }
    assert.ok(result.n>0);
    assert.equal(result.gain-result.loss,result.wB-result.wA);
    return result;
}

const stock=r=>r.sort!=='frost4';
const by=(axis)=>[...new Set(data.map(r=>r[axis]))];
console.table([
    ...by('policy').filter(p=>p!=='reload').map(p=>compare(data,'policy','reload',p,stock)),
    ...by('sort').filter(s=>!['superior','frost4'].includes(s)).map(s=>compare(data,'sort','superior',s)),
    compare(data,'sort','frost','frost4'),compare(data,'sort','barbed','frost4'),
    compare(data,'armor','light_armor','heavy_armor',stock),
    compare(data,'opening','open','ambush',stock),
    compare(data,'opening','open','surprised',r=>stock(r)&&!['tower','ford'].includes(r.scene))
]);
console.table(['scene','armor','build','opening'].flatMap(axis=>by(axis).map(value=>({
    value,...compare(data,'policy','reload','draw',r=>r[axis]===value&&stock(r))}))));
const aux=read('reserve');
console.table([0,5].flatMap(reserve=>[35,36,100].flatMap(sta=>['draw','twin'].map(p=>({
    reserve,sta,...compare(aux,'policy','reload',p,r=>r.reserve===reserve&&r.sta===sta)})))));

function totals(rows,axis,filter=()=>true) {
    return [...new Set(rows.map(r=>r[axis]))].map(id=>{
        const out={[axis]:id};
        for(const row of rows.filter(r=>r[axis]===id&&filter(r)))
            for(const k of ['n','wins','rounds','hp','staLeft','spent','gross','net','swaps','reloads','barbCuts','defense','precision'])
                out[k]=(out[k]||0)+row[k];
        return out;
    });
}
console.table(totals(data,'policy',stock));
console.table(totals(data,'sort'));
console.table(totals(data,'scene',r=>stock(r)&&r.armor==='heavy_armor'));
console.table(['open','ambush','surprised'].map(opening=>({
    opening,...compare(data,'policy','reload','draw',r=>stock(r)&&r.opening===opening&&r.scene==='veil')})));
const control=read('shaman');
const line=k=>control.map(r=>r[k]).join('');
assert.equal(line('approach_reload'),line('hold_reload'));
assert.equal(line('hold_reload'),line('hold_draw'));
for(const k of ['approach_draw','hold_draw'])
    console.log(k,[...line(k)].filter(x=>x==='W').length,'/',line(k).length);

if(process.argv.includes('--example')) {
    const {load}=await import('../../../sim/combat.mjs');
    const {kit,battle}=await import('./duel.mjs');
    const f=kit(await load(),{scene:'hide',opening:'open',armor:'light_armor',build:'swift',sta:36,sort:'barbed'});
    for(const seed of [7101,7112]) for(const policy of ['draw','reload']) {
        const log=[],r=battle(f,seed,policy,log);
        console.log(seed,policy,r.outcome,r.hp,'HP');
        for(const t of log) console.log(JSON.stringify(t.events));
    }
}
