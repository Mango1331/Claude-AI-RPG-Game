// Independent re-count and engine replay. The development policy is intentionally shared,
// but outcomes and range at the response are read from engine records, not its preview.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {load,setup,fingerprint} from '../../../sim/combat.mjs';
import {runCombat,terminal} from '../../../../src/combat.js';
import {pick,view,label} from '../combat/harness.mjs';
import {signal,arm,disarm} from '../combat/signature.mjs';
import {options} from '../combat/choices.mjs';

const read = name=>JSON.parse(readFileSync(new URL('../combat/'+name+'.json',import.meta.url)));
const {cells,arms,source}=read('pairs'), report=read('summary'), c=await load();
assert.equal(fingerprint(),source);
const win=x=>x[0]==='won';
const cases=cells.flatMap(x=>x.pairs);
const count=(f)=>cases.filter(f).length;
assert.equal(new Set(cases.map(p=>p.seed)).size,cases.length);
const totals={};
for(const a of Object.keys(arms)){
    totals[a]=count(p=>win(p.out[a]));
    assert.equal(totals[a],report.overall.stats[a].wins);
}
for (const p of cases) for(const [a,values] of Object.entries(p.out)) {
    assert.ok(['won','dead'].includes(values[0]));
    assert.equal(win(values),values[1]>0);
    if(p.safe&&a.endsWith('_safe'))assert.deepEqual(values,p.out.A_safe);
    if(!p.counter&&a.endsWith('_counter'))assert.deepEqual(values,p.out[a.split('_')[0]]);
}
const independentlyRead={n:cases.length,totals};
for(const a of ['A','V2']){
    const eligible=cases.filter(x=>x.counter&&x.safe);
    const deltas=eligible.map(p=>p.out[a+'_counter'][1]-p.out[a+'_safe'][1]);
    const higher=deltas.filter(d=>d>0).length,lower=deltas.filter(d=>d<0).length;
    const flips=eligible.filter(p=>win(p.out[a+'_counter'])!==win(p.out[a+'_safe'])).length;
    const check=report.overall.choice[a];
    assert.deepEqual([higher,lower,flips],[check.counterBetter,check.safeBetter,check.winChanged]);
    independentlyRead[a]={both:eligible.length,higher,lower,equal:eligible.length-higher-lower,flips};
}
// Check heterogeneity: cases where either move can win inside a fixed style/opponent cell.
independentlyRead.crossovers=cells.map(({rank,style,sc,pairs})=>{
    const v=pairs.filter(p=>p.counter&&p.safe);
    const safeWin=v.filter(p=>win(p.out.V2_safe)&&!win(p.out.V2_counter)).length;
    const counterWin=v.filter(p=>!win(p.out.V2_safe)&&win(p.out.V2_counter)).length;
    return {rank,style,foe:sc.opponent.anchor,safeWin,counterWin};
}).filter(r=>r.safeWin||r.counterWin);
function resolve(sc,seed,policy){
    const ctx=setup(c,sc,seed),{enc}=ctx;
    enc.trigger_done=true;
    const open=runCombat(ctx,null);
    assert.ok(!open.illegal);
    let chosen=null,signalCount=0,used=0,declared=0,turns=0,firstBand=null;
    while (!terminal(enc)){
        assert.ok(++turns<50 && enc.current==='pc');
        const cue=signal(ctx);
        const plan=cue?options(view(ctx)):null;
        const phase=cue?(plan[policy.split('_')[1]]||plan.regular):pick(view(ctx),'protect');
        if(cue){signalCount++;chosen=label(phase);}
        declared+=phase.length;
        const prev=ctx.dice.n;
        const t=arm(ctx,phase,arms[policy]);
        assert.equal(ctx.dice.n,prev);
        const turn=runCombat(ctx,{phase});disarm(ctx,t);
        assert.ok(!turn.illegal&&!turn.records.some(r=>r.illegal));
        const hits=turn.records.filter(r=>r.actor==='pc'&&r.consumed?.includes('GD3 Counter'));
        if(hits.length) {
            assert.ok(t.counter);
            assert.equal(hits.length,1);
            firstBand=hits[0].band;
            assert.equal(firstBand,sc.opponent.anchor==='bear'?'ENGAGED':'SHORT');
            used++;
        }
        const foeTurn=turn.records.find(r=>r.actor==='foe0');
        if(t&&foeTurn){
            const at=foeTurn.move?.from??foeTurn.from??enc.line.x.foe0;
            const gap=Math.abs(enc.line.x.pc-at);
            assert.equal(t.danger,gap===(sc.opponent.anchor==='bear'?0:1));
        }
        assert.ok(!enc.combatants.pc.current.effects.some(e=>e.name==='GD3 Counter'));
    }
    const {pc,foe0}=enc.combatants;
    assert.ok((pc.current.hp===0)!==(foe0.current.hp===0));
    const pct=k=>+(100*pc.current[k]/pc.fixed['max_'+k]).toFixed(3);
    const own=enc.log.filter(r=>r.actor==='pc');
    const data=[pc.current.hp>0?'won':'dead',pct('hp'),pct('sta'),pct('mp'),
        own.reduce((s,r)=>s+(r.ammo?.used||0),0),turns,own.length,chosen,declared];
    assert.ok(signalCount<=1 && used<=1);
    return {data,signalCount,used,firstBand};
}
// First and last seed of every cell, starting before initiative for each arm.
const exact=[];
for(const cell of cells)for(const p of [cell.pairs[0],cell.pairs.at(-1)])
    for(const a of ['A','V1','V2','V2_safe','V2_counter']){
        const r=resolve(cell.sc,p.seed,a);
        assert.deepEqual(r.data,p.out[a]);
        exact.push({seed:p.seed,arm:a,used:r.used});
    }
// Fresh paired seeds, start at contact and at long range, same level and kits.
// Include no-cue and one-sided fights in the denominator.
const variants=[];
for(const [i,cell] of cells.entries()) for(const band of ['ENGAGED','LONG']){
    const seed=990000+i,sc={...cell.sc,band},results={};
    for(const a of ['A','V2','V2_safe','V2_counter'])results[a]=resolve(sc,seed,a);
    variants.push({rank:cell.rank,style:cell.style,anchor:sc.opponent.anchor,seed,band,
        cue:results.V2.signalCount,counter:results.V2_counter.used,
        outcomes:Object.fromEntries(Object.entries(results).map(([k,r])=>[k,r.data.slice(0,2)]))});
}
const byBand=Object.fromEntries(['ENGAGED','LONG'].map(b=>{
    const rows=variants.filter(x=>x.band===b);
    return [b,{n:rows.length,cue:rows.filter(x=>x.cue).length,counter:rows.filter(x=>x.counter).length,
        ...Object.fromEntries(['A','V2','V2_safe','V2_counter'].map(k=>[k,rows.filter(x=>win(x.outcomes[k])).length]))}];
}));
const output={source,independentlyRead,same:exact.length,byBand,variants};
writeFileSync(new URL('./a.json',import.meta.url),JSON.stringify(output,null,1)+'\n');
console.log({...output,variants:undefined});
