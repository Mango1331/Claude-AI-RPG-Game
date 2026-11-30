// Probe 15: what "#use" takes for an ordinary restorative or food (restoreOf || useOf === 'food'), by name.
import { content } from './lib.mjs';
import { restoreOf, useOf, itemTraits, itemProfile } from '../src/v4/items.js';
const names = ['healing potion', 'minor healing potion', 'mana potion', 'stamina tonic', 'unlabeled potion', 'strange potion', 'potion of strength', 'potion of invisibility', 'elixir of fire resistance', 'antidote', 'poison vial', 'sleeping draught', 'love potion', 'holy water', 'healing herbs', 'bundle of feverwort', 'bandage', 'healing salve', 'mana crystal', 'trail ration', 'bowl of stew with brown bread', 'buttered heel of bread', 'smoked grey meat strips', 'raw wolf meat', 'F-Rank Reedflat Wolf Meat', 'rotten fish', 'strange glowing mushroom', 'mushrooms', 'bottle of wine', 'mug of ale', 'wooden bottle of well water', 'waterskin', 'honey cake for the shrine offering', 'apple', 'cheese wheel', 'sack of flour', 'salt', 'dried herbs', 'eel', 'live chicken', 'bone broth', 'clay jar of pitch-sealed wax', 'stoppered clay jug, still sealed', 'crock of lamp oil', 'E-rank Frost Ward skill stone', 'Return Stone', 'scorchburst scroll', 'F-Rank Restless Skeleton Bone'];
const row = (name, kind = 'item') => {
    const o = { id: 'obj.x', name, kind, qty: 1, ...itemTraits(content, { name, kind }, 0), holder: { entity: 'pc' } };
    const rp = restoreOf(content, o), use = useOf(content, o);
    return { name, use, restore: rp ? `${rp.resource}+${rp.amount}` : null, system: !!rp || use === 'food' };
};
const rows = names.map((n) => row(n));
console.log('taken by #use at once (restorative or food):');
for (const r of rows.filter((x) => x.system)) console.log(`  ${r.name.padEnd(40)} use=${r.use.padEnd(10)} restore=${r.restore}`);
console.log('refused by #use ("used in a turn of its own"):');
for (const r of rows.filter((x) => !x.system)) console.log(`  ${r.name.padEnd(40)} use=${r.use}`);
