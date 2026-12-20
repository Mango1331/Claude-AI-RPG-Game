import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from '../sim/combat.mjs';
import {Dice} from '../../src/rng.js';
import {runCombat,terminal} from '../../src/combat.js';
import {advance,signal} from './signal.mjs';
import {choose,fight} from './fights.mjs';
import {matrix,fixture} from './profiles.mjs';

const c=await load();
const open=(scene='bear',build='shield',seed=7200)=>fixture(c,[...matrix()].find(m=>m.scene===scene&&m.build===build))(seed);

test('Waiting for the player, choice and repeated inspection do not advance the RNG or mutate the signal',()=>{
    const ctx=open();
    signal(ctx,'tell','sweep');
    assert.ok(!ctx.enc.signal);
    advance(ctx,null,'tell','sweep');
    const before=JSON.stringify(ctx.enc), cursor=ctx.dice.n;
    assert.equal(choose(ctx,'read').move,'away');
    assert.equal(choose(ctx,'wrong').phase[1].skill,'warrior.guard');
    signal(ctx,'tell','spring');
    assert.equal(JSON.stringify(ctx.enc),before);
    assert.equal(ctx.dice.n,cursor);
});

test('At the same stop, bait, sweep and glancing strike resolve separately with unchanged fixed profile',()=>{
    for (const [mode,first,factor] of [['tell','sweep',0],['tell','spring',1.4],['graze','sweep',0.65]]) {
        const ctx=open();
        advance(ctx,null,mode,first);
        const fixed=structuredClone(ctx.enc.combatants.foe0.fixed);
        const response=advance(ctx,choose(ctx,'leave'),mode,first);
        const blow=response.records.find(r=>r.actor==='foe0');
        assert.equal(blow.factor??0,factor);
        assert.equal(blow.kind,factor?'attack':'hold');
        assert.equal(ctx.enc.signal,undefined);
        assert.deepEqual(ctx.enc.combatants.foe0.fixed,fixed);
    }
});

test('Binding uses a damaging basic against this target only. Enemy intent remains authoritative',()=>{
    for (const policy of ['focus','jab']) {
        const ctx=open();
        advance(ctx,null,'bind','spring');
        const act=choose(ctx,policy);
        const response=advance(ctx,act,'bind','spring');
        assert.equal(response.records.find(r=>r.intent).bound,policy==='jab');
    }
    const pack=open('pack','knife');
    advance(pack,null,'bind','spring');
    if (!pack.enc.signal) advance(pack,choose(pack,'press'),'bind','spring');
    assert.equal(pack.enc.signal.id,'foe2');
    const result=advance(pack,{kind:'attack',target:'foe0',skill:'rogue.basic_attack'},'bind','spring');
    assert.equal(result.records.find(r=>r.intent).bound,false);
    const ctx=open();
    advance(ctx,null,'tell','sweep');
    ctx.enc.intents.foe0='surrender';
    const answer=advance(ctx,choose(ctx,'press'),'tell','sweep');
    assert.equal(answer.records.at(-1).kind,'surrender');
});

test('A pending signal replays after JSON reload, a boss never calls every turn',()=>{
    const ctx=open('gate');
    advance(ctx,null,'tell','sweep');
    while (!ctx.enc.signal && !terminal(ctx.enc)) advance(ctx,choose(ctx,'press'),'tell','sweep');
    assert.ok(ctx.enc.signal);
    const copy={...ctx,enc:JSON.parse(JSON.stringify(ctx.enc)),dice:new Dice(ctx.dice.seed,ctx.dice.n)};
    const play=t=>{
        while(!terminal(t.enc)) advance(t,choose(t,'read'),'tell','sweep');
        return JSON.stringify(t.enc);
    };
    assert.equal(play(ctx),play(copy));
    const turns=ctx.enc.calls;
    assert.deepEqual(turns.map(r=>r.kind),['sweep','spring']);
    assert.ok(turns[1].round>turns[0].round+1);
});

test('Two signals swap the winning response. Last recorded round is the duration',()=>{
    for(const kind of ['sweep','spring']) for(const policy of ['stay','leave']) {
        const ctx=open();
        const r=fight(ctx,'tell',policy,kind);
        assert.equal(r.hp>0,(policy==='leave')===(kind==='sweep'));
        assert.equal(r.round,ctx.enc.log.at(-1).round);
    }
});

test('Six offline cases expose 21 outcomes, including the protection paradox',()=>{
    const html=readFileSync(new URL('Spielprobe.html',import.meta.url),'utf8');
    const pages=JSON.parse(html.split('type="application/json">')[1].split('</script>')[0]);
    assert.equal(pages.length,6);
    assert.equal(pages.flatMap(p=>p.answers).length,21);
    assert.deepEqual(pages.at(-1).answers.map(a=>a.ally),[0,26,0]);
});

// Optional independent reference extracted from the base revision. Only the policy is shared.
if (process.env.GD5_ENGINE) test('All 360 baseline encounter records and RNG cursors match GD5',async()=>{
    const baseline=await import(process.env.GD5_ENGINE+'/src/combat.js');
    for (const cell of matrix()) {
        const make=fixture(c,cell);
        function play(resolve) {
            const ctx=make(8107);
            resolve(ctx,null);
            while (!terminal(ctx.enc)) {
                const r=resolve(ctx,choose(ctx,'routine'));
                assert.ok(!r.illegal && ctx.enc.round<60);
            }
            return [ctx.enc,ctx.dice.n];
        }
        assert.deepEqual(play(runCombat),play(baseline.runCombat));
    }
});
