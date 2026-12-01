// coinRefusal `unsold` (world.js:3053-3056): a wage whose `why` names the monster he was paid to kill is refused as "the price
// of a sale" when he still carries loot of that monster (he does, in the product fixture: Crystal Beetle plates, Quartz Ooze core).
import { hall, TAM, content, world, brief } from './lib.mjs';
const GIFT = (why) => ({ seq: 1, type: 'coin.gift', from: TAM, cp: 5, why, said: 'Tam counts five copper into his palm.', repeat_of: null, phase: 'transferred', relation: 'independent', money: { quote: 'five copper', currency_quote: null } });
const prose = 'Tam counts five copper into his palm. "As promised, for the beetles."';
for (const why of ['payment for clearing the crystal beetle nest', 'the promised payment for killing the quartz ooze', 'reward for clearing the crystal beetle nest', 'payment for clearing the nest']) {
    const r = world(hall(), [GIFT(why)], prose);
    console.log(JSON.stringify(why), '\n   ->', brief(r.events, ['coin.changed', 'delta.rejected']).join(' | '));
    if (r.corrections.length) console.log('   correction to the narrator:', r.corrections[0]);
}
