import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProductContent, scriptedDice} from '../helpers.js';
import {shopChat,party,expectedCounterPrices} from './counter_fixture.js';
import {foldChat} from '../../src/host.js';
import {applyEvent,fold} from '../../src/state.js';
import {gearRoll, floorKey, mintGear, indexGear} from '../../src/gear.js';
import {deriveCharacter} from '../../src/derived.js';
import {attackAction,characterCombatant,damagePreview} from '../../src/combat.js';
import {passiveSnapshot,combatPassive,passiveTotals,skillCostAmount} from '../../src/passives.js';
import {gearOfferProfile,wareKey,priceOf,wornPiece,openEquipmentStock} from '../../src/v4/items.js';
import {previewOutfit} from '../../src/v4/native_actions.js';
import {fitting} from '../../src/ui/stage/counter-fit.js';
import {blockOf} from '../../src/v4/quests/blocks.js';
import {bookPurchase,bookSale} from '../../src/v4/trade.js';
import {establishEvents,slotEntityEvents} from '../../src/v4/living.js';
import {lootEvents} from '../../src/v4/loot.js';
import {specialReward} from '../../src/v4/special_rewards.js';

const c=await loadProductContent(), root='loc.mossback_warrens';
const fresh=()=>foldChat(shopChat(c,'weaponsmith',5000)).state;
const sheet=s=>s.entities.pc.sheet;
const basic=(base='sword',quality='exceptional',rank='F')=>gearOfferProfile(c,{base,quality,rank});
const profile=(base,id,key=id)=>mintGear(c,{},basic(base),{kind:'fixture',key,base,unique:{id:key,origin:'Fixture',effect:id+'_v1'}});
const store=(s,p,id='obj.gear')=>{
    applyEvent(s,{t:'object.created',d:{object:{id,profile:p,name:p.title,kind:'item',use:'equipment',qty:1,holder:{entity:'pc'},source:{how:'loot'}}}});
    return id;
};
const wear=(s,p)=>{sheet(s).equipment[p.slot]=wornPiece(p,{id:p.piece_id,name:p.title});};

test('Gear · quality boundaries, stable profiles, active prices, invalid content and closed higher ranks',()=>{
    const s=fresh();
    const quotes=expectedCounterPrices(c);
    const patterns=c.rules.fe?.economy?.market && c.rules.fe?.combat ? ['fe_echo','fe_hammer','fe_needle','fe_thorn'] : [];
    assert.deepEqual([...c.equipment.patterns.keys()].sort(),patterns);
    assert.equal(c.equipment.definitions.size,14+patterns.length);
    for(const rank of ['F','E']) for(const [i,quality] of ['crude','common','fine','superior','exceptional'].entries()) {
        const p=basic('sword',quality,rank),ctx={kind:'test',key:quality,label:'Market'};
        const x=mintGear(c,s,p,ctx);
        assert.equal(x.effects.length,Number(quality==='exceptional'||quality==='superior'&&gearRoll(s.rng?.seed,'test',quality,'gear.presence.v1')<.25));
        assert.deepEqual(mintGear(c,s,p,ctx),x);
        assert.equal(mintGear(c,s,x,{...ctx,key:'another'}),x);
        assert.equal(priceOf(c,p),quotes[rank][i]);
        assert.deepEqual(x.effects.map(e=>e.id),quality==='exceptional'?['ambush_v1']:[]);
        assert.equal(priceOf(c,x),quality==='exceptional'?quotes.ambush[rank==='F'?0:1]:quotes[rank][i]);
    }
    const p=basic('sword','exceptional','D');
    assert.equal(mintGear(c,s,p,{}),p);
    const bad=structuredClone(c.gear);
    bad.equipment_effects.pool[0].definition.effects[0].value=3;
    assert.throws(()=>indexGear({...c,gear:bad}),/Invalid equipment/);
});

function encounter(s,floor,location=root) {
    const run=s.dungeons[location].run.floors[floor];
    const slot=run.slots.find(g=>g.role==='minion');
    assert.ok(slot);
    const id='foe.'+floor+'.'+run.cycle;
    s.entities[id]={id,kind:'creature',name:'Scout',species:'goblin',status:'dead',profile:{rank:floor===1?'F':'E',anchor:slot.anchor}};
    for(const e of slotEntityEvents(s,c,{root:location,floor,slot},[id],location))applyEvent(s,e);
    return {id:'enc.'+id,combatants:{pc:{id:'pc',current:{hp:30}},[id]:{id,side:'hostile',current:{defeated:true}}}};
}
const dungeon=(s,id=root)=>{
    if(id!==root)s.places[id]={...s.places[root],id};
    for(const e of establishEvents(s,c,id)) applyEvent(s,e);
};
test('Gear · both authored Mossback anchors use real slots, survive reset and cannot be farmed',()=>{
    let s=fresh();
    dungeon(s);
    for(const [floor,name,effect] of [[1,'Floodwatch','bridge_v1'],[2,'Night’s Due','last_light_v1']]){
        const enc=encounter(s,floor);
        const {events}=lootEvents(s,c,enc);
        const obj=events.find(e=>e.d.object?.profile?.origin?.unique_id)?.d.object;
        assert.equal(obj?.name,name);
        assert.equal(obj.profile.effects[0].id,effect);
        assert.equal(obj.profile.quality,'fine');
        s=fold(JSON.parse(JSON.stringify(events)),s);
        assert.equal(s.dungeons[root].gear_checks[floor].piece,obj.profile.piece_id);
        assert.equal(lootEvents(s,c,enc).events.length,0);
    }
    const old=s.dungeons[root].run.floors;
    applyEvent(s,{t:'dungeon.reset',d:{id:root,cycle:2,minute:5000,floors:old}});
    for(const floor of [1,2]) assert.ok(!lootEvents(s,c,encounter(s,floor)).events.some(e=>e.t==='dungeon.gear_checked'));
});

test('Gear · the regular floor books one 20% draw even on a miss, boss table untouched',()=>{
    const id='loc.test_mine', key=floorKey(id,1);
    for(const success of [true,false]){
        let s=fresh(),seed=0;
        while((gearRoll(seed,key,'floor.v1')<.2)!==success)seed++;
        s.rng.seed=seed;
        dungeon(s,id);
        const enc=encounter(s,1,id);
        const {events}=lootEvents(s,c,enc);
        const check=events.find(e=>e.t==='dungeon.gear_checked');
        assert.equal(!!check.d.piece,success);
        assert.equal(events.filter(e=>e.d.object?.profile?.origin?.kind==='dungeon').length,Number(success));
        s=fold(events,s);
        const x=s.dungeons[id];
        applyEvent(s,{t:'dungeon.reset',d:{id,cycle:2,minute:5000,floors:x.run.floors}});
        assert.ok(!lootEvents(s,c,encounter(s,1,id)).events.some(e=>e.t==='dungeon.gear_checked'));
    }
    const s=fresh();
    const boss={id:'boss',kind:'creature',name:'Warden',profile:{rank:'F',anchor:'goblin'},slot:{dungeon:root,floor:2,role:'boss',cycle:1,id:'boss'}};
    assert.equal(c.monsters.loot.special.tiers.boss.first.stone,.06);
    const reward=specialReward(s,c,{id:'boss',combatants:{}},boss,new Set());
    assert.ok(reward.objects.some(o=>o.name.includes('Trophy')));
    assert.ok(reward.objects.find(o=>o.profile?.kind==='gear')?.profile.piece_id);
});

test('Gear · one physical piece from the counter to combat, transfer, resale and revision',()=>{
    const s=fresh(), base=structuredClone(s), log=[];
    const emit=e=>{log.push(e);applyEvent(s,e);};
    const offer=Object.values(s.offers).find(o=>o.id.endsWith('exceptional')),line=offer.lines[0],gold=line.price_gold;
    const id='obj.purchase', p=line.profile;
    const buy=l=>bookPurchase(s,emit,{offer,picks:[{line:l,units:1,gold}],gold,content:c,objectId:()=>id});
    const alternative = profile('sword',p.effects[0].id==='balance_v1'?'ambush':'balance');
    assert.ok(buy({...line,profile:alternative}).error);
    assert.equal(log.length,0);
    buy(line);
    assert.deepEqual(s.objects[id].profile,p);
    assert.equal(sheet(s).gold,5000-gold);
    assert.ok(buy(line).error);
    assert.equal(blockOf('SUPPLY').evaluate(s,c,{}, {what:line.what,qty:1}).met,false);
    const fit=fitting(s,c,line), plan=previewOutfit(s,c,[['weapon',id]]);
    assert.ok(plan.ok,plan.reason);
    plan.events.forEach(emit);
    assert.deepEqual(sheet(s).equipment.weapon.profile,p);
    const actor=characterCombatant(s,'pc',c,'pc');
    assert.equal(actor.fixed.matk,deriveCharacter(sheet(fit.preview),c).matk);
    const target=structuredClone(actor);
    Object.assign(target,{id:'foe',side:'hostile'});
    Object.assign(target.current,{band:'SHORT',hp:500});
    const hit=attackAction({state:s,content:c,dice:scriptedDice({variance:[1]}),enc:{round:1,combatants:{pc:actor,foe:target}}},'pc','foe','mage.flame_lance');
    assert.ok(hit.strikes[0].hp_after<500);
    assert.deepEqual(sheet(s).equipment.weapon.profile,p);
    assert.deepEqual(deriveCharacter(sheet(s),c),deriveCharacter(sheet(plan.state),c));
    previewOutfit(s,c,[['weapon',null]]).events.forEach(emit);
    for (const owner of [party,'pc']) {
        emit({t:'object.moved',d:{id,to:{entity:owner}}});
        assert.deepEqual(s.objects[id].profile,p);
    }
    const prefix=log.length;
    bookSale(s,emit,{ref:id,units:1,buyer:party,gold:25,what:line.what});
    assert.equal(s.objects[id].holder.entity,party);
    assert.deepEqual(fold(JSON.parse(JSON.stringify(log)),base).objects[id].profile,p);
    const revised=fold(log.slice(0,prefix),base);
    assert.equal(revised.objects[id].holder.entity,'pc');
    assert.equal(sheet(revised).gold,5000-gold);
    assert.deepEqual(revised.objects[id].profile,p);
    openEquipmentStock(revised,c,e=>assert.fail(e.t));
    assert.notEqual(wareKey(c,p),wareKey(c,alternative));
});

test('Gear · class and learned passives share the last DEF point with Floodwatch',()=>{
    const s=fresh(), sh=sheet(s), shield=profile('shield','bridge');
    const always=value=>({scope:'always',effects:[{kind:'stat_bonus',stat:'DEF',value}]});
    sh.passives={one:always(4),two:always(3)};
    sh.evolution={trait:always(2)};
    const fit=fitting(s,c,{profile:shield,what:'Floodwatch'});
    assert.match(fit.notes.join(' '),/When active \+1.*9 → 10.*capped/);
    wear(s,shield);
    const pc=characterCombatant(s,'pc',c,'pc');
    assert.equal(combatPassive(c,pc,()=>true).stat.DEF,1);
    assert.equal(combatPassive(c,pc,()=>false).stat.DEF,0);
    sh.passives.one=always(5);
    assert.equal(combatPassive(c,characterCombatant(s,'pc',c,'pc'),()=>true).stat.DEF,0);
});

test('Gear · no refill, no intermediate HP clamp, no healed wound and no stale outfit',()=>{
    const s=fresh(), sh=sheet(s), max=deriveCharacter(sh,c).maxHp;
    sh.hp=max-5;
    const id=store(s,profile('shield','ferryman')), other=store(s,profile('leathers','ferryman','replacement'),'obj.armor');
    const update=changes=>{
        const plan=previewOutfit(s,c,changes);
        assert.ok(plan.ok,plan.reason);
        assert.deepEqual(fold(plan.events,s),plan.state);
        plan.events.forEach(e=>applyEvent(s,e));
    };
    update([['offhand',id]]);
    assert.equal(sh.hp,max-5);
    assert.equal(deriveCharacter(sh,c).maxHp,max+10);
    const plan=[['offhand',null],['armor',other]];
    const guard=JSON.parse(decodeURIComponent(previewOutfit(s,c,plan).command.split(' ')[1]))[0];
    sh.hp=max+10;
    assert.equal(previewOutfit(s,c,plan,guard).ok,false);
    update(plan);
    assert.equal(sh.hp,max+10);
    s.facts.wound={scope:{hurt:max}};
    update([['armor',null]]);
    assert.equal(sh.hp,max);
    assert.equal(s.facts.wound.until,undefined);
    update([['offhand',id]]);
    assert.equal(sh.hp,max);
});

function strike(p,skill,opening=false) {
    const s=fresh();
    wear(s,p);
    sheet(s).skills[skill]={prof:1,pp:0};
    const pc=characterCombatant(s,'pc',c,'pc');
    const foe=structuredClone(pc);
    foe.id='foe';foe.side='hostile';foe.current.band='ENGAGED';foe.current.hp=500;
    delete foe.fixed.passive;
    const enc={id:'enc.gear',round:1,combatants:{pc,foe}};
    const preview=damagePreview(enc,c,foe.id,s,{opening}).find(x=>x.skill===skill);
    const result=attackAction({state:s,content:c,enc,dice:scriptedDice({variance:[1]})},'pc',foe.id,skill,{opening});
    assert.ok(!result.illegal,result.illegal);
    const hit=result.strikes[0];
    assert.ok(preview.min<=hit.final && hit.final<=preview.max);
    return result;
}
test('Gear · only the matching real strike gains raw power and only the opening crits',()=>{
    for (const [base,id,skill,opening,expected] of [
        ['staff','ember','mage.flame_lance',false,2],['staff','ember','mage.basic_attack',false,0],
        ['sword','ambush','warrior.basic_attack',false,0],['sword','ambush','warrior.basic_attack',true,2],
        ['sword','ambush','mage.flame_lance',true,0]]) {
        const p=profile(base,id), actual=strike(p,skill,opening),plain=strike({...p,effects:[]},skill,opening);
        assert.equal(actual.raw-plain.raw,expected);
        assert.equal(!!actual.strikes[0].crit,opening);
    }
});
test('Gear · P1 Arcane discounts, contact, resistance and thresholds use the shared snapshot',()=>{
    const s=fresh(),sh=sheet(s),p=profile('staff','scholar');
    const notes=fitting(s,c,{profile:p,what:'Tideglass'}).notes.join(' ');
    assert.match(notes,/16 → 15 MP/);
    wear(s,p);
    const mp=id=>skillCostAmount(c,c.skills.get('mage.'+id),1,passiveTotals(sh,c).cost,true);
    assert.equal(mp('flame_lance'),15);
    assert.equal(mp('arcane_bolt'),10);
    wear(s,profile('leathers','last_light'));
    wear(s,profile('shield','anchor'));
    const actor={fixed:{passive:passiveSnapshot(sh,c),max_hp:100},current:{hp:40}};
    assert.equal(combatPassive(c,actor,()=>true).stat.MATK,2);
    actor.current.hp++;
    assert.equal(combatPassive(c,actor,()=>true).stat.MATK,0);
    assert.equal(combatPassive(c,actor,()=>true).resist.magical,4);
});

test('Gear · equipment-only maxima, contact and physical resistance remain separate',()=>{
    const s=fresh(),sh=sheet(s), initial=deriveCharacter(sh,c);
    wear(s,profile('staff','deepglass'));
    wear(s,profile('leathers','breath'));
    let d=deriveCharacter(sh,c);
    assert.equal(d.maxMp,initial.maxMp+10);
    assert.equal(d.maxSta,initial.maxSta+8);
    sh.mp=d.maxMp; sh.sta=d.maxSta;
    const plan=previewOutfit(s,c,[['weapon',null],['armor',null]]);
    assert.ok(plan.ok,plan.reason);
    assert.equal(sheet(plan.state).mp,initial.maxMp);
    assert.equal(sheet(plan.state).sta,initial.maxSta);
    const shield=profile('shield','stillwater');
    wear(s,{...shield,effects:[]});
    const without=deriveCharacter(sh,c).mdef;
    wear(s,shield);
    assert.equal(deriveCharacter(sh,c).mdef,without+2);
    wear(s,profile('shield','backlight'));
    wear(s,profile('leathers','breach'));
    wear(s,profile('sword','rampart'));
    const actor={fixed:{passive:passiveSnapshot(sh,c),max_hp:100},current:{hp:36}};
    assert.equal(combatPassive(c,actor,()=>true).stat.ATK,2);
    assert.equal(combatPassive(c,actor,()=>false).stat.ATK,0);
    assert.deepEqual(combatPassive(c,actor,()=>true).resist,{physical:0,magical:5});
    actor.current.hp=35;
    assert.deepEqual(combatPassive(c,actor,()=>false).resist,{physical:5,magical:0});
    wear(s,profile('sword','balance'));
    assert.equal(passiveTotals(sh,c).stat.MATK,2);
});

import {sprintAction} from '../../src/combat.js';
import {armorLine} from '../../src/derived.js';
test('U37 · a Rogue can trade magic defense and sprint cost for protection. Strength helps, preview spends nothing',()=>{
    const s=fresh(),sh=sheet(s);
    sh.class='rogue';
    sh.stats.AGI=25;
    const init=deriveCharacter(sh,c).init;
    for(const [base,category,str,cost] of [['gambeson','Light',5,0],['lamellar','Medium',5,2],['plate_armor','Heavy',5,5],['plate_armor','Heavy',15,3]]){
        sh.stats.STR=str;
        const p=basic(base,'superior');
        const fit=fitting(s,c,{profile:p,what:base});
        assert.ok(fit.notes.some(n=>n.includes(category+' armor') && n.includes(cost+' STA')));
        wear(s,p);
        const actor=characterCombatant(s,'pc',c,'pc');
        assert.equal(actor.fixed.armor_class,category);
        assert.equal(actor.fixed.init,init);
        assert.match(armorLine(sh.equipment.armor,sh,c),new RegExp(category+' armor'));
        const foe={id:'foe',side:'hostile',current:{band:'LONG',hp:50}};
        const ctx={state:s,content:c,enc:{round:1,combatants:{pc:actor,foe}}};
        const before=actor.current.sta;
        assert.ok(sprintAction(ctx,'pc','closer','foe',{validateOnly:true}).legal);
        assert.equal(actor.current.sta,before);
        assert.equal(sprintAction(ctx,'pc','closer','foe').kind,'sprint');
        assert.equal(actor.current.sta,before-cost);
        if(cost){
            foe.current.band='LONG';actor.current.sta=cost-1;
            assert.match(sprintAction(ctx,'pc','closer','foe').illegal,/STA/);
            assert.equal(foe.current.band,'LONG');
        }
    }
    const a=['gambeson','lamellar','plate_armor'].map(base=>basic(base,'superior'));
    assert.ok(a[0].def < a[1].def && a[1].def < a[2].def);
    assert.ok(a[0].mdef > a[1].mdef && a[1].mdef > a[2].mdef);
});
