// Q6: a companion's things through the new panes and commands. Usage: node q6_companion_things.mjs <root>
import { load, scenarios, root } from './lib.mjs';
import { makeTurns } from './turn.mjs';
const rootName = process.argv[2] || 'p275';
const E = await load(rootName); const T = makeTurns(E); const SC = scenarios();
const panes = await import(`${root(rootName)}/src/ui/model/panes.js`);
const base = structuredClone(SC.s07_kampf.chat.slice(0, 25));
const s = T.state(base), THING = 'obj.npc.ossen.weapon', stall = 'npc.npcstallholder';
console.log('companion things:', Object.values(s.objects).filter((o) => o.holder?.entity === 'npc.ossen').map((o) => `${o.id} "${o.name}"`));
const inv = panes.inventoryModel(s, E.content);
console.log('listed in the inventory pane:', inv.groups.flatMap((g) => g.items).some((i) => i.id === THING || /ossen/.test(i.id)));
console.log('listed on the ground:', panes.presentModel(s, E.content).ground.some((g) => /ossen/.test(g.id)));
console.log('in the sale stock:', E.ti.saleStock(s, E.content).some((o) => /ossen/.test(o.id)));
const sys = (c) => (T.record(c)?.command?.panels || []).join(' ').replace(/\n/g, ' ⏎ ').slice(0, 170);
const held = (c) => JSON.stringify(T.state(c).objects[THING].holder);
for (const [name, act] of [
    ['typed give of his staff to the merchant', (c) => T.typed(c, { kind: 'give', object: THING, to: stall }, { label: 'Geben' })],
    ['typed give of his staff back to him', (c) => T.typed(c, { kind: 'give', object: THING, to: 'npc.ossen' }, { label: 'Geben' })],
    ['typed use of his staff', (c) => T.typed(c, { kind: 'use', object: THING }, { label: 'Benutzen' })],
    ['#take', (c) => T.system(c, `#take ${THING}`)],
    ['#drop', (c) => T.system(c, `#drop ${THING}`)],
    ['#use', (c) => T.system(c, `#use ${THING}`)],
    ['#equip by id', (c) => T.system(c, `#equip ${THING}`)],
    ['#equip by its name', (c) => T.system(c, `#equip Starter Arcane Staff`)],
    ['#unequip his slot item', (c) => T.system(c, `#unequip ${THING}`)],
]) {
    const c = structuredClone(base);
    const r = await act(c);
    const res = r?.r || r;
    console.log(`${name}: ${res.action || res.thrown}${res.notice ? ' / ' + res.notice : ''} | ${sys(c)} | holder ${held(c)} | pc weapon ${JSON.stringify(T.state(c).entities.pc.sheet.equipment.weapon)}`);
}
// the trade pane: a bid request or a sale naming his staff
for (const spec of [{ kind: 'trade.ask', party: stall, rows: [{ id: THING, units: 1 }] }, { kind: 'trade.ask', party: 'npc.ossen', rows: [{ id: THING, units: 1 }] }]) {
    const d = E.ti.tradeDraft(s, E.content, spec);
    console.log('trade draft', JSON.stringify(spec.rows), 'with', spec.party, '->', d.ok ? 'OK ' + d.label : 'refused: ' + d.reason);
    const v = T.validateActionSelection({ id: 'x', kind: 'trade.ask', party: spec.party, at: s.scene.at, offer: null, rows: spec.rows }, s, E.content);
    console.log('   as a stored selection ->', v.ok ? 'OK' : 'refused: ' + v.reason);
}
