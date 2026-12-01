// Over-protection on incoming coin (world.js giftFree / coinRefusal) and on his own price limit (playerPrice).
import { hall, TAM, content, world, brief, turn } from './lib.mjs';
const GIFT = (cp, said, money, why = 'thanks', more = {}) => ({ seq: 1, type: 'coin.gift', from: TAM, cp, why, said, repeat_of: null, phase: 'transferred', relation: 'independent', money: { quote: money, currency_quote: null }, ...more });
const show = (label, prose, d) => { const r = world(hall(), [d], prose); console.log(label, '\n   ->', brief(r.events, ['coin.changed', 'delta.rejected']).join(' | ')); };
console.log('=== giftFree: the future/past-tense word filter on `said` (world.js:3018)');
show('control', 'Tam presses five copper into his hand.', GIFT(5, 'Tam presses five copper into his hand.', 'five copper'));
{
    const p = '"This will pay for your trouble," Tam says, and presses five copper into his hand.';
    show('speech "This will pay for your trouble" + handover in ONE sentence', p, GIFT(5, p, 'five copper'));
}
{
    const p = 'Tam, who already gave him directions this morning, presses five copper into his hand.';
    show('"already gave him directions" + handover', p, GIFT(5, p, 'five copper'));
}
{
    const p = '"I\'ll give you this for the road," Tam says, pressing five copper into his palm.';
    show('"I\'ll give you this" + pressing coin now', p, GIFT(5, p, 'five copper'));
}
console.log('=== coinRefusal `unsold` (world.js:3053): pay for work whose why shares a word with a thing he carries (hooded lantern, coil of wick, porridge)');
{
    const p = 'Tam presses five copper into his hand. "For holding the lantern while I worked."';
    show('why = "payment for holding the hooded lantern steady"', p, GIFT(5, 'Tam presses five copper into his hand.', 'five copper', 'payment for holding the hooded lantern steady'));
    show('counter: why = "thanks for holding the hooded lantern steady"', p, GIFT(5, 'Tam presses five copper into his hand.', 'five copper', 'thanks for holding the hooded lantern steady'));
    const p2 = 'Tam presses five copper into his hand. "Your price for carrying the crates, as agreed."';
    show('counter: why = "payment for carrying crates"', p2, GIFT(5, 'Tam presses five copper into his hand.', 'five copper', 'payment for carrying crates'));
}
console.log('=== his own limit named with words that stand twice in the message (commands.js provenNumber -> playerPrice)');
for (const m of ['I buy a flask of lamp oil for at most five copper.', 'Five copper? Fine. I buy a flask of lamp oil for at most five copper.']) {
    const s = hall();
    const r = turn(s, m, [{ seq: 1, type: 'buy', what: 'flask of lamp oil', from: TAM, qty: null, max_cp: 5, any_price: false, quote: 'I buy a flask of lamp oil for at most five copper', price_evidence: { basis: 'total', quote: 'five copper', currency_quote: null } }]);
    console.log(JSON.stringify(m), '\n   ->', r.ctx.actions[0].slice(0, 90), '| decision max_cp =', s.decisions.find(d => d.kind === 'purchase')?.max_cp);
}
