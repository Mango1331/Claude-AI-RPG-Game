// Cross-check using only archived raw rows. Print the main research TSV.
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
const raw=file=>readFileSync(new URL(file,import.meta.url));
const json=file=>JSON.parse(raw(file));
const rows=[];
const band=n=>n<=7?'F1':n<=14?'F2':n<=22?'E1':'E2';
function keep(code,comparison,rank,style,x,y) {
    for(const arm of [x,y]) {
        assert.equal(typeof arm.ok,'boolean');
        if(arm.hp!=null) assert.ok(arm.hp>=0 && arm.hp<=100);
    }
    rows.push({code,comparison,rank,style,x,y});
}
function pair(data,keys,arm,left,right,record) {
    for(const g of Object.values(Object.groupBy(data,r=>JSON.stringify(keys.map(k=>r[k]))))) {
        const a=g.filter(r=>r[arm]===left), b=g.filter(r=>r[arm]===right);
        assert.equal(a.length,1); assert.equal(b.length,1);
        record(a[0],b[0]);
    }
}
const combat=x=>({ok:x[0]==='won',hp:x[1]});
for(const {rank,style,pairs} of json('combat/pairs.json').cells) for(const {out,safe,counter} of pairs) {
    for(const arm of ['V1','V2','V2_look']) keep('A','A0-'+arm,rank,style,combat(out.A),combat(out[arm]));
    if(safe&&counter) for(const v of ['A','V2'])
        keep('A',v+'_safe-counter',rank,style,combat(out[v+'_safe']),combat(out[v+'_counter']));
}
const hunt=x=>({ok:x.outcome==='won',hp:x.hp,xp:x.xp,pp:x.pp});
for(const line of raw('hunt/rows.jsonl').toString().trim().split('\n')) {
    const r=JSON.parse(line);
    if(!r.elite) continue;
    for(const [a,b] of [['plain','elite'],['strong','elite'],['now','elite'],['safe','counter']])
        if(r[a]) keep('B',a+'-'+b,r.band,r.style,hunt(r[a]),hunt(r[b]));
}
const [head,...lines]=raw('craft/paired.csv').toString().trim().split('\n');
const craft=lines.map(l=>Object.fromEntries(l.split(',').map((v,i)=>[head.split(',')[i],v])));
const weapon=x=>({ok:x.won==='1',hp:100*x.hp/x.hpCap,xp:+x.xp,pp:+x.pp,gold:+x.gold});
for(const [a,b] of [['sell','market'],['market','choice'],['choice','alt'],['choice','soft']])
    pair(craft,['style','level','seed','hidden'],'path',a,b,(x,y)=>
        keep('C',a+'-'+b,band(x.level),x.style,weapon(x),weapon(y)));
const growth=JSON.parse(gunzipSync(raw('growth/results.json.gz')));
const skill=x=>({ok:x.won,hp:x.hp,xp:x.xp});
pair(growth.fights,['style','seed','tactic','bracket'],'arm','standard','personalized',(x,y)=>
    keep('D','standard-personalized_'+x.tactic,x.bracket,x.style,skill(x),skill(y)));
const guild=json('guild/results.json').filter(r=>r.group==='paired'&&r.mode==='local');
const pay=x=>({ok:x.status==='full',xp:x.xp,gold:x.net});
for(const v of ['split','bundle']) pair(guild,['cls','level','seed'],'version','current',v,(x,y)=>
    keep('E','current-'+v,band(x.level),x.cls,pay(x),pay(y)));

// Nominal, descriptive only. Reused fixtures, seeds and thresholds do not
// give independent samples from a player population.
function wilson(x,n) {
    const z=1.95996398454,p=x/n,d=1+z*z/n;
    const center=(p+z*z/(2*n))/d;
    const width=z/d*Math.sqrt(p*(1-p)/n+z*z/(4*n*n));
    return [center-width,center+width].map(t=>+(100*t).toFixed(1));
}
function exact(a,b) {
    const n=a+b;
    let term=2**(-n),p=term;
    for(let i=1;i<=Math.min(a,b);i++) {term*=(n-i+1)/i;p+=term;}
    return +Math.min(1,2*p).toPrecision(5);
}
const columns=['Paket','Paar','Band','Stil','n','links','rechts','nur_links','nur_rechts','beide','keiner',
    'Wilson_L_min_pct','Wilson_L_max_pct','Wilson_R_min_pct','Wilson_R_max_pct','McNemar_nominal',
    'HP_20pp','Delta_HP_pp','Delta_XP','Delta_PP','Delta_G'];
const out=[columns];
for(const g of Object.values(Object.groupBy(rows,r=>r.code+':'+r.comparison))) {
    const {code,comparison}=g[0];
    const bins=[g,...Object.values(Object.groupBy(g,r=>r.rank)),...Object.values(Object.groupBy(g,r=>r.style)),
        ...Object.values(Object.groupBy(g,r=>r.rank+' '+r.style))];
    for(const b of bins) {
        const n=b.length, count=f=>b.filter(f).length;
        const L=count(r=>r.x.ok),R=count(r=>r.y.ok),both=count(r=>r.x.ok&&r.y.ok);
        const distinct=k=>new Set(b.map(r=>r[k])).size===1?b[0][k]:'alle';
        const mean=k=>b.every(({x,y})=>Number.isFinite(x[k])&&Number.isFinite(y[k]))?
            +(b.reduce((s,{x,y})=>s+y[k]-x[k],0)/n).toFixed(3):'';
        out.push([code,comparison,distinct('rank'),distinct('style'),n,L,R,L-both,R-both,both,n-L-R+both,
            ...wilson(L,n),...wilson(R,n),exact(L-both,R-both),
            b[0].x.hp==null?'':count(r=>Math.abs(r.x.hp-r.y.hp)>=20),...['hp','xp','pp','gold'].map(mean)]);
    }
}
console.log(out.map(r=>r.map(x=>x===''?'NA':x).join('\t')).join('\n'));
