// Test scene fixtures as in tests/v4/u38_chains.test.js. All player actions use
// product handlers. Explicit fixture events set the stage, purse and training range.
import assert from 'node:assert/strict';
import {loadProductContent,cumulativeXp} from '../../../../tests/helpers.js';
import {startCampaign,playerTurn} from '../../../../src/engine.js';
import {applyEvent,fold} from '../../../../src/state.js';
import {validateState} from '../../../../src/validate.js';
import {scaleCreature} from '../../../../src/npcgen.js';
import {selectClass,selectSkills} from '../../../../src/creation.js';
import {assignStat,awardXp} from '../../../../src/progression.js';
import {deriveCharacter} from '../../../../src/derived.js';
import {counterOffers,tradeDraft} from '../../../../src/trade_input.js';
import {validateActionSelection} from '../../../../src/action_input.js';
import {playerTurnV4} from '../../../../src/v4/turn.js';
import {nativeAction} from '../../../../src/v4/native_actions.js';
import {coinChainErrors,coinMove} from '../../../../src/v4/cash.js';
import {acceptClass,classDrafts,offerClass} from '../../../../src/v4/class_growth.js';
import {quiverOf} from '../../../../src/v4/ammo.js';

export const c=await loadProductContent();
const town='loc.alderwatch';
export const maker='npc.craft', buyer='npc.parts';
export const styles={
    sword:['warrior',['warrior.quick_slash','warrior.cleave'],{STR:2,AGI:1,VIT:2},'offense','smith','blacksmith'],
    dagger:['rogue',['rogue.piercing_thrust','rogue.long_lunge'],{AGI:2,PER:1,VIT:2},'precision','smith','smith'],
    shortbow:['rogue',['rogue.reedline_shot','ranger.power_shot'],{PER:2,AGI:1,VIT:2},'precision','smith','master fletcher'],
    staff:['mage',['mage.flame_lance','mage.focused_ward'],{INT:2,WIL:1,VIT:2},'arcane','arcane','staffmaker']
};
export const sheet=w=>w.s.entities.pc.sheet;
export function put(w,...events) {
    for(const e of events) { applyEvent(w.s,e);w.log.push(e); }
}
export function take(w,result) {
    assert(result?.events?.length,JSON.stringify([result?.refuse,result?.command,result?.outcome?.illegal]));
    w.inputs++;
    put(w,...result.events);
    return result;
}
const json=x=>JSON.parse(JSON.stringify(x));
export function reload(w) {
    const saved=json(w.log), s=fold(saved);
    assert.deepEqual(validateState(s,c),[]);
    assert.deepEqual(coinChainErrors(saved,{pc:c.start.pc.gold}),[]);
    assert.deepEqual(json(w.s),json(s));
    w.s=s;
}
export function start(seed,level,style,funds=level<15?445:985) {
    const [cls,skills,stats,direction]=styles[style];
    const log=startCampaign(c,{seed,firstMessage:'Location: outside Alderwatch, Valedorn Crown'});
    const w={log,s:fold(log),style,seed,inputs:0};
    put(w,...selectClass(w.s,c,cls).events);
    put(w,...selectSkills(w.s,c,skills).events);
    assert.equal(w.s.mode,'story');
    put(w,...awardXp(sheet(w),level*(level-1)/2*c.rules.progression.xp_to_next_per_level,c,'lab start'));
    assert.equal(sheet(w).level,level);
    for(const [stat,weight] of Object.entries(stats)) put(w,...assignStat(sheet(w),stat,weight*(level-1),c).events);
    assert.equal(sheet(w).free_points,0);
    if(level>=15) {
        put(w,...offerClass(w.s,c,classDrafts(w.s,c)).events);
        const choice=w.s.decisions.find(d=>d.kind==='class').options.find(o=>o.direction===direction);
        put(w,...acceptClass(w.s,c,choice.id).events);
        assert(w.log.some(e=>e.t==='class.evolved' && e.d.profile.direction===direction));
    }
    const dv=deriveCharacter(sheet(w),c);
    put(w,coinMove(w.s,{id:'pc',delta:funds-sheet(w).gold,why:'lab budget'}));
    for(const [resource,value] of [['hp',dv.maxHp],['mp',dv.maxMp],['sta',dv.maxSta]])
        put(w,{t:'resource.changed',d:{id:'pc',resource,value,why:'lab start'}});
    w.field=w.s.scene.at;
    return w;
}

export function shop(w) {
    const at=town+'.workshop', [, , , ,trade,role]=styles[w.style];
    put(w,{t:'place.created',d:{place:{id:at,name:'Market workshop',location:town,kind:'shop',parent:town}}},
        {t:'scene.moved',d:{at,location:town,place:'Market workshop',reset_present:true}});
    for(const [id,name,craft,occupation] of [[maker,'Beren',trade,role],[buyer,'Lark','loot','trophy buyer']]) {
        put(w,{t:'entity.created',d:{entity:{id,name,kind:'npc',trade:craft,status:'alive',
                descriptors:[occupation],location:town,at,template:'commoner'}}},
            {t:'scene.entered',d:{id,band:'SHORT'}},
            {t:'fact.asserted',d:{fact:{id:'f.'+id,s:id,p:'occupation',o:occupation,visibility:'public',
                since:{turn:w.s.turn,minute:w.s.clock.minute}}}});
    }
}
export const field=w=>put(w,{t:'scene.moved',d:{at:w.field,location:town,reset_present:true}});
export const native=(w,text)=>take(w,nativeAction(w.s,c,text,w.log.length));
export const shelf=(w,npc=maker)=>counterOffers(w.s,c,npc).flatMap(o=>o.lines.map(l=>({...l,offer:o.id})));
export function trade(w,npc,lines) {
    const offer=lines[0].offer;
    assert(lines.every(l=>l.offer===offer));
    const draft=tradeDraft(w.s,c,{kind:'trade.accept',party:npc,offer,rows:lines.map(({id,qty})=>({id,units:qty}))});
    assert(draft.ok,draft.reason);
    const v=validateActionSelection({id:'counter',...draft.selection},w.s,c);
    assert(v.ok,v.reason);
    const r=take(w,playerTurnV4(w.s,c,draft.label,{c:true,commands:v.mapped.commands}));
    assert(r.events.some(e=>e.t==='transaction.completed' && e.d.offer===offer));
    return r.events.find(e=>e.t==='object.created')?.d.object.id;
}
export const sell=w=>{
    const lots=shelf(w,buyer).filter(l=>w.s.objects[l.object]?.source?.how==='loot');
    const before=sheet(w).gold;
    if(lots.length) trade(w,buyer,lots);
    assert.equal(sheet(w).gold-before,lots.reduce((a,l)=>a+l.price_gold,0));
    return sheet(w).gold-before;
};

// Fixed policy: declare one legal attack at known range, then select only at
// live PC turns. No step, no lookahead, no simulated upcoming opponent damage.
export function fight(w,anchor,level,type='normal',band='ENGAGED',opening=false,shots=null) {
    const target='mon.'+anchor+'_'+w.seed;
    const profile=scaleCreature(c.anchors.get(anchor),level,type,c);
    put(w,{t:'entity.created',d:{entity:{id:target,kind:'creature',name:null,descriptors:[anchor],anchor,species:anchor,
            status:'alive',location:w.s.scene.location,profile}}},
        {t:'scene.entered',d:{id:target,band,cover:'none'}},{t:'scene.awareness',d:{id:target,level:opening?'unaware':'aware'}});
    const before=w.log.length, prior=cumulativeXp(sheet(w),c);
    const costs=[],strikes=[];
    let i=0,fired=0;
    do {
        assert(++i<30,'combat cap');
        if(w.s.encounter) assert.equal(w.s.encounter.current,'pc');
        const choices=[styles[w.style][1][0],...Object.keys(sheet(w).skills).filter(k=>c.skills.get(k)?.basic)];
        const a=choices.map(skill=>validateActionSelection({id:'strike',kind:'attack',target,skill},w.s,c)).find(v=>v.ok);
        assert(a,'no legal action '+JSON.stringify([w.style,level,w.s.encounter?.round]));
        const r=take(w,playerTurn(w.s,c,'Strike',{intent:a.mapped.intent,c:true}));
        if(i===1) assert.equal(r.outcome.started.ambush,opening);
        assert(!r.outcome.illegal && !r.outcome.records.some(x=>x.illegal));
        for(const row of r.outcome.records.filter(x=>x.actor==='pc')) {
            fired+=row.ammo?.used||0;
            if(shots && row.ammo?.used) shots.push(row.ammo.item);
            if(row.cost) costs.push(row.cost.amount);
            strikes.push(...(row.strikes||[]).map(x=>x.hp_before-x.hp_after));
        }
    } while(w.s.encounter);
    const events=w.log.slice(before);
    const won=w.s.entities[target].status==='dead';
    assert((won && sheet(w).hp>0) || (!won && sheet(w).hp===0),'unclassified terminal');
    const lying=w.s.arrows_lying;
    if(won && fired) assert.equal(events.find(e=>e.t==='ammo.recoverable')?.d.fired,fired);
    const returned=won && lying?.arrows?.reduce((n,a)=>n+a.qty,0) || 0;
    if(returned) {
        const amount=quiverOf(w.s,c).total;
        native(w,'#quiver recover');
        assert.equal(quiverOf(w.s,c).total-amount,returned);
    }
    return {won,actions:i,hp:sheet(w).hp,mp:sheet(w).mp,sta:sheet(w).sta,
        xp:cumulativeXp(sheet(w),c)-prior,pp:events.filter(e=>e.t==='skill.progress').reduce((n,e)=>n+e.d.gained,0),
        fired,returned,cost:costs.reduce((x,y)=>x+y,0),strikes};
}
