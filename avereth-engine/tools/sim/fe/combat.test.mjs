import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { spawn } from '../tactics/situation.mjs';
import { Dice } from '../../../src/rng.js';
import { attackAction, combatSlot, damagePreview, initEncounter, orderedPhase } from '../../../src/combat.js';
import { validateActionSelection } from '../../../src/action_input.js';
import { playerTurn } from '../../../src/engine.js';
import { applyEvent } from '../../../src/state.js';

async function setup({ fe = { combat:{} }, cls = 'rogue', kit = 'single', type = 'normal', count = 1, seed = 7, level = 6, anchor = 'goblin' } = {}) {
    const { c } = await loadEngine(fe ? { id:'fe-tests', patches:[{ target:'rules.json:fe', set:fe }] } : null);
    const adv = createAdventurer(c, { cls, level, kit, potions:{hp:2} }, { seed });
    const { ids } = spawn(adv,{tag:'trial', band:'ENGAGED', foes:[{anchor,level:12,type,count}]});
    const state = adv.s, dice = Dice.from(state), id = ids[0];
    const enc = initEncounter(state,c,dice,{ actor:'pc',target:id,engage:true },ids.map(id=>({id})),'trial',{c:true});
    const ctx = { enc,state,dice,content:c,c:true };
    return { ctx, state, c, id, pc:enc.combatants.pc, foe:enc.combatants[id], dice,
        attack:(skill,extra) => attackAction(ctx,'pc',id,skill,extra) };
}

test('FE crit costs a logged d100 after variance, never on a preview, invalid choice or area attack', async () => {
    const {ctx,state,c,id,dice,attack} = await setup();
    const n = dice.n;
    const skill = 'rogue.piercing_thrust';
    const preview = damagePreview(ctx.enc,c,id,state).find(a=>a.skill===skill);
    assert.ok(preview.crit_chance>0);
    assert.ok(attack('rogue.razor_cut').illegal);
    assert.equal(dice.n,n);
    const hit = attack(skill).strikes[0];
    assert.equal(dice.n,n+2);
    assert.equal(dice.log.at(-1).value,hit.crit_roll);
    assert.equal(dice.log.at(-1).kind,'d100');
    assert.equal(!!hit.crit,hit.crit_roll<=Math.round(preview.crit_chance*100));
    const area = await setup({cls:'warrior',kit:'aoe',count:2});
    const start = area.dice.n;
    const r = area.attack('warrior.cleave');
    assert.equal(r.strikes.length,2);
    assert.equal(area.dice.n,start+2);
    const original = await setup({fe:null});
    const a = original.dice.n;
    assert.equal(original.attack(skill).strikes[0].crit_roll,undefined);
    assert.equal(original.dice.n,a+1);
});

test('FE belt is restricted to restorative objects, can combine via HUD and books a single charge', async () => {
    const { ctx,state,c,id,pc } = await setup({fe:{belt:true}});
    const key = 'obj.sim.hp.pc';
    const item = {kind:'item',item:key};
    assert.equal(combatSlot(item,c,state),'minor');
    assert.equal(combatSlot({kind:'use',object:key},c,state),'minor');
    assert.equal(combatSlot({kind:'attack',item:key},c,state),'major');
    assert.equal(combatSlot({kind:'item',item:'obj.not_a_potion'},c,state),'major');
    const skill = 'rogue.basic_attack';
    assert.ok(orderedPhase(ctx,[item,{kind:'attack',item:key,skill,target:id}]).illegal);
    state.encounter = ctx.enc;
    state.encounter.current = 'pc';
    state.encounter.round = 1;
    state.encounter.turn_index = state.encounter.order.indexOf('pc');
    state.entities.pc.sheet.hp = pc.current.hp -= 40;
    const selection = {id:'phase',kind:'phase',steps:[{id:'p',kind:'use',object:key},{id:'a',kind:'attack',skill,target:id}]};
    const check = validateActionSelection(selection,state,c);
    assert.ok(check.ok,check.reason);
    const result = playerTurn(state,c,'test',{intent:check.mapped.intent,c:true});
    assert.equal(result.state.objects[key].qty,1);
    assert.equal(result.events.filter(e=>e.t==='object.consumed').length,1);
    assert.deepEqual(result.outcome.records.filter(r=>r.actor==='pc').map(r=>r.kind),['item','attack']);
});

test('FE: fold the events over the pre-turn save and replay the action from a JSON snapshot',async()=>{
    const { state,c,id } = await setup();
    const input = {intent:{kind:'attack',skill:'rogue.piercing_thrust',target:id},c:true};
    const snapshot = JSON.stringify(state);
    const turn = playerTurn(state,c,'test',input);
    assert.ok(turn.outcome.records.some(r=>r.strikes?.some(s=>s.crit_roll)));
    const copy = JSON.parse(snapshot);
    const replay = playerTurn(copy,c,'test',input);
    assert.deepEqual(replay.outcome.records,turn.outcome.records);
    for(const ev of JSON.parse(JSON.stringify(turn.events))) applyEvent(copy,ev);
    assert.deepEqual(copy.rng,turn.state.rng);
    assert.deepEqual(copy.entities.pc.sheet,turn.state.entities.pc.sheet);
    assert.equal(JSON.stringify(copy.encounter),JSON.stringify(turn.state.encounter));
});
