// Run from avereth-engine with node tools/kampflabor/defense.mjs.
// A paired test of Guard as evidence. Only copies of career records change.
import assert from 'node:assert/strict';
import {load, character, setup} from '../sim/combat.mjs';
import {initEncounter, orderedPhase, runCombat, terminal} from '../../src/combat.js';
import {fightProgress, skillFightQualifies} from '../../src/skills.js';
import {applyCareerEvent, fightFeats} from '../../src/v4/feats.js';
import {classPaths} from '../../src/v4/class_growth.js';
import {Dice} from '../../src/rng.js';

const content = await load();
const guard = {kind:'skill', skill:'warrior.guard'};
const strike = {kind:'attack', target:'foe0', skill:'warrior.heavy_slash'};
const pc = {level:10, class:'warrior', skills:[guard.skill, strike.skill]};
const helper = 'npc.helper';
const seeds = 128;

function fixture(anchor, level) {
    const {state} = setup(content, {id:'start', pc, band:'ENGAGED', opponent:{anchor, level, type:'elite'}}, 1);
    state.entities[helper] = {...character(content, pc).entities.pc, id:helper, kind:'npc', name:'Helper'};
    state.scene.positions[helper] = {band:'ENGAGED', cover:'none'};
    state.scene.present.push(helper, strike.target);
    state.scene.awareness[helper] = 'aware';
    return state;
}

function resolve(x, action) {
    const result = runCombat(x, action);
    assert.ok(!result.illegal, result.illegal);
    return result.records;
}

// Pair only the immediate enemy answer, ignoring divergences in attacker, target or draw.
function savedHp(actual, without) {
    const hits = records => records.filter(r=>r.actor===strike.target).flatMap(r=>r.strikes||[]).filter(s=>s.target==='pc');
    const a=hits(actual), b=hits(without);
    if (!a.length || a.length!==b.length) return 0;
    let saved = 0;
    for (const [i,h] of a.entries()) {
        for (const k of ['power','variance','crit_roll','hp_before']) if (h[k]!==b[i][k]) return 0;
        saved += h.hp_after - b[i].hp_after;
    }
    return Math.max(0, saved);
}

function fight(start, seed, policy) {
    const state=structuredClone(start), dice=new Dice(seed);
    const enc=initEncounter(state,content,dice,{actor:'pc',target:strike.target,engage:true},
        [{id:strike.target,side:'hostile'}],'defense.'+seed,{c:true,helpers:[{id:helper,via:'stance',foe:strike.target}]});
    enc.trigger=null; // open contact without a predeclared attack
    const x={state,content,enc,dice,c:true};
    resolve(x,null);
    let saves=0, saved=0, turns=0;
    while (!terminal(enc)) {
        assert.ok(++turns<=30,'unexpected stalemate');
        const act = policy==='guard' || (policy==='once' && turns>1) ? [] : [strike];
        // Last attacker often draws retaliation. Use only visible turn order.
        const after = enc.order.slice(enc.order.indexOf('pc')+1).concat(enc.order.slice(0,enc.order.indexOf('pc')));
        const defend = policy!=='strike' && (policy!=='read' || after[0]===strike.target);
        const phase = defend ? [guard,...act] : act;
        while (phase.length && orderedPhase(x,phase,{preview:true}).illegal) phase.shift();
        if (phase[0]!==guard) {
            resolve(x, phase.length ? {phase} : {kind:'hold'});
            continue;
        }
        const twin = {...x, state:structuredClone(state), enc:structuredClone(enc), dice:new Dice(dice.seed,dice.n)};
        const control=resolve(twin,act.length ? {phase:act} : {kind:'hold'});
        const actual=resolve(x,{phase});
        const prevented=savedHp(actual,control);
        if (prevented>0) { saves++; saved+=prevented; }
    }
    const hero=enc.combatants.pc, enemy=enc.combatants[strike.target];
    const win=!hero.current.defeated && !hero.current.escaped && !enc.negotiatedEnd &&
        enemy.current.defeated && !enemy.current.surrendered && !enemy.current.escaped;
    const event=structuredClone(fightFeats(state,content,enc)[0].d);
    const progress=fightProgress(state,content,enc);
    const tested=!!enc.pp?.used[guard.skill] && skillFightQualifies(state,content,enc,guard.skill);
    const original=!!event.proofs.defense;
    const used=win && tested;
    const effect=used && saves>0;
    const extra=effect && !original;
    if (extra) event.proofs.defense={skill:content.skills.get(guard.skill).name, family:null};
    return {event,win,original,used,effect,extra,saved,turns,hp:hero.current.hp,helperHP:enc.combatants[helper].current.hp,
        sta:hero.fixed.max_sta-hero.current.sta,own:enc.career.personal.foe0||0,total:enc.career.damage.foe0||0,
        guardPP:progress.find(e=>e.d.skill===guard.skill)?.d.gained||0};
}

const results=[];
for (const [anchor,level] of [['boar',10],['goblin_shaman',10],['boar',6]]) {
    const state=fixture(anchor,level);
    let always;
    for (const policy of ['strike','guard','once','both','read']) {
        const sample=Array.from({length:seeds},(_,i)=>fight(state,i+1,policy));
        if (policy==='both') always=sample;
        if (policy==='read' && anchor==='boar' && level===10) {
            for (const [i,r] of sample.entries()) {
                for (const k of ['win','hp','helperHP','turns','saved','original','extra']) assert.equal(r[k],always[i][k]);
                assert.ok(r.sta<=always[i].sta);
            }
        }
        const total=k=>sample.reduce((n,x)=>n+Number(x[k]),0);
        const mean=k=>+(total(k)/seeds).toFixed(2);
        // Pairs of independent fixtures, not a campaign. The second source must be distinct.
        let unlocked=0;
        for (let i=0;i<seeds;i+=2) {
            const copy=structuredClone(state);
            for (const j of [i,i+1]) applyCareerEvent(copy,sample[j].event);
            const earned=classPaths(copy).find(p=>p.id==='defense').earned;
            assert.equal(earned,[i,i+1].every(j=>sample[j].original || sample[j].extra));
            unlocked+=Number(earned);
        }
        results.push({anchor,level,policy,seeds,wins:total('win'),original:total('original'),testedWins:total('used'),
            preventedWins:total('effect'),extra:total('extra'),unlockedPairs:unlocked,meanSaved:mean('saved'),
            meanHP:mean('hp'),meanHelperHP:mean('helperHP'),meanSTAspent:mean('sta'),meanTurns:mean('turns')});
        if (anchor==='boar' && level===10 && policy==='both') {
            const example=sample[3];
            assert.deepEqual([example.own,example.total,example.guardPP,example.original,example.saved],[96,201,15,false,19]);
        }
        if (level===6 || anchor==='goblin_shaman' || policy==='strike') assert.equal(total('extra'),0);
    }
}
console.log(JSON.stringify(results,null,2));
