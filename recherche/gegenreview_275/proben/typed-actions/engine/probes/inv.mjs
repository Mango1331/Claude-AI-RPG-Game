import { load, scenarios, user20 } from './lib.mjs';
const root = process.cwd();
const { content, foldChat } = await load(root);
const { inventoryModel } = await import(`${root}/src/ui/model/panes.js`);
const SC = scenarios(root);
for (const [name, n] of [['s07_kampf', 25], ['s07_kampf', 75], ['s08_handel', 55], ['s10_charakter', 83], ['s01_stadt', 67]]) {
    const s = foldChat(SC[name].chat, n).state;
    const m = inventoryModel(s, content, {});
    console.log(`\n== ${name}@${n} equipment=${JSON.stringify(s.entities.pc.sheet.equipment)}`);
    console.log(' inventory sheet:', JSON.stringify(s.entities.pc.sheet.inventory));
    console.log(' people:', m.people.map((p) => p.id + '=' + p.label).join(', '));
    for (const g of m.groups) for (const i of g.items) console.log('  ', g.key, i.id, `"${i.name}"`, 'units', i.units, 'use', i.use, 'give', i.give, 'drop', i.drop, 'equippable', i.equippable, 'useAs', i.useAs, 'quest', i.quest, 'holder', JSON.stringify(s.objects[i.id]?.holder));
    console.log(' worn:', JSON.stringify(m.worn));
    const eqObjs = Object.values(s.objects).filter((o) => o.holder?.entity === 'pc' && o.holder.consumed);
    console.log(' objects with holder.consumed:', eqObjs.map((o) => `${o.id}:${JSON.stringify(o.holder)}`).join(' | '));
}
