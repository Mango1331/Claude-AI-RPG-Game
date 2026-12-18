import test from 'node:test';
import assert from 'node:assert/strict';
import {poses} from '../../src/ui/stage/rig-motion.js';
import {gestureVariants} from '../../src/ui/stage/rig-martial.js';
import {battleScore,stageSlots,combatResult} from '../../src/ui/stage/combat-timeline.js';
import {duel,duels} from '../../tools/stage_gallery/duels.mjs';
import {loadProductContent} from '../helpers.js';
import {placeActor} from '../../src/party_line.js';
import {orderedPhase} from '../../src/combat.js';
import {Dice} from '../../src/rng.js';

const content=await loadProductContent();
const examples=duels(content);
const moves=(action,variant,peak=.5)=>{
    const rogue=['fang','cut','razor','thrust','lunge','fan','guarded','dodge'].includes(action);
    const mage=action==='hit'||action==='sidestep';
    const [type,weapon]=mage?['mage','staff']:rogue?['rogue','knife']:action==='strike'?['skeleton','']:['warrior','sword'];
    return poses(type,action,weapon,{variant,peak});
};
const sin=a=>Math.sin(a*Math.PI/180),cos=a=>Math.cos(a*Math.PI/180);

// Recompose the near wrist and ankle through the actual drawing's parents
// including the moving shoulder. No reliance on an unreachable IK request.
function grip(p){
    const u=p.arm,v=u+p.elbow,a=p.chest;
    const x=(-14+p.shoulder[0]-28*sin(u)-28*sin(v))*p.chestScale;
    const y=-42+p.shoulder[1]+28*cos(u)+28*cos(v);
    return {x:p.x+x*cos(a)-y*sin(a),y:p.y+x*sin(a)+y*cos(a),tilt:a+v+p.hand};
}
function foot(p,front){
    const u=front?p.farHip:p.hip,v=u+(front?p.farKnee:p.knee);
    return {x:p.x+(front?9:-10)-42*(sin(u)+sin(v)),y:p.y+42*(cos(u)+cos(v))};
}

test('IV | active martial class actions, sidestep and unarmed skeleton have distinct full-body alternatives',()=>{
    const active=examples.filter(e=>['Warrior','Rogue'].includes(e.group));
    const expected=content.rules.fe?.arsenal ? 16 : 14;
    assert.equal(active.length,expected);
    if(content.rules.fe?.arsenal) {
        const pose=name=>battleScore(active.find(e=>e.name===name).result).at(-1).recipe.pose;
        assert.equal(pose('Twin Fang'),'fang');
        assert.equal(pose('Storm Step'),'storm');
    }
    const defaults=[];
    for(const action of [...active.map(e=>battleScore(e.result).at(-1).recipe.pose),'strike','sidestep']){
        const names=Object.keys(gestureVariants[action]);
        assert.equal(names.length,3,action);
        assert.deepEqual(moves(action),moves(action,names[0]));
        assert.deepEqual(moves(action),moves(action,'unknown'));
        const shapes=new Set();
        for(const variant of names){
            const samples=moves(action,variant,.37);
            const tag=action+' / '+variant;
            assert.equal(samples[0].at,0,tag);
            assert.deepEqual(samples.at(-1),{...samples[0],at:1},tag);
            assert.equal(samples.filter(f=>f.at===.37).length,1,tag);
            assert.deepEqual(samples,moves(action,variant,.37),tag);
            // No timing, colour, scale or effect data in the signature.
            shapes.add(JSON.stringify(samples.map(p=>[p.x,p.y,p.arm,p.elbow,p.hip,p.knee,p.farArm,p.chest])));
            for(const [i,p] of samples.entries()){
                if(i)assert.ok(samples[i-1].at<p.at,tag);
                assert.ok(Object.values(p).flat().every(Number.isFinite),tag);
                assert.ok(p.elbow<0 && p.elbow>=-148 && p.farElbow<0 && p.farElbow>=-148,tag);
                for(const front of [true,false])assert.ok(foot(p,front).y<187.01,tag);
                if(i)for(const k of ['arm','farArm'])assert.ok(Math.abs(samples[i-1][k]-p[k])<120,tag+' '+k);
            }
            const peak=samples.find(p=>p.at===.37);
            if(!['guard','deflect','dodge','sidestep'].includes(action))
                assert.ok(Math.max(...samples.map(s=>grip(s).x))-grip(peak).x<2,tag);
        }
        assert.equal(shapes.size,3,action);
        defaults.push([...shapes][0]);
    }
    assert.equal(new Set(defaults).size,expected+2);
});

test('IV | Long Lunge plants a longer stance and straightens the arm, with or without a booked step',()=>{
    const {api,record,result:lunge}=duel(content,'rogue.long_lunge');
    const thrust=moves('thrust').find(f=>f.at===.5);
    for(const variant of Object.keys(gestureVariants.lunge)){
        const samples=moves('lunge',variant);
        const peak=samples.find(f=>f.at===.5);
        assert.ok(peak.x-thrust.x>24);
        assert.ok(grip(peak).x-grip(thrust).x>30);
        assert.ok(peak.elbow>-20);
        assert.ok(foot(peak,true).x-foot(peak,false).x>100);
        assert.ok(Math.abs(foot(peak,true).y-187)<.01);
        assert.ok(samples.some(f=>f.at<.4 && f.y>=140 && f.x<62));
    }
    // Repeat the same legal action from ENGAGED. Build the fixture before
    // resolution so the engine decides whether this attack includes a path.
    const {target,skill}=record,before=api.receipt.before;
    placeActor(before.encounter,'pc',before.encounter.line.x[target]);
    const enc=structuredClone(before.encounter);
    const ctx={state:before,content,enc,c:true,dice:Dice.from(before)};
    const {records,illegal}=orderedPhase(ctx,[{kind:'attack',target,skill}]);
    assert.equal(illegal,undefined);
    assert.ok(!records[0].move);
    const events=[{t:'encounter.updated',d:{encounter:enc}},
        {t:'outcome.recorded',d:{outcome:{kind:'combat',records}}}];
    const here=combatResult({content,revision:1,state:{...before,encounter:enc},receipt:{events,before}});
    const a=battleScore(lunge),b=battleScore(here);
    assert.equal(stageSlots(lunge.cast,a).trips.size,1);
    assert.equal(stageSlots(here.cast,b).trips.size,0);
    assert.deepEqual(a.at(-1).hits.map(h=>h.target),[target]);
    assert.deepEqual(b[0].hits.map(h=>h.target),[target]);
    assert.equal(b[0].recipe.variant,'deep');
    assert.deepEqual(a.at(-1).recipe,{...b[0].recipe,variant:'spring'});
    assert.equal(b.length,1);
});

test('IV | dodge, sway and airborne recovery differ on a fixed stage',()=>{
    for(const action of ['dodge','sidestep']){
        const at=v=>moves(action,v).find(f=>f.at===.5);
        assert.ok(at('duck').y>150 && at('duck').body>40);
        assert.ok(at('sway').x<60 && at('sway').body<0);
        for(const front of [true,false])assert.ok(foot(at('bound'),front).y<150);
    }
});

test('IV | an unarmed skeleton gets a visible swipe and a matching recoil on the separate target clock',()=>{
    const normals=poses('warrior','fist','');
    assert.notDeepEqual(poses('skeleton','strike',''),normals);
    assert.deepEqual(poses('skeleton','strike','sword'),poses('skeleton','slash','sword'));
    const reactions=Object.keys(gestureVariants.strike).map(variant=>{
        const impact=moves('strike',variant).find(f=>f.at===.5);
        assert.ok(grip(impact).x>171);
        assert.deepEqual(moves('hit',variant,.2),moves('hit',variant,.7));
        return JSON.stringify(moves('hit',variant));
    });
    assert.equal(new Set(reactions).size,3);
    assert.deepEqual(moves('hit','unrelated'),moves('hit'));
});

test('IV | a horizontal Cleave foreshortens through the turn and a descending arc clears the high guard',()=>{
    const sweep=moves('cleave');
    const crest=moves('heavy');
    const impact=sweep.find(f=>f.at===.5);
    assert.ok(sweep.some(p=>p.at<.5 && p.weaponScale<.4 && p.chestScale<.9));
    assert.ok(sweep.some(p=>p.at>.5 && p.weaponScale<.5));
    assert.equal(impact.weaponScale,1);
    assert.ok(Math.abs(grip(impact).tilt-90)<5);
    assert.ok(crest.some(p=>p.at<.5 && grip(p).y<28 && grip(p).tilt<0));
    assert.ok(crest.some(p=>p.at>.5 && grip(p).y>123 && grip(p).tilt>110));
});
