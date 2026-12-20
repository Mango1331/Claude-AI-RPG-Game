import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {matrix} from './profiles.mjs';
import {plans} from './fights.mjs';

const [pilot,confirmation,out]=process.argv.slice(2);
const read=(dir,file)=>JSON.parse(readFileSync(join(dir,file+'.json'),'utf8'));
const rowsOut=(name,rows)=>writeFileSync(join(out,name+'.csv'),[Object.keys(rows[0]),...rows.map(Object.values)].map(x=>x.join(',')).join('\n')+'\n');
const write=(name,data)=>writeFileSync(join(out,name+'.json'),JSON.stringify(data,null,2)+'\n');
const fixed=['routine','guard','kite','press','basic','leave','stay','jab'];
const inputs=[read(pilot,'run'),read(confirmation,'run')];
assert.deepEqual(inputs.map(i=>[i.start,i.count]),[[7200,4],[8100,32]]);
for(const m of inputs) assert.deepEqual(m.plans,plans);
assert.equal(inputs[0].source,inputs[1].source);
mkdirSync(out,{recursive:true});
const totals=new Map(), pairs=new Map(), cellStats=[],digests=[],choices=[],cross=[];
const add=(m,key,row)=>{ if(!m.has(key)) m.set(key,row); return m.get(key); };
const win=r=>Number(r.outcome==='win');
function record(key,r) {
    const t=add(totals,key,{n:0,wins:0,losses:0,other:0,turns:0,round:0,hp:0,sta:0,mp:0,arrows:0,
        signalled:0,signals:0,bound:0,miss:0,proof:0,winHp:0,winSta:0,winMp:0});
    t.n++;
    t.wins+=win(r);
    t.losses+=Number(r.outcome==='loss');
    t.other+=Number(!['win','loss'].includes(r.outcome));
    t.signalled+=Number(r.signals>0);
    t.proof+=Number(!!r.proofs);
    for(const k of ['turns','round','hp','sta','mp','arrows','signals','bound','miss']) t[k]+=r[k];
    if(win(r)) { t.winHp+=r.hp; t.winSta+=r.sta; t.winMp+=r.mp; }
}
function compare(key,a,b) {
    const t=add(pairs,key,{n:0,aOnly:0,bOnly:0,both:0,neither:0,aMoreHP:0,bMoreHP:0,
        costTrade:0,hpDeltaBoth:0,staDeltaBoth:0,mpDeltaBoth:0,turnDeltaBoth:0,changedProofBoth:0});
    t.n++;
    if (win(a) && win(b)) {
        t.both++;
        t.aMoreHP+=Number(a.hp>b.hp);
        t.bMoreHP+=Number(b.hp>a.hp);
        t.hpDeltaBoth+=a.hp-b.hp;
        t.staDeltaBoth+=a.sta-b.sta;
        t.mpDeltaBoth+=a.mp-b.mp;
        t.turnDeltaBoth+=a.turns-b.turns;
        t.changedProofBoth+=Number(a.proofs!==b.proofs);
        t.costTrade+=Number((a.hp-b.hp)*(a.sta-b.sta)>0 || (a.hp-b.hp)*(a.mp-b.mp)>0);
    } else if (win(a)) t.aOnly++;
    else if (win(b)) t.bOnly++;
    else t.neither++;
}
function group(data,cell,meta) {
    assert.deepEqual(data.cell,cell);
    assert.equal(data.sha256,createHash('sha256').update(JSON.stringify(data.rows)).digest('hex'));
    assert.equal(data.rows.length,meta.fights/meta.cells);
    const groups=new Map();
    for(const r of data.rows) {
        const g=add(groups,r.seed,{sweep:{},spring:{},'-':{}});
        const key=r.mode+'.'+r.policy;
        assert.ok(!g[r.first][key]);
        g[r.first][key]=r;
    }
    assert.equal(groups.size,meta.count);
    return groups;
}
// Exploratory competitiveness: equal prefix before first signal, distinct orders
// in at least half the starts, a minimum win rate and a bounded gap from best.
const routes=[];
const commonPrefix=['press','stay','leave','read','focus','jab','answer'];
function viability(data,tag) {
    const starts=[...data.values()].flatMap(g=>names.map(n=>g[n]));
    const lines=commonPrefix.map(p=>starts.map(t=>t['tell.'+p]));
    const victories=lines.map(r=>r.reduce((n,k)=>n+win(k),0));
    const best=Math.max(...victories);
    for(const tolerance of [0,3,6]) {
        const eligible=victories.map(n=>n>=starts.length/2 && n>=best-tolerance);
        const distinct=[];
        for(const [i,row] of lines.entries()) for(let j=0;j<i;j++) {
            if (!eligible[i] || !eligible[j]) continue;
            const count=row.filter((r,k)=>r.choice!==lines[j][k].choice).length;
            if(count>=starts.length/2) distinct.push(commonPrefix[j]+'+'+commonPrefix[i]);
        }
        routes.push({...tag,tolerance,best,eligible:eligible.filter(Boolean).length,pairs:distinct.length,examples:distinct.join('|')});
    }
}
const names=['sweep','spring'];
for (const [k,cell] of [...matrix()].entries()) {
    const tag={scene:cell.scene,build:cell.build,quality:cell.quality};
    const p=read(pilot,k), c=read(confirmation,k);
    group(p,cell,inputs[0]);
    const data=group(c,cell,inputs[1]);
    viability(data,tag);
    digests.push({...tag,calibration:p.sha256,confirmation:c.sha256});
    // Freeze a blind policy from 4 other seeds × both lead patterns. Ties: total
    // remaining HP, then original order. Never select on a confirmation outcome.
    const scores=fixed.map(policy=>{
        const values=p.rows.filter(r=>r.mode==='tell'&&r.policy===policy);
        return {policy,wins:values.reduce((n,r)=>n+win(r),0),hp:values.reduce((n,r)=>n+r.hp,0)};
    });
    const blind=scores.sort((a,b)=>b.wins-a.wins||b.hp-a.hp)[0].policy;
    const sw={...tag,blind,n:data.size,signal:0,different:0,bothWays:0,reverse:0,
        immediateSwing:0,hpSwing:0,hpSwing10:0,watchOnly:0,routineOnly:0,fitOnly:0,watchOverFit:0};
    for (const [seed,g] of data) {
        const base=g['-'];
        const constraints=['all',cell.scene,cell.build,cell.quality,'seed'+seed];
        for(const [key,r] of Object.entries(base)) for(const s of constraints) record(s+','+key,r);
        const swing=[];
        for (const kind of names) {
            const t=g[kind];
            const stay=t['tell.stay'], leave=t['tell.leave'], best=t['tell.'+blind];
            const read=t['tell.read'], watch=t['tell.watch'], routine=t['tell.routine'];
            const chosen=kind==='sweep'?leave:stay, other=kind==='sweep'?stay:leave;
            assert.equal(read.choice,chosen.choice);
            assert.equal(t['tell.wrong'].choice,other.choice);
            assert.equal(!!stay.signals,!!leave.signals);
            swing.push({different:stay.choice!==leave.choice,signalled:!!stay.signals,
                wins:win(chosen)-win(other),immediate:chosen.next-other.next,
                hp:win(chosen)&&win(other)?chosen.hp-other.hp:0});
            for(const [key,r] of Object.entries({...t,'tell.fitted':best})) {
                for(const s of [...constraints,kind]) record(s+','+key,r);
            }
            const list=[
                ['watch','routine'],['watch','fitted'],['watch','guard'],['watch','gd5.routine'],
                ['routine','gd5.routine'],['read','wrong'],['read','stay'],['read','leave'],
                ['focus','read'],['bind.answer','answer'],['bind.answer','focus'],['bind.answer','read'],
                ['bind.jab','jab'],['bind.read','read'],['bind.basic','basic'],['bind.answer','bind.jab']
            ];
            const row=id=>id==='fitted'?best:base[id]||t[id.includes('.')?id:'tell.'+id];
            for(const [a,b] of list) {
                for(const s of ['all',kind,cell.build,cell.scene]) compare([s,a,b].join(','),row(a),row(b));
            }
            sw.watchOnly+=Number(win(watch)>win(routine));
            sw.routineOnly+=Number(win(watch)<win(routine));
            sw.fitOnly+=Number(win(watch)<win(best));
            sw.watchOverFit+=Number(win(watch)>win(best));
        }
        assert.equal(swing[0].different,swing[1].different);
        assert.equal(swing[0].signalled,swing[1].signalled);
        sw.signal+=Number(swing[0].signalled);
        if (!swing[0].different) continue;
        sw.different++;
        sw.immediateSwing+=Number(swing.every(x=>x.immediate>0));
        sw.hpSwing+=Number(swing.every(x=>x.hp>0));
        sw.hpSwing10+=Number(swing.every(x=>x.hp>=10));
        sw.bothWays+=Number(swing.every(x=>x.wins>0));
        sw.reverse+=Number(swing.every(x=>x.wins<0));
        if(swing.every(x=>x.wins>0)) cross.push({...tag,seed});
    }
    choices.push(sw);
    for(const [mode,strategies] of Object.entries(plans)) for(const policy of strategies) {
        const rows=c.rows.filter(r=>r.mode===mode&&r.policy===policy);
        const sum=fn=>rows.reduce((n,r)=>n+fn(r),0);
        cellStats.push({...tag,mode,policy,n:rows.length,wins:sum(win),hp:sum(r=>r.hp),turns:sum(r=>r.turns),
            sta:sum(r=>r.sta),mp:sum(r=>r.mp),arrows:sum(r=>r.arrows)});
    }
}
const split=(m,fields)=>[...m].map(([key,row])=>({...Object.fromEntries(key.split(',').map((v,i)=>[fields[i],v])),...row}));
rowsOut('totals',split(totals,['slice','plan']));
rowsOut('pairs',split(pairs,['slice','a','b']));
rowsOut('switch',choices);
rowsOut('routes',routes);
rowsOut('cells',cellStats);
rowsOut('digests',digests);
write('meta',{inputs,firstTenDoubleReversals:cross.slice(0,10)});
console.log('Complete',inputs.map(i=>i.fights),'double reversals',cross.length);
