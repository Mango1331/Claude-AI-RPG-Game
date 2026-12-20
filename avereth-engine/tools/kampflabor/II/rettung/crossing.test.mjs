import test from 'node:test';
import assert from 'node:assert/strict';
import {load} from '../../../sim/combat.mjs';
import {applyEvent} from '../../../../src/state.js';
import {helperStandsDown,joinHelper} from '../../../../src/combat.js';
import {assisting,checkFlight,prepare,resolve,runner,screen,settle} from './crossing.mjs';
const content = await load();
const start = (scene,seed=72100) => prepare(content,'mage',scene)(seed);
function play(scene,policy,seed) {
    const ctx = start(scene,seed);
    const before = structuredClone(ctx.state);
    const result = resolve(ctx,policy);
    const events = settle(ctx,result);
    for(const ev of JSON.parse(JSON.stringify(events))) applyEvent(before,ev);
    assert.deepEqual(before,ctx.state);
    assert.throws(()=>settle(ctx,result));
    return {...result,ctx};
}

test('Ise accepted independently. Other people do not automatically join or share a screen.', () => {
    const ctx = start('stones');
    assert.ok(assisting(ctx));
    assert.equal(ctx.enc.participation[runner],undefined);
    assert.equal(ctx.enc.combatants['npc.onlooker'],undefined);
    const b = 'npc.second';
    ctx.state.entities[b] = {...structuredClone(ctx.state.entities[runner]),id:b,name:'Sera'};
    applyEvent(ctx.state,{t:'scene.entered',d:{id:b,band:'ENGAGED'}});
    applyEvent(ctx.state,{t:'helper.agreement',d:{who:b,phase:'accepted',via:'agreement',at:ctx.state.scene.at,turn:0}});
    joinHelper(ctx.enc,ctx.state,content,{id:b,via:'agreement'},{c:true});
    const held = [ctx.enc.combatants.foe0,ctx.enc.combatants.foe1];
    ctx.screened=0;
    const r = {actor:'pc',kind:'attack',strikes:[{target:'foe1',hp_before:5,hp_after:4}]};
    screen(ctx,[{...r,after_move:{to:-1}}]);
    assert.equal(ctx.enc.screen,undefined);
    screen(ctx,[r]);
    assert.equal(checkFlight(ctx,b,held),held);
    assert.deepEqual(checkFlight(ctx,runner,held),[held[0]]);
    assert.equal(checkFlight(ctx,runner,held),held);
    assert.equal(ctx.screened,1);
    ctx.state.scene.concealed.push(runner);
    assert.equal(assisting(ctx),false);
    ctx.state.scene.concealed=[];
    helperStandsDown(ctx.enc,runner);
    assert.equal(assisting(ctx),false);
});

test('All barrier hits retain attribution. A weak first attacker cannot hide a qualified second hit.', () => {
    const {ctx,out,ward} = play('shadow','wardExit');
    assert.deepEqual(ward.map(h=>[h.hpSaved,h.qualified]),[[18,false],[32,true]]);
    assert.deepEqual([out.wards,out.mp,out.absorbed,out.evidence],[1,10,50,1]);
    assert.deepEqual([out.fled,out.cleared,out.together,out.minutes],[1,0,1,5]);
    assert.equal(ctx.state.entities[runner].at,'loc.glassmere.guild_hall');
    assert.equal(ctx.state.entities[runner].sheet.hp,73);
    assert.equal(ctx.state.career.stats.foes_defeated,0);
    assert.ok(!ctx.state.party?.members?.[runner]);
});

test('A withdrawal without the helper can still award shared-fight XP, but no personal kill.', () => {
    const {ctx,out} = play('shadow','leave');
    assert.deepEqual([out.fled,out.abandoned,out.delivered,out.xp],[1,1,0,480]);
    assert.equal(ctx.state.career.stats.foes_defeated,0);
    assert.equal(ctx.state.entities[runner].at,'loc.glassmere.verge');
    assert.equal(ctx.state.scene.at,'loc.glassmere.guild_hall');
});

test('Hero defeat, late arrival and cleared enemies are distinct from a timely joint arrival', () => {
    const {ctx,out} = play('shadow','clear');
    assert.deepEqual([out.delivered,out.solo,out.fallen,out.together],[1,1,1,0]);
    assert.notEqual(ctx.state.scene.at,ctx.state.entities[runner].at);
    const late = play('hunt','ward');
    assert.deepEqual([late.free,late.out.cleared,late.out.late,late.out.delivered,late.out.evidence],[4,1,1,0,0]);
});

test('Identical starts and a screen can yield both exclusive outcomes', () => {
    for(const [seed,withScreen] of [[72106,1],[72112,0]]) {
        const a = play('gate','coverExit',seed);
        const b = play('gate','standExit',seed);
        assert.deepEqual([a.out.together,b.out.together],[withScreen,1-withScreen]);
        assert.equal(a.out.screened,1);
        assert.equal(a.ctx.enc.log.find(r=>r.actor===runner && r.kind==='flee').escape,undefined);
        assert.ok(b.ctx.enc.log.find(r=>r.actor===runner && r.kind==='flee').escape);
    }
});
