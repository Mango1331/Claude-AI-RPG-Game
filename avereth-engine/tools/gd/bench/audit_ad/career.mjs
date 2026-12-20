// Recompute from the ordered fight log. Do not equate P5-capped combats with
// a missing challenge. No additional reward/gear or alternate death handling.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {load,fingerprint} from '../../../sim/combat.mjs';
import {promotionPp} from '../../../../src/skills.js';
import {play} from '../career/run.mjs';

const c=await load();
const {config,rows}=JSON.parse(readFileSync(new URL('../career/results.json',import.meta.url)));
const sum=(a,f=x=>x)=>a.reduce((n,x)=>n+f(x),0);
function account(r){
    const spent=promotionPp(c,c.skills.get(r.main));
    let xp=0,pp=0,cap=0,preMax=0;
    const gain=c.rules.progression.xp_to_next_per_level;
    assert.equal(r.log.length,r.fights);
    assert.equal(sum(r.log,x=>x[2]),r.by.attack);
    assert.equal(r.log.at(-1)[8],r.minutes);
    assert.equal(r.log.at(-1)[7],r.inputs);
    assert.equal(sum(Object.values(r.by)),r.inputs);
    for(const [entry,enemy,actions,hp,reward,credited,exercise] of r.log) {
        assert.ok(xp>=entry*(entry-1)*gain/2&&xp<entry*(entry+1)*gain/2);
        xp+=reward;pp+=exercise;
        if(entry>=(config.policies[r.policy].switchAt??1)&&!credited){
            if(pp>=spent*4)cap++;
            else preMax++;
        }
        pp+=credited;
    }
    assert.equal(xp,r.xp);assert.equal(pp,r.pp);
    assert.deepEqual(r.mainSkill,pp>=4*spent?{prof:5,pp:0}:{prof:1+Math.floor(pp/spent),pp:pp%spent});
    if(r.zero!==undefined)assert.equal(preMax+cap,r.zero);
    assert.equal(r.stop,xp>=105*gain?'E':r.log.at(-1)[3]===0?'death':'cap');
    for(const [key,f] of [['F1',x=>x[0]<=7],['F2',x=>x[0]>=8]]) {
        const a=r.log.filter(f),b=r.band[key];
        assert.equal(sum(a,x=>x[4]),b.xp);
        assert.equal(sum(a,x=>x[5]),b.pp);
        assert.equal(sum(a,x=>x[6]),b.practicePP);
    }
    return {preMax,cap};
}
const original=rows.map(r=>({...r,...account(r)}));
const summary={};
for(const [policy,group] of Object.entries(Object.groupBy(original,r=>r.policy))) {
    const byTrip=Object.groupBy(group,r=>r.seed+' '+r.style);
    const arm={};
    for(const [k,v] of Object.entries(Object.groupBy(group,r=>r.arm))) {
        arm[k]={n:v.length,atE:v.filter(x=>x.stop==='E').length,fights:sum(v,x=>x.fights),preMax:sum(v,x=>x.preMax),
            cap:sum(v,x=>x.cap),trained:sum(v,x=>x.by.practice),changedMastery:0,changedOpponents:0};
        for(const x of v) {
            const b=byTrip[x.seed+' '+x.style].find(r=>r.arm==='base');
            const same=JSON.stringify(x.log.map(y=>y.slice(0,2)))===JSON.stringify(b.log.map(y=>y.slice(0,2)));
            assert.equal(same,x.sameOpponents);
            arm[k].changedOpponents+=Number(!same);
            arm[k].changedMastery+=Number(b.mainSkill.prof!==x.mainSkill.prof);
            if(x.stop==='E'&&b.stop==='E')assert.equal(x.within10,10*Math.abs(b.inputs-x.inputs)<=b.inputs);
        }
    }
    summary[policy]=arm;
}
const checks=[];
for(const [style,seed,policy] of [
    ['rogue',32614,'risk'], // archived failure, same result even after full new creation
    ['warrior',46242,'switch'],['rogue',83219,'river'],['mage',47125,'risk']
])for(const arm of ['base','practice','wide']){
    const {row,fights}=play(style,seed,arm,policy);
    row.log=fights.map(f=>[f.entry,f.level,f.actions,f.hp,f.xp,f.pp,f.practice,f.at,f.elapsed]);
    const old=rows.find(x=>x.style===style&&x.seed===seed&&x.policy===policy&&x.arm===arm);
    if(old)for(const k of Object.keys(row))assert.deepEqual(row[k],old[k],k);
    const result={...row,...account(row)};
    checks.push(result);
    console.log(style,seed,policy,arm,row.stop,row.inputs,row.pp,row.mainSkill.prof,row.fights,result.preMax,result.cap);
}
console.log(JSON.stringify(summary));
writeFileSync(new URL('career.json',import.meta.url),JSON.stringify({source:fingerprint(),summary,checks},null,1)+'\n');
