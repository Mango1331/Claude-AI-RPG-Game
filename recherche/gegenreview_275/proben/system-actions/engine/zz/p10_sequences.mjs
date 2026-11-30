// Probe 10: unit conservation through take/drop/use/equip sequences; what acts with foes at hand; a beginning fight.
import { content, SC, U20, system, events, fold, clone, rec, lastUser } from './lib.mjs';
import { itemTraits } from '../src/v4/items.js';
import { carriedObjects, heldUnits } from '../src/v4/trade.js';
import { presentModel, inventoryModel } from '../src/ui/model/panes.js';
import { tacticalHere } from '../src/v4/scene_handles.js';
const MARKET = SC.s07_kampf.chat;
const RATION = 'obj.t23.trail_ration';
const post = (chat, r) => { if (r.action !== 'panels') return; chat[r.index].is_system = true; chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: 'p', extra: { avereth_panel: true } }); };
/** All units of things whose name matches, wherever they are: sheet inventory, objects by holder, worn. */
function units(s, re) {
    let pack = 0, ground = 0, worn = 0, other = 0;
    for (const [k, n] of Object.entries(s.entities.pc.sheet.inventory || {})) if (!k.startsWith('obj.') && re.test(content.items.get(k)?.name || k)) pack += n;
    for (const o of Object.values(s.objects || {})) {
        if (!re.test(o.name)) continue;
        const q = o.qty ?? 1;
        if (o.holder?.entity === 'pc') pack += q; else if (o.holder?.loc) ground += q; else if (o.holder?.consumed === 'equipped') worn += q; else if (o.holder?.consumed) { /* used up */ } else other += q;
    }
    for (const r of Object.values(s.entities.pc.sheet.equipment || {})) if (typeof r === 'string' && re.test(content.items.get(r)?.name || r)) worn += 1;
    return { pack, ground, worn, other, total: pack + ground + worn + other };
}
function base() {
    const chat = clone(MARKET.slice(0, 25)), s = fold(chat).state;
    const mk = (id, name, qty, extra = {}) => ({ t: 'object.created', d: { object: { id, name, kind: 'item', stack: qty > 1, qty, unit: null, ...itemTraits(content, { name }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' }, ...extra } } });
    chat.at(-1).extra.avereth.events.splice(-1, 0, mk('obj.test.healing_potion', 'healing potion', 5), mk('obj.test.dagger', 'iron dagger', 3), { t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: 10 } });
    return chat;
}
async function run(chat, cmds, re, label) {
    const start = units(fold(chat).state, re);
    const trace = [];
    for (const cmd of cmds) {
        const s = fold(chat).state;
        const text = typeof cmd === 'function' ? cmd(s) : cmd;
        if (!text) { trace.push('(skip)'); continue; }
        const r = await system(chat, text); post(chat, r);
        const u = units(fold(chat).state, re);
        trace.push(`${text.replace(/obj\.[a-z0-9_.]+/g, (m) => m.split('.').slice(-1)[0].slice(0, 22))} → ${r.action === 'panels' ? (r.panels[0].split('\n')[1] || '').slice(0, 60) : r.action} [pack ${u.pack} ground ${u.ground} worn ${u.worn}${u.other ? ' other ' + u.other : ''} = ${u.total}]`);
    }
    console.log(`\n=== ${label}: start ${JSON.stringify(start)}`);
    for (const t of trace) console.log('  ' + t);
    console.log('  failures:', fold(chat).failures.length);
}
const groundId = (re) => (s) => { const o = Object.values(s.objects).find((x) => re.test(x.name) && x.holder?.loc === s.scene.at); return o ? o.id : null; };
// 1. a stack of potions: drop part, take part back, use, drop rest, take all
{
    const c = base();
    const g = groundId(/healing potion/);
    await run(c, ['#drop obj.test.healing_potion 2', (s) => g(s) && `#take ${g(s)} 1`, '#use obj.test.healing_potion', (s) => g(s) && `#take ${g(s)}`, '#drop obj.test.healing_potion', (s) => g(s) && `#take ${g(s)} 2`, (s) => g(s) && `#take ${g(s)}`,
        (s) => { const o = carriedObjects(s, content).filter((x) => /healing potion/.test(x.name)); return o[1] ? `#use ${o[1].id}` : null; }], /healing potion/, 'potion stack (5): split, take back, use');
    const s = fold(c).state;
    console.log('  potion objects at the end:', Object.values(s.objects).filter((o) => /healing potion/.test(o.name)).map((o) => `${o.id.split('.').slice(-1)[0]}:${o.qty ?? 1}@${JSON.stringify(o.holder)}`).join(' | '), '| HP', s.entities.pc.sheet.hp);
}
// 2. gear from a stack: equip one of three daggers, drop the rest, unequip, equip again, drop all, take all
{
    const c = base();
    const g = groundId(/iron dagger/);
    await run(c, ['#equip obj.test.dagger', '#drop obj.test.dagger', '#unequip weapon', (s) => g(s) && `#take ${g(s)} 1`, (s) => { const o = carriedObjects(s, content).find((x) => /iron dagger/.test(x.name)); return o && `#equip ${o.id}`; }, '#unequip weapon', (s) => g(s) && `#take ${g(s)}`], /iron dagger|Starter Arcane Staff/, 'dagger stack (3) and the starter staff: equip, drop, unequip');
    const s = fold(c).state;
    console.log('  dagger objects at the end:', Object.values(s.objects).filter((o) => /iron dagger/.test(o.name)).map((o) => `${o.id.split('.').slice(-1)[0]}:${o.qty ?? 1}@${JSON.stringify(o.holder)}`).join(' | '), '| weapon', JSON.stringify(s.entities.pc.sheet.equipment.weapon), '| inv', JSON.stringify(s.entities.pc.sheet.inventory));
}
// 3. a sheet template item: unequip the staff, drop it, take it back, equip it, unequip, drop
{
    const c = base();
    const g = groundId(/Starter Arcane Staff/);
    await run(c, ['#unequip weapon', '#drop item.starter_arcane_staff_r2', (s) => g(s) && `#take ${g(s)}`, (s) => { const o = carriedObjects(s, content).find((x) => /Starter Arcane Staff/.test(x.name)); return o && `#equip ${o.id}`; }, '#unequip weapon', (s) => { const o = carriedObjects(s, content).find((x) => /Starter Arcane Staff/.test(x.name)); return o && `#drop ${o.id}`; }, (s) => g(s) && `#take ${g(s)}`], /Starter Arcane Staff/, 'template staff: unequip, drop, take, equip, unequip, drop, take');
}
// 4. with foes at hand (the wolves at the weirs, s01_stadt@95): which system actions act at once?
{
    const b = clone(SC.s01_stadt.chat.slice(0, 95)), s = fold(b).state;
    console.log('\n=== foes at hand (s01_stadt@95):', tacticalHere(s, { friendly: false }).map((id) => `${s.entities[id].name || id}@${s.scene.positions?.[id]?.band}/${s.scene.awareness?.[id]}`).join(', '), '| encounter', !!s.encounter, 'pending', s.pending_combat?.length || 0, '| HP', s.entities.pc.sheet.hp);
    const inv = inventoryModel(s, content); const items = inv.groups.flatMap((g) => g.items);
    console.log('  pane: calm', inv.calm, '| useAs system:', items.filter((i) => i.useAs === 'system').map((i) => i.name).join(', ') || '-', '| drop offered:', items.filter((i) => i.drop).length, '| unequip offered:', inv.worn.filter((w) => w.unequip).length);
    const food = items.find((i) => i.useAs === 'system'), worn = inv.worn[0], any = items.find((i) => i.drop && !i.quest);
    for (const cmd of [food && `#use ${food.id}`, worn && `#unequip ${worn.slot}`, any && `#drop ${any.id}`, '#take obj.t94.intact_weir_basket', '#rest 60'].filter(Boolean)) {
        const c = clone(b); const r = await system(c, cmd);
        console.log(`  ${cmd.slice(0, 50).padEnd(50)} → ${r.action} | ${r.panels ? r.panels[0].split('\n').slice(1).join(' ').slice(0, 150) : 'narrated (PULSE ' + JSON.stringify(events(c).findLast((e) => e.t === 'outcome.recorded').d.outcome.auth.pulse).slice(0, 140) + ')'}`);
    }
}
