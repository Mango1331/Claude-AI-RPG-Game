// Experiment C on .326. The caller explicitly chooses the commission and later
// confirms payment on pickup. Each command returns an event batch, never mutates s.
// No new reducer, catalogue, pricing engine, skill tree, NPC purse or UI.
import {applyEvent} from '../../../../src/state.js';
import {mintGear} from '../../../../src/gear.js';
import {gearOfferProfile, gearOfferName, priceOf, wareKey} from '../../../../src/v4/items.js';
import {marketOf} from '../../../../src/v4/counter.js';
import {bookPurchase, offerLocationWhy, pricePositions} from '../../../../src/v4/trade.js';
import {lootStackOf} from '../../../../src/v4/loot.js';
import {rewardTier} from '../../../../src/v4/special_rewards.js';
import {adminBlocked, nativeAction} from '../../../../src/v4/native_actions.js';
import {ammoName, ammoProfile, quiverName, quiverProfile} from '../../../../src/v4/ammo.js';

const refuse = why => ({refuse:why,events:[]});
const soft = new Set(['pelt','skin','tail','hide','gel','feather','dust','essence']);
const patterns = {
    // Cutting or rigid part, then soft part. A genuine special trophy offers both.
    martial_weapon:[['rampart_v1','ambush_v1'],['breath_v1','balance_v1']],
    arcane_focus:[['ember_v1','scholar_v1'],['deepglass_v1','last_light_v1']],
    protection:[['bridge_v1','breach_v1'],['ferryman_v1','stillwater_v1']],
    quiver:[['quiver_keen','quiver_frostbound'],['quiver_thrift','quiver_deep']],
    arrow:[['piercing','barbed'],['frost','barbed']]
};
function workshop(s,c,maker,at,trade) {
    const seller=s.entities[maker];
    if(s.mode!=='story' || s.encounter || s.pending_combat?.length || adminBlocked(s) || s.entities.pc.status==='dead')
        return 'unsafe';
    if(seller?.kind!=='npc'|| seller.status!=='alive' || seller.at!==at || s.party?.members?.[maker] ||
        ['unaware','suspicious'].includes(s.scene.awareness[maker])) return 'maker unavailable';
    const market=marketOf(s,c,maker);
    if(!['town','city'].includes(market.region) || market.trade!==trade ||
        !['shop','store','market','workshop','site','interior','stall'].includes(s.places[at]?.kind))
        return 'workshop required';
    return offerLocationWhy(s,{seller:maker,at,stock:'counter'},c);
}

// A quote has no side effects. Calling it with an effect from .effects returns
// that variant's exact terms. No caller-supplied profile, amount or rank is trusted.
export function quoteCommission(s,c,{maker,material,base,variant='choice',effect}) {
    const m=s.objects[material];
    if(!['choice','bulk'].includes(variant)) return refuse('variant');
    if(!m || m.id!==material || !m.source?.encounter || m.holder?.entity!=='pc' || m.kind!=='resource' || m.owner || m.source?.proceeds || m.source?.paid_each!=null ||
        m.delivery_origin || m.for_quests?.length || m.marks?.length || m.effect || !Number.isSafeInteger(m.value_gold) ||
        m.value_gold<1 || !Number.isSafeInteger(m.qty) || Object.values(s.offers).some(o=>o.status==='open' &&
            o.lines.some(l=>l.object===material)) || s.decisions.some(d=>d.kind==='sale'&&d.object===material))
        return refuse('unavailable material');
    const foe=s.entities[m.source?.foe];
    const trophy=m.source?.how==='special_reward' && m.id.startsWith('obj.reward.') && !!rewardTier(foe||{}) &&
        foe.status==='dead' && foe.looted && m.rank===foe.profile.rank;
    const body=c.monsters.loot.anchors[m.anchor], parts=body?.materials||body;
    if(!trophy && (!lootStackOf(m) || !m.material || !Array.isArray(parts) ||
        !parts.some(a=>a.key===m.material))) return refuse('unknown origin');
    const rank=m.rank, quality='superior', qty=variant==='bulk'?3:1;
    if(!['F','E'].includes(rank)) return refuse('outside F/E');
    if(m.qty<qty) return refuse('quantity');
    const gear=gearOfferProfile(c,{base,quality,rank});
    const group=['arrow','quiver'].includes(base)?base:gear?.slot==='weapon'?gear.base:'protection';
    if(!gear && !['arrow','quiver'].includes(base)) return refuse('unsupported article');
    const trade=group==='arcane_focus'?'arcane':group==='protection'?'armor':'smith';
    const at=s.scene.at;
    const why=workshop(s,c,maker,at,trade);
    if(why) return refuse(why);
    const pool=patterns[group];
    if(!pool) return refuse('unsupported family');
    const available=trophy?[...new Set(pool.flat())]:pool[Number(soft.has(m.material))];
    const compatible=available.filter(id=>!gear || c.equipment.pools.get(gear.base)?.includes(id));
    const effects=variant==='bulk'?compatible.slice(0,1):compatible;
    const chosen=effect??effects[0];
    if(!chosen || !effects.includes(chosen)) return refuse('unsupported effect');
    const id='offer.gd_c.'+s.turn+'.'+Object.keys(s.offers).length;
    const source={maker,material,qty,rank,variant,base,part:m.material||'trophy',encounter:m.source.encounter};
    // Keep mintGear's immutable identity. Replace its random common-pool pick only
    // at birth and only with a validated, family-compatible catalogue effect.
    let profile, what;
    if(base==='quiver') {
        profile=quiverProfile(c,{quality,rank,effect:chosen});
        if(profile.effects[0]?.id!==chosen) return refuse('quiver effect');
        what=quiverName(c,profile);
    } else if(base==='arrow') {
        profile=ammoProfile(c,{quality,rank,effect:chosen});
        if(!profile) return refuse('arrow effect');
        what=ammoName(c,profile);
    } else {
        const minted=mintGear(c,s,gear,{kind:'order',key:id,base,label:m.name+' · '+s.entities[maker].name});
        if(!minted.gear_version) return refuse('no catalogue');
        profile={...minted,effects:[structuredClone(c.equipment.definitions.get(chosen))]};
        what=profile.effects[0].name+' · '+gearOfferName(profile);
    }
    const units=base==='arrow'?10:1;
    const gross=priceOf(c,profile,marketOf(s,c,maker))*units;
    if(!Number.isSafeInteger(gross) || gross<=0) return refuse('price');
    // Keep paid_each exact even when ten arrows enter a stack.
    const credit=Math.floor(Math.min(.30*gross,qty*m.value_gold)/units)*units;
    const price=gross-credit;
    return {id,source,at,trade,profile,what,units,qty,price,credit,gross,minutes:1440,effects,events:[]};
}

export function placeOrder(s,c,request,preview=null) {
    const q=quoteCommission(s,c,request);
    if(q.refuse) return q;
    if(preview && JSON.stringify(preview)!==JSON.stringify(q)) return refuse('changed quote');
    if(s.entities.pc.sheet.gold<q.price) return refuse('insufficient gold');
    const line={id:'piece',what:q.what,profile:q.profile,kind:'goods',qty:q.units,price_gold:q.price,
        equipment:q.profile.kind==='gear',key:wareKey(c,q.profile),src:'engine',terms:'conditional',condition:'pending collection'};
    if(Object.values(s.offers).some(o=>o.seller===q.source.maker && o.status==='open' && !o.bid &&
        o.lines.some(l=>l.key===line.key))) return refuse('existing line');
    const offer={id:q.id,seller:q.source.maker,at:q.at,status:'open',lines:[line],
        work:{...q.source,trade:q.trade,due:s.clock.minute+q.minutes}};
    return {...q,events:[
        {t:'object.consumed',d:{id:q.source.material,qty:q.qty,by:'craft'}},
        {t:'offer.created',d:{offer}}
    ]};
}

export function collectOrder(s,c,id) {
    const order=s.offers[id], work=order?.work;
    if(!work || order.status!=='open' || order.lines[0]?.terms!=='conditional' || s.offers[id+'.ready'])
        return refuse('no pending order');
    if(s.clock.minute<work.due) return refuse('not ready');
    const why=workshop(s,c,order.seller,order.at,work.trade);
    if(why) return refuse(why);
    const line={...order.lines[0],terms:'firm',condition:null};
    const offer={id:id+'.ready',seller:order.seller,at:order.at,status:'open',lines:[line]};
    // Commit neither a half-priced stale bargain nor a premature pickup. A failed
    // purchase discards the shadow transaction, preserving the original claim.
    const copy=structuredClone(s), events=[];
    const emit=e=>{applyEvent(copy,e);events.push(e);};
    emit({t:'offer.closed',d:{id,status:'accepted'}});
    emit({t:'offer.created',d:{offer}});
    const selection=pricePositions(offer,[{id:line.id,units:line.qty}]);
    if(selection.error) return refuse(selection.error);
    const bought=bookPurchase(copy,emit,{offer,...selection,objectId:()=>id.replace('offer.','obj.'),content:c});
    if(bought.error) return refuse(bought.error);
    const piece=events.find(e=>e.t==='object.created')?.d.object.id || events.find(e=>e.t==='object.added')?.d.id;
    if(!piece || copy.objects[piece].holder.entity!=='pc') return refuse('ambiguous delivery');
    return {events,piece,price:bought.gold,profile:line.profile};
}

// For a paired lab path where the player explicitly orders, rests here and
// collects. For intervening adventures use placeOrder and collectOrder individually.
export function commission(s,c,request) {
    const q=placeOrder(s,c,request);
    if(q.refuse) return q;
    const copy=structuredClone(s);
    for(const e of q.events) applyEvent(copy,e);
    const rest=nativeAction(copy,c,'#rest 24h',copy.turn+1);
    if(!rest.state) return refuse('rest unavailable');
    const delivery=collectOrder(rest.state,c,q.id);
    if(delivery.refuse) return delivery;
    return {...q,...delivery,events:[...q.events,...rest.events,...delivery.events],inputs:3};
}
