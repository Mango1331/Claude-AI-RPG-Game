import {clone,hash32} from '../util.js';
import {rankOf} from '../derived.js';
import {gearFeature,mintGear} from '../gear.js';
import {tradePartners,saleStock} from '../trade_input.js';
import {marketOf,lineLocked} from './counter.js';
import {coinMove} from './cash.js';
import {fixedAddress} from './geography.js';
import {shopJobs,tradeOpenNow} from './settlement.js';
import {staffedDesk} from './shop_staff.js';
import {hallOfSettlement,settlementOf} from './domain.js';
import {lootStackOf} from './loot.js';
import {adminBlocked} from './scene_handles.js';
import {gearOfferProfile,gearOfferName,priceOf,itemTraits} from './items.js';
import {ammoName,ammoProfile,quiverProfile,quiverName} from './ammo.js';

// Recipes choose only an existing catalogue effect. No roll at collection.
const patterns = {
    smith:[['sword','dagger','bow'],['rampart_v1','breath_v1']],
    armor:[['chainmail','shield'],['bridge_v1','breach_v1']],
    arcane:[['staff'],['ember_v1','scholar_v1']],
};
function supply(s,o) {
    if (!['F','E'].includes(o.rank) || o.owner && o.owner!=='pc' || o.source?.proceeds || o.kind!=='resource' ||
        !Number.isSafeInteger(o.qty) || o.qty<1 || !Number.isSafeInteger(o.value_gold) || o.value_gold<=0 ||
        lineLocked(s,{bid:true},{object:o.id}) || Object.values(s.offers || {}).some(x=>x.status==='open' && x.bid && x.lines.some(l=>l.object===o.id))) return null;
    const foe=s.entities[o.source?.foe];
    if (o.source?.how==='special_reward' && foe?.looted===o.source.encounter && o.id.startsWith('obj.reward.') && o.qty===1)
        return 'trophy';
    if (!lootStackOf(o)) return null;
    if (['tusk','tooth','fang','claw','horn','bone','scale','shell','stinger'].includes(o.material)) return 'hard';
    if (['hide','fur','pelt','silk','feather','wing','venom','essence','core'].includes(o.material)) return 'soft';
    return null;
}
function counter(s,c,party) {
    if (!tradeOpenNow(s) || !tradePartners(s).includes(party) || s.entities[party]?.away ||
        s.entities[party]?.status!=='alive' || s.entities[party]?.at!==s.scene.at) return null;
    const market=marketOf(s,c,party);
    const jobs=shopJobs(fixedAddress(s,s.scene.at)?.role);
    return patterns[market.trade] && jobs?.some(([key])=>key===market.trade) ? market : null;
}
const calm=s=>s.mode==='story' && !s.encounter && !s.pending_combat?.length && !s.scene.passage && !adminBlocked(s) && s.entities.pc.status!=='dead';
const dueText=m=>'Day '+(Math.floor(m/1440)+1)+' '+[Math.floor(m%1440/60),m%60].map(x=>String(x).padStart(2,'0')).join(':');
export function commissions(s,c,party) {
    if (!calm(s)) return [];
    const at=s.scene.at, market=counter(s,c,party);
    const hall=hallOfSettlement(s,settlementOf(s,at));
    if (!market || !hall) return [];
    const number=Object.keys(s.orders || {}).length+1;
    const id='order.'+number;
    const [bases,effects]=patterns[market.trade], quotes=[];
    const sh=s.entities.pc.sheet;
    for(const o of saleStock(s,c)) {
        const part=supply(s,o),rank=o.rank,quality='fine';
        if (!part || (rank==='E' && (rankOf(sh.level,c)==='F' || market.region!=='city'))) continue;
        const add=(profile,name,qty=1)=>{
            if (!profile) return;
            const face=priceOf(c,profile,market)*qty;
            if(!Number.isSafeInteger(face) || face<1) return;
            const credit=Math.min(o.value_gold,Math.floor(face*0.3)),gold=face-credit;
            const ready=s.clock.minute+1440;
            const order={id,party,at,hall,ready,profile,name,qty,face,credit,gold,material:o.id,part,version:1};
            const token=hash32(JSON.stringify([order,s.turn,s.clock.minute,sh.gold,o.qty,o.source]));
            quotes.push({order,token,command:'order '+token+' '+gold,canPay:sh.gold>=gold,
                text:qty+' × '+name+' · '+(gearFeature(profile) || profile.rank)+' · '+face+' G less '+credit+' G for 1 × '+o.name+
                    ' · pay '+gold+' G now · ready '+dueText(ready)+' · free pickup here or at a staffed Guild desk. If the maker dies before completion, recover payment and material at the desk or workshop lockbox.'});
        };
        for(const i of part==='trophy' ? [0,1] : [Number(part==='soft')]) {
            for(const base of bases) {
                const raw=gearOfferProfile(c,{base,rank,quality});
                if(!raw || !c.equipment.pools.get(raw.base)?.includes(effects[i])) continue;
                const p=mintGear(c,s,raw,{kind:'commission',key:id,base,label:s.places[at].name,pattern:effects[i]});
                add(p,gearOfferName(p));
            }
            if(market.trade==='smith') {
                const a=ammoProfile(c,{quality,rank,effect:i?'frost':'piercing'});
                if(a) add(a,ammoName(c,a),10);
                const q=quiverProfile(c,{quality,rank,effect:i?'quiver_deep':'quiver_keen'});
                if(q) add(q,quiverName(c,q));
            }
        }
    }
    return quotes;
}

export function claims(s,c) {
    return Object.values(s.orders || {}).filter(o=>!o.closed).map(o=>{
        const ready=s.clock.minute>=o.ready;
        const failed=o.failedAt!=null && o.failedAt<o.ready;
        const local=s.scene.at===o.at && !!counter(s,c,o.party);
        const remote=!!staffedDesk(s);
        const box=s.scene.at===o.at && tradeOpenNow(s) && o.failedAt!=null;
        const action=failed ? 'refund' : 'collect';
        const available=calm(s) && (failed ? remote || box : ready && (local || remote || box));
        return {id:o.id,text:o.id+' · '+o.name+' · '+o.gold+' G paid · '+(failed ?
            'Supplier lost. Recover payment and material at a staffed Guild desk or the local workshop lockbox by day.' :
            (ready?'Ready':'Due '+dueText(o.ready))+' at '+s.places[o.at].name+' or an open Guild desk. No fee.'),
            command:available ? action+' '+o.id : null};
    });
}

export function workshop(s,c,arg='') {
    const no=text=>({events:[],text});
    if(!calm(s)) return no('Workshop unavailable during a confrontation or passage.');
    const outstanding=claims(s,c);
    const take=outstanding.find(x=>arg && x.command===arg);
    if(take) {
        const o=s.orders[take.id], events=[];
        if(arg.startsWith('refund')) {
            if(s.objects[o.escrow]?.holder?.consumed!==o.id) return no('Material record changed.');
            events.push(coinMove(s,{id:'pc',delta:o.gold,why:o.id+' refund'}),
                {t:'transaction.completed',d:{to:'pc',from:o.hall,gold:o.gold,for:o.id+' refund'}},
                {t:'object.moved',d:{id:o.escrow,to:{entity:'pc'}}});
        } else {
            const id='obj.'+o.id;
            if(s.objects[id]) return no('Already issued.');
            const traits=itemTraits(c,{name:o.name},s.clock.minute,clone(o.profile));
            events.push({t:'object.created',d:{object:{id,name:o.name,kind:'item',qty:o.qty,stack:o.qty>1,unit:null,
                holder:{entity:'pc'},marks:[],for_quests:[],...traits,source:{how:'commission',from:o.party,turn:s.turn,order:o.id,paid_each:Math.floor(o.gold/o.qty)}}}});
        }
        events.push({t:'order.closed',d:{id:o.id,status:arg.split(' ')[0]}});
        return {events,text:o.id+' · '+(arg.startsWith('refund')?'Payment and material returned.':'Collected '+o.name+' at no further cost.')};
    }
    const quotes=tradePartners(s).flatMap(p=>commissions(s,c,p));
    if (!arg) return no([...outstanding,...quotes].map(q=>q.text+(q.command?' · #workshop '+q.command:'')).join('\n') ||
        'Bring one uncommitted F/E monster part to a staffed smith, armourer or arcane workshop in a Guild town.');
    const choices=quotes.filter(q=>q.command===arg);
    if (choices.length!==1 || !choices[0].canPay) return no('No matching affordable order or collection. Check #workshop again.');
    const o=choices[0].order, material=s.objects[o.material];
    const escrow=material.qty===1 ? o.material : o.material+'.'+o.id;
    const offer='offer.'+o.id;
    if(s.offers[offer] || s.orders?.[o.id] || s.objects['obj.'+o.id] || (material.qty>1 && s.objects[escrow])) return no('Order identity unavailable.');
    const events=[
        {t:'offer.created',d:{offer:{id:offer,seller:o.party,status:'open',at:o.at,lines:[{id:'piece',what:o.name,kind:'goods',qty:o.qty,price_gold:o.gold}]}}},
        coinMove(s,{id:'pc',delta:-o.gold,why:o.id+' prepaid'}),
        {t:'transaction.completed',d:{offer,lines:['piece'],gold:o.gold,seller:o.party}},
        {t:'offer.closed',d:{id:offer,status:'accepted'}},
        {t:'object.moved',d:{id:o.material,qty:1,...(material.qty>1 ? {split:escrow} : {}),to:{consumed:o.id}}},
    ];
    events.push({t:'order.accepted',d:{order:{...o,escrow,offer}}});
    return {events,text:o.id+' · '+choices[0].text};
}
