import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {load,fingerprint} from '../../../sim/combat.mjs';
import {runCombat,terminal} from '../../../../src/combat.js';
import {Dice} from '../../../../src/rng.js';
import {build,label,pick,play,requireValid,start,styles,view} from './harness.mjs';
import {options} from './choices.mjs';
import {signal,arm,disarm} from './signature.mjs';

const content = await load();
const cases = [
    // Fixed fixtures selected before paired measurement. Vary both initiative contexts.
    ['F1',5,'SHORT',  ['bear','elite',5],  ['boar','boss',5]],
    ['F2',10,'MEDIUM',['bear','boss',7],   ['boar','elite',10]],
    ['E1',18,'SHORT', ['bear','elite',17], ['boar','boss',17]],
    ['E2',26,'MEDIUM',['bear','boss',22],  ['boar','elite',26]],
];
const K = 4;
const arms = {
    A:'off', A_safe:'off', A_counter:'off', A_look:'off',
    V1:'v1', V1_safe:'v1',
    V2:'v2', V2_safe:'v2', V2_counter:'v2', V2_look:'v2',
};
const fields = ['outcome','HP%','STA%','MP%','arrows','turns','actions','firstPhase','declared'];
const compact = r=>[r.outcome,+r.hp.toFixed(3),+r.sta.toFixed(3),+r.mp.toFixed(3),r.arrows,r.turns,r.actions,label(r.history[0] || []),r.declared ?? r.history.reduce((n,p)=>n+p.length,0)];

function copy(ctx, dice) {
    return {...ctx,enc:structuredClone(ctx.enc),state:structuredClone(ctx.state),dice};
}
// One executable PC phase, exactly one enemy turn if alive, then normal tactics.
function finish(ctx,variant,first) {
    let calls=0;
    const r = play(ctx, x=>calls===0 && first ? first : pick(x,'protect'), {
        resolve:(x,phase)=>{
            const ticket = arm(x,phase,variant);
            if (ticket) assert.equal(calls,0,'repeated signal');
            calls++;
            let turn;
            try { turn=runCombat(x,{phase}); }
            finally { disarm(x,ticket); }
            assert.ok(turn.records.filter(r=>r.actor!=='pc' && r.kind==='attack').length<=1);
            if (ticket && !turn.illegal) {
                if (ticket.counter) assert.ok(turn.records.some(r=>r.consumed?.includes('GD3 Counter')));
                const foe = x.enc.combatants[ticket.id];
                assert.equal(foe.fixed.atk,ticket.atk);
                if (!foe.current.defeated) {
                    const oldX = x.enc.line.x.pc;
                    const firstFoe = turn.records.find(r=>r.actor===ticket.id);
                    const foeAt = firstFoe?.move?.from ?? firstFoe?.from ?? x.enc.line.x[ticket.id];
                    assert.equal(Math.abs(oldX-foeAt),ticket.gap,'preview and committed line');
                }
            }
            return turn;
        }
    });
    requireValid(r);
    assert.ok(['dead','won'].includes(r.outcome),r.outcome);
    return r;
}

// One-shot portfolio from the cue, L2 bestiary knowledge, no later re-planning.
// The four fresh streams are common to all alternatives and distinct from live seeds.
function forecast(ctx,variant,moves) {
    const values = {};
    let choice, best = -Infinity;
    for (const [key,phase] of Object.entries(moves)) {
        const same = Object.keys(values).find(k=>label(moves[k])===label(phase));
        if (same) { values[key]=values[same]; continue; }
        let score=0;
        for (let k=0;k<K;k++) {
            const trial=copy(ctx,new Dice(300001+k*7919+ctx.enc.round*197));
            const r=finish(trial,variant,phase);
            score += r.outcome==='won' ? r.hp : -100;
        }
        values[key]=score/K;
        if (values[key]>best) { best=values[key]; choice=key; }
    }
    return choice;
}

function pair(sc,seed) {
    const ctx = start(content,sc,seed), prefix=[];
    while (!terminal(ctx.enc) && !signal(ctx)) {
        assert.equal(ctx.enc.current,'pc');
        assert.ok(prefix.length<50);
        const phase = pick(view(ctx),'protect');
        const step = runCombat(ctx,{phase});
        assert.ok(!step.illegal && !step.records.some(r=>r.illegal));
        prefix.push(phase);
    }
    const moves = signal(ctx) ? options(view(ctx)) : {};
    const choices = {};
    if (signal(ctx)) {
        for (const v of ['off','v2']) choices[v]=forecast(view(ctx),v,moves);
    }
    const out = {};
    for (const [armName,variant] of Object.entries(arms)) {
        const policy = armName.split('_')[1] || 'regular';
        const first = moves[policy==='look' ? choices[variant] : policy] || moves.regular;
        const branch = copy(ctx,new Dice(ctx.dice.seed,ctx.dice.n));
        const r = finish(branch,variant,first);
        r.turns += prefix.length;
        r.declared = prefix.concat(r.history).reduce((sum,p)=>sum+p.length,0);
        out[armName]=compact(r);
    }
    if (!signal(ctx)) for (const arm of Object.keys(arms)) assert.deepEqual(out[arm],out.A);
    if (moves.safe) {
        assert.deepEqual(out.A_safe,out.V1_safe);
        assert.deepEqual(out.A_safe,out.V2_safe);
    }
    return {seed,round:signal(ctx)?.round || null,safe:!!moves.safe,counter:!!moves.counter,choices,out};
}

const controls = [];
for (const style of styles) {
    for (const [anchor,type,level,count] of [['bear','normal',1,1],['boar','normal',10,1],
        ['boar','elite',3,2],['bear','boss',2,2],['wolf','elite',4,1]]) {
        const sc={id:'control',pc:build(style,10,'balanced'),band:'MEDIUM',opponent:{anchor,level,type,count}};
        for (let seed=950;seed<954;seed++) {
            const a = start(content,sc,seed), b = start(content,sc,seed);
            const plain = requireValid(play(a,x=>pick(x,'protect')));
            const extra = requireValid(play(b,x=>pick(x,'protect'),{
                resolve:(x,phase)=>{
                    const ticket = arm(x,phase);
                    assert.equal(ticket,null);
                    return runCombat(x,{phase});
                }
            }));
            assert.deepEqual(plain,extra);
            assert.deepEqual(a.enc,b.enc);
            assert.deepEqual(a.dice,b.dice);
            if (level===1) assert.equal(plain.outcome,'won');
            controls.push({style,anchor,type,level,count,seed,row:compact(plain)});
        }
    }
}
const cells = [];
for (const [rank,level,band,...monsters] of cases) for (const [anchor,type,monsterLevel] of monsters) {
    for (const style of styles) {
        const sc = {id:'duel',pc:build(style,level,'balanced'),band,opponent:{anchor,type,level:monsterLevel}};
        const pairs = [];
        for (let i=0;i<16;i++) pairs.push(pair(sc,12000+cells.length*100+i));
        cells.push({style,rank,sc,pairs});
    }
    console.log(rank,anchor,type,cells.length,'cells');
}
const data = {source:fingerprint(),K,arms,fields,controls,cells};
writeFileSync(new URL('./pairs.json',import.meta.url),JSON.stringify(data).replaceAll('},{"seed":','},\n{"seed":').replaceAll('},{"style":','},\n{"style":')+'\n');
