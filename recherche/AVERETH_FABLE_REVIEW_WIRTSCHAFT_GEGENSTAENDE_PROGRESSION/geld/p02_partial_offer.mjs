// Suspicion: bookPurchase closes the WHOLE offer when one line is bought -> a second purchase of the same offer in the same
// message / reply silently does not happen; unbought lines vanish.
import { hall, TAM, content, world, brief, turn, next, clone, applyEvent, applyWorld } from './lib.mjs';
const TOTAL = (quote) => ({ basis: 'total', quote, currency_quote: null });
const prose = 'Tam nods at his shelf. "Two copper for the loaf of bread. Three copper for the wedge of cheese."';
const offerDelta = { seq: 1, type: 'offer', seller: TAM, lines: [
    { what: 'loaf of bread', kind: 'goods', service: null, qty: 1, price_cp: 2, said: 'Two copper for the loaf of bread', phase: 'firm', condition: null, pricing: TOTAL('Two copper'), equipment: false },
    { what: 'wedge of cheese', kind: 'goods', service: null, qty: 1, price_cp: 3, said: 'Three copper for the wedge of cheese', phase: 'firm', condition: null, pricing: TOTAL('Three copper'), equipment: false }] };

console.log('=== A: the offer stands; one message "I buy the bread and the cheese" as two buy commands (command path)');
{
    const r0 = world(hall(), [offerDelta], prose);
    const s = next(r0.state);
    console.log(brief(r0.events, ['offer.created']).join('\n'));
    const m = 'I buy the loaf of bread and I buy the wedge of cheese.';
    const r = turn(s, m, [
        { seq: 1, type: 'buy', what: 'loaf of bread', from: TAM, qty: null, max_cp: null, any_price: false, quote: 'I buy the loaf of bread', price_evidence: null },
        { seq: 2, type: 'buy', what: 'wedge of cheese', from: TAM, qty: null, max_cp: null, any_price: false, quote: 'I buy the wedge of cheese', price_evidence: null }]);
    console.log(r.ctx.actions.join('\n'));
    console.log(brief(r.events).join('\n'));
    console.log('dropped by guard:', JSON.stringify(r.dropped.map(x => x.rule)));
    console.log('purse', s.entities.pc.sheet.coin_cp, '| offer status', Object.values(s.offers).at(-1).status, '| holds', Object.values(s.objects).filter(o => o.holder?.entity === 'pc' && /bread|cheese/.test(o.name)).map(o => o.name));
}
console.log('=== B: no offer yet; "I buy bread and cheese, at most five copper each" -> two purchase decisions with limits; the reply names both prices in ONE offer');
{
    const s = hall();
    const m = 'I buy a loaf of bread for at most five copper and a wedge of cheese for at most five copper.';
    const r = turn(s, m, [
        { seq: 1, type: 'buy', what: 'loaf of bread', from: TAM, qty: null, max_cp: 5, any_price: false, quote: 'I buy a loaf of bread for at most five copper', price_evidence: { basis: 'total', quote: 'five copper', currency_quote: null } },
        { seq: 2, type: 'buy', what: 'wedge of cheese', from: TAM, qty: null, max_cp: 5, any_price: false, quote: 'a wedge of cheese for at most five copper', price_evidence: { basis: 'total', quote: 'five copper', currency_quote: null } }]);
    console.log(r.ctx.actions.join('\n'));
    console.log('decisions:', s.decisions.filter(d => d.kind === 'purchase').map(d => `${d.id} ${d.what} max=${d.max_cp}`));
    const w = applyWorld(clone(s), content, { scene: 'here', expected: {}, deltas: [offerDelta] }, { msg: 701, prose });
    console.log(brief(w.events).join('\n'));
    console.log('system:', w.system); console.log('corrections:', w.corrections);
    console.log('purse', w.state.entities.pc.sheet.coin_cp, '| open purchase decisions left:', w.state.decisions.filter(d => d.kind === 'purchase').map(d => d.what), '| open offers:', Object.values(w.state.offers).filter(o => o.status === 'open' && !o.canon).length);
}
console.log('=== C (counter-probe): the same two goods as ONE offer.accept with both lines');
{
    const r0 = world(hall(), [offerDelta], prose);
    const s = next(r0.state);
    const id = Object.values(s.offers).at(-1).id;
    const m = 'I buy the loaf of bread and the wedge of cheese.';
    const r = turn(s, m, [{ seq: 1, type: 'offer.accept', offer: id, lines: ['l1', 'l2'], qty: null, quote: m }]);
    console.log(r.ctx.actions.join('\n')); console.log(brief(r.events, ['coin.changed', 'offer.closed', 'object.created']).join('\n'));
}
