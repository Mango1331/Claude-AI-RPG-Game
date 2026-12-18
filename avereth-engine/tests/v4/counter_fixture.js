import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { foldChat, rec } from '../../src/host.js';
import { openEquipmentStock, gearOfferProfile, gearRetailPrice, gearOfferName, itemProfile } from '../../src/v4/items.js';

const city = JSON.parse(gunzipSync(readFileSync(new URL('../ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios.s01_stadt;
export const party = 'npc.counter';
export function shopChat(content, role = 'alchemist', gold = 380) {
    const chat = structuredClone(city.chat.slice(0,7));
    const at = 'loc.ashbridge.test', place = 'Ashbridge Market Shop', location = 'loc.ashbridge';
    const events = rec(chat.at(-1)).events;
    const entity = { id:party, name:'Maren', kind:'npc', status:'alive', descriptors:['merchant'], location, at, template:'commoner' };
    events.push({t:'place.created', d:{place:{id:at, name:place, location, kind:'shop'}}},
        {t:'scene.moved', d:{at, location, place, reset_present:true}},
        {t:'entity.created', d:{entity}}, {t:'scene.entered', d:{id:party, band:'SHORT'}},
        {t:'fact.asserted', d:{fact:{id:'f.counter', s:party, p:'occupation', o:role, visibility:'public', since:{turn:3, minute:540}}}},
        {t:'coin.changed', d:{id:'pc', value:gold, delta:gold-50, why:'fixture'}});
    for (const [material, name, qty, value_gold] of [['fang','Wolf Fang',120,5],['pelt','Wolf Pelt',8,14],['claw','Wolf Claw',22,4]]) {
        const object = {id:'obj.test.'+material, name, material, species:'Wolf', kind:'resource', rank:'F', value_gold, qty,
            stack:true, holder:{entity:'pc'}, marks:[], for_quests:[], source:{how:'loot',turn:3}};
        events.push({t:'object.created',d:{object}});
    }
    openEquipmentStock(foldChat(chat).state, content, e=>events.push(e));
    return chat;
}

// Synthetic firm offers for the browser, offline lab and resolver tests only.
export function exampleChat(content, key) {
    const role = {ranks:'weaponsmith',road:'provisioner',stay:'innkeeper',study:'magic merchant',
        care:'healer',finds:'vendor of blades'}[key];
    if (!role) return shopChat(content,key);
    const chat = shopChat(content,role,key === 'ranks' ? 10000 : 1200);
    const events = rec(chat.at(-1)).events;
    const at = foldChat(chat).state.scene.at;
    function sale(id, ...rows) {
        const lines = rows.map(([what,price_gold,qty=1,extra={}],i)=>({id:'l'+i,what,price_gold,qty,kind:'goods',...extra}));
        const offer = {id:'offer.test.'+id,at,seller:party,status:'open',terms:'firm',lines};
        events.push({t:'offer.created',d:{offer}});
    }
    const service = service=>({kind:'service',service});
    if (key === 'road') sale('road',['Standard Arrow',20,10],['Travel Rations',12,3],['Torch',8,2]);
    if (key === 'stay') sale('stay',['Bed for one night',15,1,service('lodging')],['Hot meal',4,1,service('meal')]);
    if (key === 'care') {
        events.push({t:'resource.changed',d:{id:'pc',resource:'hp',value:25,why:'fixture'}});
        sale('care',['Wound treatment',18,1,service('healing')]);
    }
    if (key === 'study') {
        events.find(e=>e.d?.entity?.id===party).d.entity.sheet = {...structuredClone(foldChat(chat).state.entities.pc.sheet),
            training:'trained',class:'mage',skills:{},inventory:{},gold:0};
        const name = 'E-Rank Skill Stone', profile = itemProfile(content,{name,teaches:{source:'stone',fn:'bolt',tags:['Arcane']}});
        sale('source',[name,profile.value_gold,1,{profile}]);
        sale('teacher',['Arcane training',90,1,service('training')]);
    }
    if (key === 'ranks') {
        for (const rank of content.rules.ranks.order.slice(1)) {
            const profile = gearOfferProfile(content,{rank,base:'sword',quality:'fine'});
            sale(rank,[gearOfferName(profile),gearRetailPrice(content,profile),1,{profile,equipment:true}]);
        }
    }
    if (key === 'finds') {
        const profile = gearOfferProfile(content,{rank:'D',base:'sword',quality:'fine'});
        for (const [id,name,data] of [['found','D-Rank fine sword',{profile}],
            ['enemy','Goblin dagger',{rank:'F',gear:{slot:'weapon',family:'melee',atk:2}}]]) {
            const object = {id:'obj.test.'+id,name,kind:'item',qty:1,...data,holder:{entity:'pc'},source:{how:'loot'}};
            events.push({t:'object.created',d:{object}});
        }
    }
    return chat;
}

// Independent fixture quotes. A new approved price schedule needs its own expected numbers.
export function expectedCounterPrices(c) {
    const e = c.rules.fe?.economy;
    const potions = {1:[24,20,15], 1.5:[36,30,23], 2:[48,40,30]}[e?.potion ?? 1];
    if (!potions) throw Error('Review the potion price fixture');
    const base = {potions, F:[48,80,140,260,480], E:[120,200,350,650,1200]};
    if (!e?.market) return {...base, armor:[72,88,104], ambush:[480,1200], forge:[140,260,480], doubled:[280,520,960]};
    const scales = e.gearPrices ?? {};
    if (!Object.keys(scales).length)
        return {...base, armor:[94,158,325], ambush:[520,1280], forge:[140,335,555], doubled:[280,670,1110]};
    if (scales.F===0.9 && scales.E===1.15 && scales.exceptional===1.1 && scales.effect===0.75)
        return {potions, F:[43,72,126,234,475], E:[138,230,403,748,1518],
            armor:[84,143,303], ambush:[505,1578], forge:[126,290,531], doubled:[252,581,1063]};
    throw Error('Review the equipment price fixture');
}
