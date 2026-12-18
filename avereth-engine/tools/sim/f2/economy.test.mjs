import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { placeAt } from '../travel/journey.mjs';
import { characterCombatant, skillAction } from '../../../src/combat.js';
import { awardXp } from '../../../src/progression.js';
import { coinMove } from '../../../src/v4/cash.js';
import { itemProfile, restoreEffect } from '../../../src/v4/items.js';
import { STRATEGIES } from '../econ/sim/strategies.mjs';
import { econModel } from '../econ/model.mjs';
import { town } from '../econ/career.mjs';
import { enterMarket, gearOnOffer, offersOf, shelfPrice, buyRestore, hudTrade } from '../econ/shop.mjs';

const load = async (id,economy) => (await loadEngine({id,patches:[{target:'rules.json:fe',set:{combat:{},economy}}]})).c;
const previous={market:true,maul:true,masterpiece:true,tuition:true,potion:2};
const frontier=await load('old-economy',previous);
const f2=await load('new-economy',{...previous,keepE:true,lessons:true,potion:1.5,healPct:0.2,
    gearPrices:{F:0.9,E:1.15,exceptional:1.1,effect:0.75}});
const model=await econModel();

function player(content,level,cls='mage') {
    const a=createAdventurer(content,{cls,level:Math.min(level,29)},{seed:387,profile:'natürlich'});
    placeAt(a,'loc.glassmere');
    if (level===30) promote(a);
    a.journal.book([coinMove(a.s,{id:'pc',delta:2000,why:'fixture',base:a.pc.gold})],{module:'test',cause:'fixture'});
    return a;
}
function promote(a) {
    const xp=a.pc.level*a.c.rules.progression.xp_to_next_per_level-a.pc.xp;
    a.journal.book(awardXp(a.pc,xp,a.c,'boundary'),{module:'test',cause:'fixture'});
}
function market(a,master=false) {
    const {merchants:m}=enterMarket(a,{master});
    const equipment=gearOnOffer(a,[m.smith,m.armor,m.arcane]);
    const books=offersOf(a,m.arcane).filter(o=>!o.bid).flatMap(o=>o.lines.filter(l=>l.profile?.kind==='skill_source'));
    return {equipment,books,m};
}
const run=()=>({purchases:[],sales:[],worn_later:[],targets:[],refused:[],unmet:{},assumptions:new Set()});
const study=(a,r,lesson,investment='study')=>town(a,model,{...STRATEGIES.beobachtet,comfort:0,sell:0,investment,lesson},r);

test('GPT-FE-06: city access at F/E/D, pre-existing Frontier stays unchanged, sold E stock stays sold',()=>{
    const stock=(c,lvl)=>market(player(c,lvl)).equipment.filter(o=>o.profile.rank==='E');
    assert.equal(stock(frontier,14).length,0);
    assert(stock(frontier,15).length>0);
    assert.equal(stock(frontier,30).length,0);
    assert.equal(stock(f2,14).length,0);
    const a=player(f2,30);
    assert.equal(a.rank,'D');
    const {equipment,books}=market(a);
    assert.deepEqual(equipment.filter(o=>o.profile.rank==='E'),stock(f2,15));
    assert.deepEqual(books,market(player(f2,15)).books);
    assert(!equipment.some(o=>o.profile.rank==='D'));
    const o=equipment.find(x=>x.profile.rank==='E');
    const money=a.pc.gold;
    const take=()=>hudTrade(a,o.party,o.offer,[{id:o.line,units:1}],'gear');
    assert(take().ok);
    assert(!take().ok);
    assert.equal(a.pc.gold,money-o.price);
    assert(!market(a).equipment.some(x=>x.offer===o.offer));

    // The rank transition on the same ledger preserves the stock keys and all old transactions.
    const b=player(f2,29);
    const sale=market(b).equipment.find(x=>x.profile.rank==='E');
    assert(hudTrade(b,sale.party,sale.offer,[{id:sale.line,units:1}],'gear').ok);
    const remaining=market(b), after=b.pc.gold;
    promote(b);
    assert.equal(b.rank,'D');
    assert.deepEqual(market(b),remaining);
    assert.equal(b.pc.gold,after);
});

test('F2 tuition: separate paid roles at both ranks, one actual technique chosen, no second purchase',()=>{
    assert.deepEqual(market(player(frontier,15)).books.map(l=>l.profile.fn),Array(4).fill('bolt'));
    for (const level of [4,17]) for (const [lesson,kind] of [['ward','barrier'],['mend','heal'],['strike','ATK'],['bolt','MATK']]) {
        const a=player(f2,level), r=run(), money=a.pc.gold;
        study(a,r,lesson);
        assert.equal(r.purchases.length,1);
        const id=r.purchases[0].learned, skill=a.s.skill_defs[id];
        assert.equal(skill.rank,a.rank);
        assert.equal(skill.effects[0]?.kind || skill.attack?.uses,kind);
        const actor=characterCombatant(a.s,'pc',a.c,'ally');
        assert(actor.fixed.actions[id]);
        if (lesson==='ward' || lesson==='mend') {
            const ctx={content:a.c,state:a.s,enc:{combatants:{pc:actor},round:1}};
            const initial=actor.current.mp;
            if (lesson==='mend') {
                assert(skillAction(ctx,'pc',id).illegal);
                assert.equal(initial,actor.current.mp);
                actor.current.hp-=20;
            }
            const result=skillAction(ctx,'pc',id);
            assert(!result.illegal,result.illegal);
            assert.equal(initial-actor.current.mp,result.cost.amount);
            if (lesson==='ward') assert(actor.current.effects.some(e=>e.kind==='barrier'&&e.hp>0));
            else assert(actor.current.hp>actor.fixed.max_hp-20);
        }
        assert.equal(money-a.pc.gold,level===4?400:800);
        study(a,r,lesson);
        assert.equal(r.purchases.length,1);
    }
});

test('F2 tuition: Mage studies an actual Ward manual over several days and keeps the rank',()=>{
    const a=player(f2,17), r=run(), money=a.pc.gold;
    study(a,r,'adaptive','manual');
    assert.equal(r.purchases.length,1);
    assert.equal(money-a.pc.gold,240);
    const skills=Object.keys(a.pc.skills);
    for(let i=0;i<12 && Object.keys(a.pc.skills).length===skills.length;i++) {
        a.journal.book([{t:'time.advanced',d:{minutes:1440,why:'fixture'}}],{module:'test',cause:'fixture'});
        const before=a.minute;
        study(a,r,'adaptive','manual');
        assert(a.minute-before>=120);
    }
    const learned=Object.keys(a.pc.skills).find(id=>!skills.includes(id));
    assert.deepEqual(r.refused,[]);
    assert(learned);
    assert.equal(a.s.skill_defs[learned].effects[0]?.kind,'barrier');
    assert.equal(a.s.skill_defs[learned].rank,'E');
    assert.equal(money-a.pc.gold,240);
});

test('F2 prices: rank and quality scale goods separately from effect premiums, actual purchase and HP cap',()=>{
    const a=player(f2,17), normal=market(player(frontier,17),true), next=market(a,true);
    const hammerPrices=x=>x.equipment.filter(o=>o.profile.effects?.some(e=>e.id==='fe_hammer')).map(x=>x.price);
    assert.deepEqual(hammerPrices(normal),[400,930,1480]);
    assert.deepEqual(hammerPrices(next),[339,958,1728]);
    const money=a.pc.gold;
    assert.equal(shelfPrice(a,next.m.herbs,'hp'),36);
    assert(buyRestore(a,next.m.herbs,'hp',1).ok);
    assert.equal(money-a.pc.gold,36);
    const hp=itemProfile(f2,{name:'Healing Potion'});
    const amount=(c,h)=>restoreEffect(c,hp,{level:17,current:{hp:h},max:{hp:300}}).amount;
    assert.equal(amount(frontier,10),30);
    assert.equal(amount(f2,10),60);
    assert.equal(amount(f2,280),20);
});
