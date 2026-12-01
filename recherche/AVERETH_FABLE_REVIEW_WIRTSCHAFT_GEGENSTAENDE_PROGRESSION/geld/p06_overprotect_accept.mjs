// Over-protection in acceptanceWhy (trade.js:97-130): realistic acceptance words refused.
import { hall, TAM, content, world, brief, turn, next, imp } from './lib.mjs';
const { personLabel } = await imp('src/v4/catalog.js');
const TOTAL = (quote) => ({ basis: 'total', quote, currency_quote: null });
const prose = 'Tam sets a flask on the crate. "A flask of lamp oil. Three copper."';
const offerDelta = { seq: 1, type: 'offer', seller: TAM, lines: [
    { what: 'flask of lamp oil', kind: 'goods', service: null, qty: 1, price_cp: 3, said: 'A flask of lamp oil. Three copper', phase: 'firm', condition: null, pricing: TOTAL('Three copper'), equipment: false }] };
const base = () => next(world(hall(), [offerDelta], prose).state);
console.log('party label:', personLabel(base(), content, TAM));
for (const m of [
    'Deal. I\'ll take it.',                                             // control
    'Fine, I\'ll take it off your hands for the three copper.',          // idiom "take ... off" read as a discount request
    'Yes, Sir. I\'ll take the flask.',                                   // honorific read as another counterparty
    'Deal, Friend.',
    'Thanks, Master Tam. I buy the flask.',
    'I won\'t find it for less anywhere, so yes, I buy the flask.',       // "for less" read as a discount request
    'Three copper? I buy it.',                                           // control: question + acceptance
]) {
    const s = base();
    const id = Object.values(s.offers).at(-1).id;
    const r = turn(s, m, [{ seq: 1, type: 'offer.accept', offer: id, lines: ['l1'], qty: null, quote: m }]);
    console.log(JSON.stringify(m), '\n   ->', r.ctx.actions.join(' | '), '| coin', brief(r.events, ['coin.changed']).join(''), '| guard dropped', r.dropped.map(x => x.rule));
}
