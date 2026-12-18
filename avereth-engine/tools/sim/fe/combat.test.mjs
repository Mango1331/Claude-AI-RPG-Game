import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { spawn } from '../tactics/situation.mjs';
import { Dice } from '../../../src/rng.js';
import { itemAction, attackAction, characterCombatant, combatSlot, damagePreview, initEncounter, orderedPhase } from '../../../src/combat.js';
import { validateActionSelection } from '../../../src/action_input.js';
import { playerTurn } from '../../../src/engine.js';
import { applyEvent } from '../../../src/state.js';
import { rollCrit } from '../../../src/lab_combat.js';
import { turnPanel } from '../../../src/display.js';
import { recordLine } from '../../../src/context.js';
import { combatResult, battleScore } from '../../../src/ui/stage/combat-timeline.js';
import { mintGear, equipmentEvent } from '../../../src/gear.js';
import { gearOfferProfile, wornPiece } from '../../../src/v4/items.js';
import { foldChat, setRec } from '../../../src/host.js';
import { reconcileRevisions, previousRevision } from '../../../src/v4/revisions.js';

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

test('BAL-III-05: historical double crit peaks and bounded additive FE ambush', async () => {
    for (const [mult, product, additive] of [[2.25,3.375,2.75], [1.75,2.625,2.25]]) {
        const old = stack => rollCrit({chance:1, mult, productMult:1.5, ambush:{mode:'product_roll',stack}},new Dice(7,1));
        assert.equal(old('mult').mult,product);
        assert.equal(old('add').mult,additive);
    }
    const {ctx,state,c,id,attack} = await setup({cls:'warrior',seed:13});
    const skill = 'warrior.heavy_slash';
    const preview = damagePreview(ctx.enc,c,id,state,{opening:true}).find(a=>a.skill===skill);
    assert.equal(preview.exp,1 + 0.06 * (2.4 / 1.5 - 1));
    const s = attack(skill,{opening:true}).strikes[0];
    assert.equal(s.crit_roll,4);
    assert.equal(s.crit.kind,'ambush_double');
    assert.equal(s.crit.multiplier,2.4);
    const enemy = await setup({type:'elite'});
    const opening = attackAction(enemy.ctx,enemy.id,'pc',null,{opening:true}).strikes[0];
    assert.equal(opening.crit_roll,undefined);
    assert.equal(opening.crit.multiplier,1.5);
});

test('FE Twin Fang: a separate d100 per strike, stopping immediately on defeat', async () => {
    const skill='rogue.twin_fang', config = {fe:{arsenal:{}, combat:{}}, kit:[skill,'rogue.piercing_thrust']};
    const {ctx,state,c,id,dice,attack} = await setup(config);
    const preview = damagePreview(ctx.enc,c,id,state).find(a=>a.skill===skill);
    assert.equal(preview.strikes,2);
    assert.equal(preview.crit_chance,0.19); // 18 + 1 PER
    const n = dice.n;
    const r = attack(skill);
    assert.equal(dice.n,n+4);
    assert.deepEqual(r.strikes.map(s=>s.crit_roll),dice.log.slice(-4).filter(d=>d.kind==='d100').map(d=>d.value));
    const weak = await setup(config);
    weak.foe.current.hp = 1;
    const start = weak.dice.n;
    assert.equal(weak.attack(skill).strikes.length,1);
    assert.equal(weak.dice.n,start+2);
});

test('FE skill choices: short-range physical spell, closing strike with temporary magical defence', async () => {
    const fe = {arsenal:{},combat:{}};
    const mage = await setup({fe,cls:'mage',kit:['mage.thunderstone','mage.flame_lance']});
    mage.foe.fixed.mdef += 30;
    const stone = mage.attack('mage.thunderstone');
    assert.equal(stone.strikes[0].defense,mage.foe.fixed.def);
    assert.equal(stone.cost.resource,'mp');
    assert.equal(mage.attack('mage.flame_lance').strikes[0].defense,mage.foe.fixed.mdef);
    const fighter = await setup({fe,cls:'warrior',kit:['warrior.stormstep','warrior.guard'],anchor:'spirit'});
    fighter.attack('warrior.stormstep');
    fighter.attack('warrior.stormstep');
    const ward = fighter.pc.current.effects.filter(e=>e.kind==='temp_mdef');
    assert.equal(ward.length,1);
    assert.equal(ward[0].expires,'start_of_source_next_turn');
    const strike = attackAction(fighter.ctx,fighter.id,'pc').strikes[0];
    assert.equal(strike.defense, fighter.pc.fixed.mdef + ward[0].value);
});

test('FE gap is symmetric and capped. Only early elites and wounded bosses roll',async()=>{
    for (const [type,early,late] of [['normal',0,0],['elite',0.08,0],['boss',0,0.11]]) {
        const {ctx,id,foe,attack}=await setup({type,level:5});
        assert.equal(attack('rogue.basic_attack').strikes[0].level_gap_pct,-18);
        for (const [factor,chance] of [[1,early],[0.5,late]]) {
            foe.current.hp=Math.floor(foe.fixed.max_hp*factor);
            const s=attackAction(ctx,id,'pc').strikes[0];
            assert.equal(s.level_gap_pct,18);
            assert.equal(s.crit?.chance ?? s.crit_chance ?? 0,chance);
            assert.equal(!!s.crit_roll,!!chance);
        }
    }
    const peer=await setup({level:12});
    assert.equal(peer.attack('rogue.basic_attack').strikes[0].level_gap_pct,undefined);
});

test('FE passive effect boundary: barriers, overkill, surrendered targets, one refund per action', async () => {
    // Intentional combat snapshots for effect boundaries only, not a way of earning these effects.
    const addEffects = pc => pc.fixed.passive={combat:[{name:'Probe',effects:[
        {kind:'crit_pp',value:8},{kind:'siphon',value:10},{kind:'refund',value:6}]}]};
    for (const mode of ['barrier','surrender','kill']) {
        const {pc,foe,attack}=await setup({fe:{passives:{}},cls:'mage'});
        addEffects(pc);
        pc.current.hp-=20;
        foe.current.hp=10;
        if(mode==='barrier') foe.current.effects.push({kind:'barrier',hp:100});
        if(mode==='surrender') foe.current.surrendered=true;
        const r=attack('mage.flame_lance');
        assert.equal(r.strikes[0].crit?.chance ?? r.strikes[0].crit_chance,0.08);
        assert.equal(r.siphon ?? 0,mode==='kill'?1:0);
        assert.equal(pc.current.hp,pc.fixed.max_hp-20+(r.siphon??0));
        assert.equal(r.refund?.amount ?? 0,mode==='kill'?6:0);
        assert.equal(pc.current.mp,r.cost.after+(r.refund?.amount??0));
    }
    const group=await setup({fe:{passives:{}},cls:'warrior',kit:'aoe',count:3});
    addEffects(group.pc);
    group.pc.current.hp-=20;
    for(const f of Object.values(group.ctx.enc.combatants)) if(f.side==='hostile') f.current.hp=10;
    const r=group.attack('warrior.cleave');
    assert.equal(r.strikes.filter(s=>s.defeated).length,3);
    assert.equal(r.siphon,3);
    assert.equal(r.refund.amount,6);
    assert.equal(group.pc.current.sta,r.cost.after+6);
});

test('FE revision: editing the preceding message removes the booked attack and its draws. Restoration replays exactly',async()=>{
    const {state,c,id}=await setup();
    const text='Piercing thrust';
    const turn=playerTurn(state,c,text,{intent:{kind:'attack',skill:'rogue.piercing_thrust',target:id},c:true});
    const chat=[{mes:'A goblin'},{mes:text,is_user:true}];
    setRec(chat[1],{events:JSON.parse(JSON.stringify(turn.events))});
    const read=()=>{
        const f=foldChat(chat,chat.length,{state,index:0});
        assert.deepEqual(f.failures,[]);
        return f.state;
    };
    reconcileRevisions(chat);
    assert.ok(read().rng.n>state.rng.n);
    function edit(mes) {
        const rev=previousRevision(chat[0]);
        chat[0].mes=mes;
        reconcileRevisions(chat,0,rev);
    }
    edit('No goblin');
    assert.deepEqual(read().rng,state.rng);
    assert.equal(read().encounter,state.encounter);
    edit('A goblin');
    assert.deepEqual(read().rng,turn.state.rng);
    assert.equal(JSON.stringify(read().encounter),JSON.stringify(turn.state.encounter));
});

test('FE equipment: Quarry Bell on a maul enables a heavy strike, its effect applies only when worn',async()=>{
    const {ctx,state,c,id,attack}=await setup({cls:'warrior',seed:13,fe:{combat:{},economy:{market:true,maul:true}}});
    const skill='warrior.basic_attack';
    const preview=()=>damagePreview(ctx.enc,c,id,state).find(a=>a.skill===skill);
    assert.equal(preview().crit_chance,undefined);
    const plain=gearOfferProfile(c,{base:'maul',quality:'superior',rank:'F'});
    const profile=mintGear(c,state,plain,{kind:'stock',key:'probe',base:'maul',pattern:'fe_hammer'});
    assert.equal(profile.family,'heavy_melee');
    const equip=profile=>{
        const item=wornPiece(profile,{id:'example',name:'Maul'});
        applyEvent(state,equipmentEvent(state,c,'pc','weapon',item));
        ctx.enc.combatants.pc=characterCombatant(state,'pc',c,'pc');
    };
    equip(plain);
    assert.equal(preview().exp,1.04);
    equip(profile);
    assert.equal(preview().exp,1.048);
    const hit=attack(skill).strikes[0];
    assert.equal(hit.crit.multiplier,2.2);
    assert.ok(hit.crit.sources.includes('Quarry Bell'));
});

test('FE crit is visible in the attack options, turn, narration and stage, never labelled as an ambush',async()=>{
    const {state,c,id}=await setup({seed:15});
    const turn=playerTurn(state,c,'test',{intent:{kind:'attack',skill:'rogue.piercing_thrust',target:id},c:true});
    const attack=turn.outcome.records.find(r=>r.actor==='pc');
    assert.equal(attack.strikes[0].crit.kind,'regular');
    const before=JSON.stringify(turn);
    const panel=turnPanel(turn.state,c);
    assert.match(panel,/damage CRIT ×1\.55/);
    assert.match(panel,/Piercing Thrust .*16% crit ×1\.55/);
    assert.match(recordLine(turn.state,attack),/\(CRITICAL HIT\)/);
    const stage=combatResult({content:c,state:turn.state,revision:1,receipt:{before:state,events:turn.events}});
    const hit=stage.timeline.find(t=>t.kind==='hit' && t.actor==='pc');
    assert.equal(hit.critical,true);
    assert.match(hit.text,/Critical/);
    assert.doesNotMatch(hit.text,/Ambush/);
    assert.equal(hit.crit,undefined);
    assert.equal(hit.crit_roll,undefined);
    assert.equal(JSON.stringify(turn),before);
});

test('FE recovery appears once on the final strike, separate from the cost, as booked',async()=>{
    const skill='rogue.twin_fang', {state,c,id}=await setup({fe:{arsenal:{}, combat:{}},kit:[skill,'rogue.piercing_thrust']});
    const sheet=state.entities.pc.sheet;
    sheet.hp-=40;
    const def=(id,kind,value)=>({id,name:id,scope:'combat',effects:[{kind,value}]});
    sheet.passives={leech:def('leech','siphon',10),saver:def('saver','refund',4)};
    state.entities[id].profile.hp=26;
    state.entities[id].profile.max_hp=26;
    const turn=playerTurn(state,c,'test',{intent:{kind:'attack',skill,target:id},c:true});
    const r=turn.outcome.records.find(r=>r.actor==='pc');
    assert.equal(r.strikes.length,2);
    assert.equal(r.siphon,2);
    assert.equal(r.refund.amount,4);
    const stage=combatResult({content:c,state:turn.state,revision:1,receipt:{before:state,events:turn.events}});
    const beats=battleScore(stage).filter(b=>b.e.actor==='pc' && b.hits.length);
    assert.equal(beats.length,2);
    assert.equal(beats[0].e.cost.amount,r.cost.amount);
    assert.equal(beats[0].e.recovery,undefined);
    assert.equal(beats[1].e.cost,null);
    assert.deepEqual(beats[1].e.recovery,[r.siphon_change,r.refund]);
    assert.match(turnPanel(turn.state,c),/\+2 HP.*\+4 STA/);
});

test('Belt: a direct drink competes with a step just as in an ordered phase, also in preview', async()=>{
    const {ctx,state,c,pc}=await setup({fe:{belt:true}});
    const item={kind:'item',item:'obj.sim.hp.pc'};
    state.encounter=ctx.enc;
    Object.assign(state.encounter,{current:'pc',round:1,turn_index:state.encounter.order.indexOf('pc')});
    state.entities.pc.sheet.hp=pc.current.hp-=40;
    const before=structuredClone(ctx.enc);
    assert.ok(orderedPhase(ctx,[{kind:'move',dir:'away'},item],{preview:true}).illegal);
    for(const validateOnly of [true,false]){
        assert.ok(itemAction(ctx,'pc',{...item,move:'away'},{validateOnly}).illegal);
        assert.deepEqual(ctx.enc,before);
    }
    const result=playerTurn(state,c,'test',{intent:item,c:true});
    const drink=result.outcome.records.find(x=>x.actor==='pc' && x.kind==='item');
    assert.match(recordLine(state,drink),/secondary action/);
    assert.equal(result.state.objects[item.item].qty,1);
});
