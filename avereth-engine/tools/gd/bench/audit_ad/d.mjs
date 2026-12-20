// D audit. The fight and practice events use the prototype fixtures, with unseen
// allocations. Keep a test of the boundary where a second style lacks support.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {fingerprint} from '../../../sim/combat.mjs';
import {awardXp} from '../../../../src/progression.js';
import {classOffer} from '../../../../src/v4/class_growth.js';
import {Run,styles,content as c} from '../growth/lab.mjs';
import {classWindow,standardWindow,paths} from '../growth/path.mjs';

const read = f=>readFileSync(new URL('../growth/'+f,import.meta.url));
const raw=JSON.parse(gunzipSync(read('results.json.gz'))), summary=JSON.parse(read('summary.json'));
assert.equal(fingerprint(),summary.source_sha256);
const wins=a=>a.filter(x=>x.won).length;
const sum=(a,f)=>a.reduce((n,x)=>n+f(x),0);
const k=x=>[x.style,x.seed,x.level,x.tactic].join('|');
const groups=Object.groupBy(raw.fights,k);
const bands={},comparisons={};
for(const pair of Object.values(groups)){
    assert.equal(pair.length,2);
    const a=pair.find(x=>x.arm==='standard'),b=pair.find(x=>x.arm==='personalized');
    assert.equal(a.n,b.n);
    for(const x of [a,b]){
        assert.equal(x.level,x.target);
        assert.equal(x.band,'MEDIUM');
        assert.equal(x.bracket,({15:'E1',26:'E2'})[x.level]);
        assert.equal(x.won,x.hp>0);
        const id=[x.style,x.bracket,x.tactic,x.arm].join(' ');
        (bands[id]??=[]).push(x);
    }
    const group=(comparisons[a.level+' '+a.tactic]??={pairs:0,changedSkill:0,extraWin:0,lost:0,neverUsed:0});
    group.pairs++;group.changedSkill+=Number(a.skill!==b.skill);
    group.extraWin+=Number(!a.won&&b.won);group.lost+=Number(a.won&&!b.won);
    group.neverUsed+=Number(a.skill!==b.skill&&!b.used);
}
for (const [id,x] of Object.entries(bands)) {
    assert.equal(x.length,8);
    assert.equal(summary.rank[id].wins,wins(x));
    assert.equal(summary.rank[id].hp,+(sum(x,r=>r.hp)/x.length).toFixed(2));
}
const routeCount=raw.routes.length,changed=raw.routes.filter(x=>x.selected.sid!==x.ordinary.sid);
for(const r of changed) {
    assert.equal(r.ordinary.rank,'E');
    assert.equal(r.selected.rank,'F');
    assert.equal(new Set(r.selected.proof).size,2);
}
const gates=Object.fromEntries(['weak','near'].map(kind=>{
    const checked=raw.gate.filter(r=>r.kind===kind);
    return [kind,{rows:checked.length,baselinePP:sum(checked,r=>sum(r.a.pp,x=>x[1])),
        widePP:sum(checked,r=>sum(r.wide,x=>x[1])),practicePP:sum(checked,r=>r.practice??0)}];
}));
const health={routeCount,changed:changed.length,matched:Object.keys(groups).length,cells:Object.keys(bands).length,comparisons,gates};
// Start the XP fixture at L1, assign exactly the specified stats, then earn L15 in combat.
styles.auditThunder=['mage',['mage.forked_ember','mage.thunderstone'],{INT:3,VIT:2},'arcane'];
const cases=[];
for (const [id,allocation,foe,seed] of [
    ['bolt',{INT:5},1,88451],['bolt',{INT:5},12,88451],
    ['thrust',{PER:5},12,88451],['iron',{STR:5},12,88451],
    ['auditThunder',{INT:3,VIT:2},12,9921],['thrust',{INT:5},1,88451],
]){
    const g=new Run(id,seed,1);
    g.allocation=allocation; g.jump(14);
    if(foe===1)g.book(awardXp(g.sh,1340,c,'GD4 threshold fixture'));
    const skill=id==='auditThunder'?'mage.thunderstone':g.primary;
    const fights=[];
    do {
        const f=g.strike(skill,id==='bolt'?'MEDIUM':'SHORT',foe,{anchor:foe===1?'rat':'boar'});
        assert.ok(f.won&&fights.length<2);
        fights.push({level:f.level,xp:f.xp,pp:f.pp,actions:f.actions});
        g.recover();
    } while(g.sh.level<15);
    g.replay();assert.equal(g.sh.level,15);
    const initial=g.fork(),native=standardWindow(g.s,c),d=classWindow(g.s,c);
    const keys=w=>w.offers.map(o=>o.id.slice(8));
    const offered=keys(d),rows=paths(g.s,c);
    assert.ok(offered.includes('endurance'));
    if(id==='auditThunder'||id==='bolt'){
        assert.ok(offered.includes('arcane')&&!offered.includes('offense'));
        if(foe===12)assert.equal(rows.find(r=>r.direction==='arcane')?.n,2);
    }
    if(id==='thrust'&&foe===12)assert.ok(offered.includes('precision'));
    if(id==='iron')assert.ok(offered.includes('offense'));
    const noRepeat=rows.every(r=>!r.n);
    if(foe===1)assert.ok(noRepeat);
    g.book(d.events);g.native('#class later');g.replay();
    assert.deepEqual(classOffer(g.s).options.map(o=>o.direction),offered);
    assert.equal(classWindow(g.s,c).events.length,0);
    // Compare against a reload from before opening and test every original selection.
    initial.replay();
    assert.deepEqual(classWindow(initial.s,c),d);
    for(const chosen of offered){
        const h=g.fork();h.native('#class choose class.e.'+chosen);h.replay();
        assert.equal(h.sh.evolution.direction,chosen);
        assert.equal(classWindow(h.s,c).events.length,0);
    }
    cases.push({id,allocation,seed,foe,skill,fights,stats:g.sh.stats,A0:keys(native),D:offered,reasons:d.offers.map(o=>o.why)});
}
const output={source:fingerprint(),health,cases};
writeFileSync(new URL('./d.json',import.meta.url),JSON.stringify(output,null,1)+'\n');
console.log(health,cases.map(r=>[r.id,r.foe,r.D,r.reasons]));
