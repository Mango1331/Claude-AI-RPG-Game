// Probe 3: traderHere (src/v4/planner.js:193) against the trades of content/rules.json and seller labels of the corpus.
import fs from 'node:fs';
import { traderHere } from '../src/v4/planner.js';
const rules = JSON.parse(fs.readFileSync(new URL('../content/rules.json', import.meta.url)));
const mk = (occ, place = 'Lower Street') => ({ entities: { 'npc.x': { id: 'npc.x', kind: 'npc', name: null, descriptors: [occ] } }, facts: { f1: { s: 'npc.x', p: 'occupation', o: occ } }, places: { 'loc.a': { id: 'loc.a', name: place } }, scene: { at: 'loc.a', present: ['pc', 'npc.x'] }, offers: {} });
const byRole = (occ) => traderHere(mk(occ), 'npc.x');
const byPlace = (place) => traderHere(mk('woman in a grey shawl', place), 'npc.x');
console.log('--- the nine trades of content/rules.json settlements.trades: the occupation words of the trade name');
for (const t of rules.settlements.trades) {
    const labels = t.name.replace(/\(.*\)/, '').split('/').map((x) => x.trim()).filter(Boolean);
    console.log(` ${t.key.padEnd(14)} ${labels.map((l) => `${l}=${byRole(l) ? 'TRADER' : 'missed'}`).join(' | ')}`);
}
const sellers = ['blacksmith', 'armorer', 'armourer', 'weaponsmith', 'swordsmith', 'goldsmith', 'smith', 'farrier', 'baker', 'butcher', 'fishmonger', 'ironmonger', 'cheesemonger', 'monger', 'tailor', 'weaver', 'cobbler', 'fletcher', 'bowyer', 'brewer', 'barkeep', 'barmaid', 'tavern keeper', 'tavernkeeper', 'innkeeper', 'innkeep', 'stablemaster', 'stable hand', 'grocer', 'bookseller', 'fruit seller', 'pie seller', 'hawker', 'tinker', 'potter', 'cooper', 'miller', 'farmer', 'fisherman', 'clerk', 'Guild clerk', 'quartermaster', 'provisioner', 'scribe', 'enchanter', 'robe maker', 'mage', 'healer', 'priest', 'temple warden', 'shopkeeper', 'stallholder', 'market woman', 'spice merchant', 'herbalist', 'apothecary', 'alchemist', 'chandler', 'furrier', 'tanner', 'pawnbroker', 'fence', 'outfitter', 'jeweller', 'leatherworker', 'peddler', 'trader', 'dealer', 'vendor'];
console.log('\n--- seller labels: known by the word list?');
console.log(' TRADER :', sellers.filter(byRole).join(', '));
console.log(' missed :', sellers.filter((x) => !byRole(x)).join(', '));
const places = ['Smithy', 'the smithy', "Hessa's forge", 'The Gilded Anvil', 'Bakery', 'Market Square', 'market square', 'The Copper Kettle Inn', 'tavern', 'Stables', 'Temple of the Dawn', "Miller's house", 'inside the mill', 'General Store', 'staff shop on Chandler\'s Row', 'Apothecary', 'Adventurers\' Guild hall, Ashbridge', 'Armory', 'Tannery', 'Fish market', 'the market stalls'];
console.log('\n--- place names: does the place alone make everyone present a trader?');
console.log(' TRADER :', places.filter(byPlace).join(' | '));
console.log(' missed :', places.filter((x) => !byPlace(x)).join(' | '));
