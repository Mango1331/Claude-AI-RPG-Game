import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { foldChat, rec } from '../../src/host.js';
import { openEquipmentStock } from '../../src/v4/items.js';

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
