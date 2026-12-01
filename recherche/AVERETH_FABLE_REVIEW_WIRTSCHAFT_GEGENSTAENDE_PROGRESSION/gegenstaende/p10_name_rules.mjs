// Pure product functions: what a NAME alone makes of a thing (items.js itemTraits/useOf, domain.js isLooseCoin, content gear lookup).
import { loadProductContent, imp } from './lib.mjs';
const content = await loadProductContent();
const { itemTraits, useOf, gearOf, itemProfile } = await imp('src/v4/items.js');
const { isLooseCoin } = await imp('src/v4/domain.js');
console.log('-- two content templates share one display name:');
for (const [id, i] of content.items) if (/longsword|staff|dagger/i.test(i.name)) console.log('  ', id, JSON.stringify(i.name), 'atk', i.atk, 'matk', i.matk);
console.log('   gearOf(name "Starter Longsword") ->', gearOf(content, 'Starter Longsword')?.id, '| itemProfile by name atk', itemProfile(content, { name: 'Starter Longsword' })?.atk);
console.log('-- story things (object.new with equipment: null -> the name rule), as objectNew calls it (balance: true):');
for (const name of ['fishing rod', 'walking staff', 'carving knife', "smith's hammer", 'wooden club', 'paring knife', 'curtain rod', 'bow of a ship model', 'worn leather jerkin', 'good rope']) {
    const t = itemTraits(content, { name, kind: 'item', balance: true }, 0);
    console.log('  ', name.padEnd(22), '->', t.use, t.profile ? `${t.profile.slot} ${t.profile.quality} ATK ${t.profile.atk} MATK ${t.profile.matk} DEF ${t.profile.def} value ${t.profile.value_cp} cp` : '(no profile)');
}
console.log('-- loot materials and trophies have no stored use; useOf on demand (kind resource):');
for (const name of ['F-Rank Barrow Boar Hide', 'F-Rank Marsh Hare Pelt', 'F-Rank River Eel Skin', 'F-Rank Cave Trout Scale', 'F-Rank Bog Rabbit Tail']) console.log('  ', name.padEnd(26), '->', useOf(content, { name, kind: 'resource' }));
console.log('   trophy traits as special_rewards builds them:', JSON.stringify({ ...itemTraits(content, { name: 'F-Rank Cave Eel Trophy', kind: 'resource' }, 1000, null), value_cp: 60, use: 'tool' }));
console.log('-- isLooseCoin (object.new refused as currency_wallet; a TAKE of it books no thing):');
for (const name of ['silver', 'gold', 'some copper', 'a piece', 'the pieces', 'quest reward', 'gold nugget', 'silver ore', 'copper ring', 'payment']) console.log('  ', name.padEnd(14), '->', isLooseCoin(name));
