// GD1, .326. Read only. Node host and mock messages from the existing chain harness.
import assert from 'node:assert/strict';
import {content as c, huntDone, registered, ACT, act, answer, all, whole, OBJECT, ANSWER, J, LINE, OFFER, newCampaign} from '../../../../tests/v4/chain_lib.js';
import {walk, say} from '../../../../tests/v4/patch8_lib.js';
import {applyEvent} from '../../../../src/state.js';
import {scaleCreature} from '../../../../src/npcgen.js';
import {lootEvents} from '../../../../src/v4/loot.js';
import {ankaufGold} from '../../../../src/v4/counter.js';
import {contractReward} from '../../../../src/v4/quests/core.js';
import {pauseSafety} from '../../../../src/v4/pulse.js';
import {gearOfferProfile, gearOfferName, itemProfile, priceOf, restoreText, wornPiece} from '../../../../src/v4/items.js';
import {mintGear} from '../../../../src/gear.js';
import {initEncounter, runCombat, terminal, combatSlot} from '../../../../src/combat.js';
import {setup, choose} from '../../../sim/combat.mjs';
import {Dice} from '../../../../src/rng.js';
import {ENGINE_VERSION} from '../../../../src/util.js';

const gear = (base,quality,rank='F') => gearOfferProfile(c,{base,quality,rank});
const quote = (level,block='DEFEAT',scope=.5,ring=1,qty=1) =>
    contractReward(c,{level,scope,parts:[{block,site:{ring},qty,
        ...(block==='BRING' && {animal:{anchor:'wolf'}}),
        ...(qty>1 && {pop:{group:[qty,qty],site:{ring}}})}]});

// W3. Compare the bare profile call (p08b) to the switch tested by v1_craft,
// then verify the actual flag via the whole chain. Mismatched product name is deliberate.
const profiles = ['fine wolf-fang dagger','masterwork boar-tusk spear','runed bone sword']
    .map(name => ({name, bare:itemProfile(c,{name}).atk, balanced:itemProfile(c,{name,balance:true}).atk}));
async function craft() {
    const {g} = await huntDone({board:null}); // default seed 7
    const mat = Object.values(g.state().objects).find(o => o.material);
    assert.equal(mat.qty,1);
    const name=profiles[0].name, attempts=[];
    for (const [qty,done] of [[2,false],[1,false],[1,true]]) {
        const text='I craft a '+name+' from '+qty+' '+mat.name;
        await act(g,text,ACT('craft',{quote:text,what:name,minutes:20,material:mat.id,qty}));
        const line = done ? J(ANSWER(1,{done,minutes:20}),OBJECT({name,holder:'pc',equipment:true}))
            : qty===2 ? undefined : ANSWER(1,{done,minutes:5});
        await answer(g,done ? 'Alaric finishes a '+name+' and puts it in his pack.' : 'He does not start.',line);
        whole(g,'craft and refold');
        const status=all(g,'cmd.resolved').at(-1).d.status;
        assert.equal(status,qty===2?'refused':'resolved');
        const consumed=all(g,'object.consumed').filter(e=>e.d.by==='craft' && e.d.id===mat.id).reduce((n,e)=>n+e.d.qty,0);
        const made=Object.values(g.state().objects).filter(o=>o.name===name && o.holder.entity==='pc');
        assert.equal(consumed, Number(done));
        assert.equal(made.length, Number(done));
        const p=made[0]?.profile;
        if (done) assert.equal(p.atk,gear('dagger','fine').atk);
        attempts.push({qty,done,status,consumed,made:made.length,atk:p?.atk,origin:p?.origin?.kind});
    }
    return {material:mat.name,profiles,attempts};
}

// W2 W4 W9. Synthetic post-kill states, real loot events and quotes, no assertion of spawn probability.
const {g,clerk} = await registered({board:null,seed:7});
const hall=g.state();
function drops(seq,count,level,anchor='wolf',species='wolf') {
    const s=structuredClone(hall);
    const enc={id:'enc.'+seq,combatants:{pc:{id:'pc',current:{hp:30}}}};
    for(let i=1;i<=count;i++) {
        const id='foe'+i;
        s.entities[id]={id,status:'dead',kind:'creature',species,anchor,profile:scaleCreature(c.anchors.get(anchor),level,'normal',c)};
        enc.combatants[id]={id,side:'hostile',current:{hp:0,defeated:true}};
    }
    for (const e of lootEvents(s,c,enc).events) applyEvent(s,e);
    assert.equal(lootEvents(s,c,enc).events.length,0);
    const drops=Object.values(s.objects).filter(o=>o.source?.how==='loot' && o.material);
    const amounts=drops.map(o=>ankaufGold(s,c,clerk,o.id,o.qty));
    assert(amounts.every(Number.isSafeInteger));
    return {gold:amounts.reduce((a,b)=>a+b,0),qty:Object.fromEntries(drops.map(o=>[o.material,o.qty]))};
}
const packs=Array.from({length:64},(_,i)=>drops(i+1,4,9).gold);
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
const venomByKind = ['beetle','venomous spider','harmless spider'].map(species=>({
    species,venom:Array.from({length:64},(_,i)=>drops(i+1,1,6,'arthropod',species).qty.venom||0).reduce((a,b)=>a+b,0)
}));
const loot={packContract:quote(9,'DEFEAT',.5,1,4),min:Math.min(...packs),max:Math.max(...packs),mean:mean(packs),packs,venomByKind};

// W4 W5 W8 W10 W11. Vary scope and ring, holding other factors constant.
const rows=[12,14,15,29,30,45,104].map(level=>{
    const rank=c.rules.ranks.bands.find(b=>b.min<=level && b.max>=level).rank;
    const profile=gear('sword','exceptional',rank);
    const minted=mintGear(c,hall,profile,{kind:'find',key:'probe',label:'Probe'});
    const potion=itemProfile(c,{name:'Healing Potion',rank});
    const dose=max_hp=>restoreText({encounter:{combatants:{pc:{fixed:{max_hp}}}}},c,potion);
    return {level,rank,hunt:[0,.5,1].map(x=>quote(level,'DEFEAT',x).pay_gold),
        captureRing1_4:[1,4].map(r=>quote(level,'BRING',.7,r)),clear:quote(level,'CLEAR'),
        wolfSaleMean:mean(Array.from({length:64},(_,i)=>drops(i+1,1,level).gold)),
        attack:profile.atk,price:priceOf(c,profile),effects:minted.effects?.length||0,heal:[dose(100),dose(500)]};
});
const premiums = ['F','E'].map(rank=>{
    const p=gear('dagger','superior',rank);
    const quoteFx=id=>priceOf(c,{...p,effects:[c.equipment.definitions.get(id)]});
    return {rank,base:priceOf(c,p),conditional:quoteFx('ambush_v1'),always:quoteFx('breath_v1'),workshop:quoteFx('fe_needle')};
});
const supplies = c.gear.item_effects.effects.map(({name})=>{
    const p=itemProfile(c,{name});
    return {name,kind:p.kind,guide:p.value_gold,price:priceOf(c,p)};
});

// W7. Adapts the product fixture handel_stufe1.test.js to two ranks. This is a new
// story offer. It does not reprice a standing workshop quote.
async function haggle(rank) {
    const g=await newCampaign(null,7);
    const name='fine '+rank+'-Rank dagger';
    const line=gold=>LINE(name,gold,name+', '+gold+' gold',1,{equipment:true,base:'dagger',quality:'fine'});
    await walk(g,'loc.alderwatch',{text:'*I walk to the smithy*',
        at:{new:{name:"Brann's Forge",kind:'site',parent:'loc.alderwatch'}},
        deltas:[{seq:1,type:'person.new',ref:'smith',name:'Brann',role:'blacksmith',desc:['blacksmith'],
            present:true,relevant:true,threat:false,at:null,band:'SHORT'},
            {seq:2,type:'offer',seller:'smith',lines:[line(15)]}],
        prose:'Brann lays a dagger on the anvil. "'+name+', 15 gold."' });
    const read=()=>{
        const s=g.state();
        const open=Object.values(s.offers).filter(o=>o.status==='open' && !o.bid)
            .flatMap(o=>o.lines.filter(l=>l.what===name).map(l=>({seller:o.seller,offer:o.id,id:l.id,price:l.price_gold})));
        assert.equal(open.length,1);
        assert.deepEqual(s.last.rejected.map(r=>r.rule),rank==='F'?['price_told']:[]);
        return open[0];
    };
    const before=read();
    await say(g,'Ten gold?');
    await answer(g,'Brann shrugs. "'+name+', 10 gold, for you."',OFFER(before.seller,[line(10)]));
    const after=read();
    const text='I buy the '+name+'.';
    await say(g,text,{type:'offer.accept',offer:after.offer,lines:[after.id],qty:null,quote:text});
    whole(g,'counteroffer and refold');
    const spent=g.start-g.state().entities.pc.sheet.gold;
    const items=Object.values(g.state().objects).filter(o=>o.name===name && o.holder.entity==='pc');
    assert.equal(items.length,Number(rank==='E'));
    assert.equal(spent,rank==='E'?10:0);
    return {name,before:before.price,after:after.price,spent,attack:items[0]?.profile.atk};
}

// W6 W12. Short, controlled paired sensitivity check using the p03/p04 character and tactic.
// New decisions only after initiative. Legality probes receive no combat RNG. Fail closed on any invalid end.
function fight(seed,foe,quality,drink,stats) {
    const pc={class:'warrior',skills:['warrior.quick_slash','warrior.cleave'],level:8,stats};
    const ctx=setup(c,{id:'probe',pc,opponent:foe,band:'SHORT'},seed);
    const s=ctx.state, sh=s.entities.pc.sheet;
    const weapon=gear('sword',quality);
    sh.equipment.weapon=wornPiece(weapon,{id:'probe_weapon',name:gearOfferName(weapon)});
    const profile=itemProfile(c,{name:'Healing Potion'});
    if (drink) s.objects['obj.pot']={id:'obj.pot',name:'Healing Potion',kind:'item',stack:true,qty:1,
        holder:{entity:'pc'},use:'consumable',profile,marks:[],for_quests:[]};
    // Rebuild using the equipped sheet. All opponents are SHORT, aware and hostile.
    const hostiles=Object.keys(ctx.enc.combatants).filter(id=>id!=='pc');
    ctx.dice=new Dice(seed);
    ctx.enc=initEncounter(s,c,ctx.dice,{actor:'pc',target:hostiles[0],engage:true},
        hostiles.map(id=>({id,side:'hostile'})),'probe',{c:true});
    ctx.enc.trigger_done=true;
    let r=runCombat(ctx,null),steps=0,used=0;
    while(!terminal(ctx.enc)) {
        assert.equal(r.stopped,'pc_turn');
        assert(++steps<=60,'nonterminal cap');
        const me=ctx.enc.combatants.pc;
        const action=choose({...ctx,dice:new Dice(17)},'skill');
        const pot=s.objects['obj.pot'];
        const dose={kind:'item',item:'obj.pot'};
        const take = pot?.qty>0 && action.kind==='attack' && me.current.band==='ENGAGED' && me.current.hp<=.4*me.fixed.max_hp;
        if (take) assert.equal(combatSlot(dose,c,s),'minor');
        r=runCombat(ctx,take?{phase:[dose,{...action,move:undefined}]}:action);
        assert(!r.illegal && !r.records.some(rec=>rec.illegal));
        const spent=r.records.filter(x=>x.kind==='item'&&x.actor==='pc').length;
        assert.equal(spent,Number(!!take));
        if(spent) {pot.qty-=spent;used+=spent;}
    }
    const last=ctx.enc.combatants.pc.current;
    const victory=hostiles.every(id=>ctx.enc.combatants[id].current.hp===0) && last.hp>0 && !last.escaped;
    assert(victory || (last.defeated && last.hp===0));
    return {victory,round:ctx.enc.round,hp:last.hp,used};
}
const sensitivity=[];
for(const [build,stats] of [['favored',undefined],['str3vit1',{STR:3,VIT:1}]]) {
    for(const foe of [{anchor:'wolf',level:8,count:3},{anchor:'boar',type:'elite',level:9},{anchor:'boar',type:'elite',level:10}]) {
        const variants=foe.level===10?[['common',false],['common',true]]:[['common',false],['fine',false],['superior',false]];
        const first=foe.level===10?5000:1000;
        for(const [quality,potion] of variants) {
            const result=Array.from({length:50},(_,i)=>fight(first+i,foe,quality,potion,stats));
            const total=key=>result.reduce((a,r)=>a+Number(r[key]),0);
            sensitivity.push({build,foe,quality,potion,first,n:result.length,wins:total('victory'),rounds:total('round')/result.length,
                hp:total('hp')/result.length,drunk:total('used'),outcomes:result.map(r=>r.victory?'W':'L').join('')});
        }
    }
}
console.log(JSON.stringify({version:ENGINE_VERSION,craft:await craft(),haggle:[await haggle('F'),await haggle('E')],hallSafety:pauseSafety(hall,c),loot,rows,premiums,supplies,sensitivity},null,2));
