import test from 'node:test';
import assert from 'node:assert/strict';
import {load} from '../../../sim/combat.mjs';
import {attackAction,runCombat} from '../../../../src/combat.js';
import {choose,duel,specimen} from './swarm.mjs';
import {intensity,swarmAttack,swarmCue} from './trait.mjs';

const content=await load();
const pair=specimen(content,'book',10,'knot');
const close={kind:'close_and_attack'};

test('Exactly at the threshold only one sting survives, also on an imported wound',()=>{
    for (const [swarm,edge] of [['fray',70],['half',50]]) {
        const c={fixed:{max_hp:100,swarm},current:{hp:edge}};
        assert.equal(intensity(c),1);
        c.current.hp++;
        assert.equal(intensity(c),2);
        const x=pair(96112,swarm);
        x.enc.combatants.foe0.current.hp=40;
        const y=pair(96112,'gd5');
        y.enc.combatants.foe0.current.hp=40;
        const {density,...attack}=swarmAttack(x,'foe0',close,'pc');
        assert.equal(density,1);
        assert.deepEqual(attack,attackAction(y,'foe0','pc',null,{move:'closer'}));
        assert.equal(x.dice.n,y.dice.n);
    }
});

test('A two-strike action moves once, stops at defeat and never rerolls the first sting',()=>{
    const a=pair(96100,'half'), b=pair(96100,'double');
    const attack=swarmAttack(a,'foe0',close,'pc');
    assert.equal(attack.strikes.length,2);
    assert.deepEqual(a.enc.line.x,{pc:0,foe0:0,foe1:1});
    b.enc.combatants.pc.current.hp=1;
    const final=swarmAttack(b,'foe0',close,'pc');
    assert.equal(final.strikes.length,1);
    assert.equal(final.strikes[0].variance,attack.strikes[0].variance);
    assert.ok(final.strikes[0].defeated);
    assert.ok(b.dice.n<a.dice.n);
});

test('Neither a distant swarm nor a different monster gets a free action or roll',()=>{
    for (const layout of ['road','caster']) {
        const ctx=specimen(content,'book',10,layout)(96112,'double');
        const before=JSON.stringify([ctx.enc,ctx.dice]);
        assert.equal(swarmAttack(ctx,'foe1',close,'pc'),undefined);
        assert.equal(JSON.stringify([ctx.enc,ctx.dice]),before);
    }
});

test('No hidden rolls in planning. Same actor, same enemy, different winner',()=>{
    const x=pair(96112,'half');
    runCombat(x,null);
    const before=JSON.stringify([x.enc,x.dice]);
    assert.equal(choose(x,'book','area').skill,'mage.arcane_wave');
    assert.equal(choose(x,'book','focus').skill,'mage.flame_lance');
    assert.equal(JSON.stringify([x.enc,x.dice]),before);
    assert.equal(duel(pair(96112,'half'),'book','area').win,0);
    assert.equal(duel(pair(96112,'half'),'book','focus').hp,2);
    assert.equal(duel(pair(96112,'fray'),'book','area').win,1);
});

test('Spreading cuts can help, but the cheap area combo is stronger',()=>{
    const make=specimen(content,'fan',10,'knot');
    const play=policy=>duel(make(96102,'fray'),'fan',policy,true);
    assert.equal(play('focus').hp,0);
    assert.equal(play('spread').hp,8);
    assert.equal(play('step').second,0);
    assert.ok(play('step').hp>play('spread').hp);
    assert.deepEqual(play('step'),play('step'));
});

test('Visible state changes only after the actual wound, without a new initiative slot',()=>{
    const ctx=pair(97207,'half');
    const threat=ctx.enc.combatants.foe0;
    assert.equal(swarmCue(threat),'Zwei Stiche · bei 58 HP oder weniger nur einer');
    const result=duel(ctx,'book','finish',true);
    assert.deepEqual([result.hp,result.mp,result.multi],[39,46,1]);
    assert.equal(swarmCue(threat),'');
    const attacks=ctx.enc.log.filter(r=>r.actor==='foe0');
    assert.deepEqual(attacks.map(r=>[r.round,r.strikes.length]),[[1,2],[2,1],[3,1]]);
    assert.equal(swarmCue(pair(97207,'gd5').enc.combatants.foe0),'');
});
