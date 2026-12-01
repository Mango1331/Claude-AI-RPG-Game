// B again with distinct limit words (so both limits are proven): two purchase decisions, ONE offer with two lines in the reply.
import { hall, TAM, content, brief, turn, clone, applyWorld } from './lib.mjs';
const TOTAL = (quote) => ({ basis: 'total', quote, currency_quote: null });
const prose = 'Tam nods at his shelf. "Two copper for the loaf of bread. Three copper for the wedge of cheese."';
const offerDelta = { seq: 1, type: 'offer', seller: TAM, lines: [
    { what: 'loaf of bread', kind: 'goods', service: null, qty: 1, price_cp: 2, said: 'Two copper for the loaf of bread', phase: 'firm', condition: null, pricing: TOTAL('Two copper'), equipment: false },
    { what: 'wedge of cheese', kind: 'goods', service: null, qty: 1, price_cp: 3, said: 'Three copper for the wedge of cheese', phase: 'firm', condition: null, pricing: TOTAL('Three copper'), equipment: false }] };
const s = hall();
const m = 'I buy a loaf of bread for at most four copper and a wedge of cheese for at most six copper.';
const r = turn(s, m, [
    { seq: 1, type: 'buy', what: 'loaf of bread', from: TAM, qty: null, max_cp: 4, any_price: false, quote: 'I buy a loaf of bread for at most four copper', price_evidence: { basis: 'total', quote: 'four copper', currency_quote: null } },
    { seq: 2, type: 'buy', what: 'wedge of cheese', from: TAM, qty: null, max_cp: 6, any_price: false, quote: 'a wedge of cheese for at most six copper', price_evidence: { basis: 'total', quote: 'six copper', currency_quote: null } }]);
console.log(r.ctx.actions.join('\n'));
console.log('decisions:', s.decisions.filter(d => d.kind === 'purchase').map(d => `${d.id} ${d.what} max=${d.max_cp}`));
const w = applyWorld(clone(s), content, { scene: 'here', expected: {}, deltas: [offerDelta] }, { msg: 701, prose });
console.log(brief(w.events).join('\n'));
console.log('system:', w.system); console.log('corrections:', w.corrections);
console.log('purse', w.state.entities.pc.sheet.coin_cp, '| purchase decisions left:', w.state.decisions.filter(d => d.kind === 'purchase').map(d => `${d.id} ${d.what}`),
    '| holds', Object.values(w.state.objects).filter(o => o.holder?.entity === 'pc' && /bread|cheese/.test(o.name)).map(o => o.name));
console.log('rejected:', w.rejected);
console.log('--- counter-probe: the same reply reports the two prices as TWO offer deltas');
const two = [{ ...offerDelta, lines: [offerDelta.lines[0]] }, { ...offerDelta, seq: 2, lines: [offerDelta.lines[1]] }];
const w2 = applyWorld(clone(s), content, { scene: 'here', expected: {}, deltas: two }, { msg: 701, prose });
console.log(brief(w2.events, ['coin.changed', 'offer.created', 'offer.closed', 'object.created', 'decision.closed']).join('\n'));
console.log('system:', w2.system);
