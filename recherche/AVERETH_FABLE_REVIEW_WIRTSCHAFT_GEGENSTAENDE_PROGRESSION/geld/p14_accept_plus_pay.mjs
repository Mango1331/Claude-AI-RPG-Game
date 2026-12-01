// Suspicion: "Deal. I pay Tam the three copper." planned as offer.accept + pay(3 cp, no `for`): the purchase is booked AND a
// payment card for the same 3 cp is opened (paid again by #pay).
import { hall, TAM, content, world, brief, turn, next, nativePay, applyEvent } from './lib.mjs';
const TOTAL = (quote) => ({ basis: 'total', quote, currency_quote: null });
const prose = 'Tam sets a flask on the crate. "A flask of lamp oil. Three copper."';
const offerDelta = { seq: 1, type: 'offer', seller: TAM, lines: [{ what: 'flask of lamp oil', kind: 'goods', service: null, qty: 1, price_cp: 3, said: 'A flask of lamp oil. Three copper', phase: 'firm', condition: null, pricing: TOTAL('Three copper'), equipment: false }] };
for (const [label, payFor, order] of [['pay.for = null', null, 'accept,pay'], ['pay.for = "the flask of lamp oil"', 'the flask of lamp oil', 'accept,pay'], ['pay.for = null, pay first', null, 'pay,accept']]) {
    const s = next(world(hall(), [offerDelta], prose).state);
    const id = Object.values(s.offers).at(-1).id;
    const m = 'Deal. I pay Tam the three copper.';
    const accept = { type: 'offer.accept', offer: id, lines: ['l1'], qty: null, quote: 'Deal.' };
    const pay = { type: 'pay', to: TAM, amount_cp: 3, for: payFor, quote: 'I pay Tam the three copper.', money: { quote: 'the three copper', currency_quote: null }, recipient_quote: null };
    const cmds = (order === 'accept,pay' ? [accept, pay] : [pay, accept]).map((c, i) => ({ seq: i + 1, ...c }));
    const r = turn(s, m, cmds);
    console.log('===', label); console.log('  ' + r.ctx.actions.map(a => a.slice(0, 200)).join('\n  '));
    console.log('  ' + brief(r.events, ['coin.changed', 'decision.opened', 'offer.closed']).join('\n  '));
    const card = s.decisions.find(d => d.kind === 'payment' && d.state === 'needs_confirmation');
    if (card) { const p = nativePay(s, content, `#pay ${card.id}`); for (const e of p.events) applyEvent(s, e); console.log('  #pay ->', p.line); }
    console.log('  purse 200 ->', s.entities.pc.sheet.coin_cp, '| flasks bought:', Object.values(s.objects).filter(o => o.source?.how === 'bought' && o.source.turn === s.turn).length);
}
