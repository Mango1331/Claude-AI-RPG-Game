// Same input (a planner limit his words do not carry), two rules: without an open offer the number is dropped ("no limit",
// commands.js provenNumber); with an open offer the raw number is passed on and blocks (buy -> offer.accept -> acceptanceWhy).
import { hall, TAM, content, world, brief, turn, next } from './lib.mjs';
const TOTAL = (quote) => ({ basis: 'total', quote, currency_quote: null });
const prose = 'Tam sets a flask on the crate. "A flask of lamp oil. Three copper."';
const offerDelta = { seq: 1, type: 'offer', seller: TAM, lines: [{ what: 'flask of lamp oil', kind: 'goods', service: null, qty: 1, price_cp: 3, said: 'A flask of lamp oil. Three copper', phase: 'firm', condition: null, pricing: TOTAL('Three copper'), equipment: false }] };
const m = 'I buy the flask of lamp oil.';
const BUY = { seq: 1, type: 'buy', what: 'flask of lamp oil', from: TAM, qty: null, max_cp: 2, any_price: false, quote: m, price_evidence: null };
{
    const s = hall();
    const r = turn(s, m, [BUY]);
    console.log('no open offer :', r.ctx.actions[0], '| stored limit:', s.decisions.find(d => d.kind === 'purchase')?.max_cp, '| guard dropped', r.dropped.map(x => x.rule));
}
{
    const s = next(world(hall(), [offerDelta], prose).state);
    const r = turn(s, m, [BUY]);
    console.log('open offer 3cp:', r.ctx.actions[0], '| coin', brief(r.events, ['coin.changed']).join(''), '| guard dropped', r.dropped.map(x => x.rule));
}
