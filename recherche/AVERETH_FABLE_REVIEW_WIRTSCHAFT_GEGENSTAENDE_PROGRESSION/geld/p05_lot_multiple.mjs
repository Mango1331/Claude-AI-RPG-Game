// Suspicion: the text path (offer.accept / buy with qty) multiplies an NPC lot without limit; the HUD path (tradeDraft ->
// purchaseQuantityLimit) caps the same line at the offered lot. Same operation, two rules.
import { hall, TAM, content, world, brief, turn, next, trade, imp } from './lib.mjs';
const { tradeDraft } = await imp('src/trade_input.js');
const TOTAL = (quote) => ({ basis: 'total', quote, currency_quote: null });
const prose = 'Tam sets a single flask on the crate. "My last flask of lamp oil. Three copper."';
const offerDelta = { seq: 1, type: 'offer', seller: TAM, lines: [
    { what: 'flask of lamp oil', kind: 'goods', service: null, qty: 1, price_cp: 3, said: 'My last flask of lamp oil. Three copper', phase: 'firm', condition: null, pricing: TOTAL('Three copper'), equipment: false }] };
const base = () => next(world(hall(), [offerDelta], prose).state);
{
    const s = base();
    const o = Object.values(s.offers).at(-1);
    console.log('offer', o.id, o.lines.map(l => `${l.id} ${l.what} x${l.qty} @${l.price_cp} object=${l.object ?? '-'}`));
    console.log('HUD limit for l1 (purchaseQuantityLimit):', trade.purchaseQuantityLimit(s, o, o.lines[0]));
    const d = tradeDraft(s, content, { kind: 'trade.accept', party: TAM, offer: o.id, rows: [{ id: 'l1', units: 10 }] });
    console.log('HUD draft for 10 units:', JSON.stringify(d));
    const m = 'I buy ten flasks of lamp oil from Tam.';
    const r = turn(s, m, [{ seq: 1, type: 'buy', what: 'flask of lamp oil', from: TAM, qty: 10, max_cp: null, any_price: false, quote: m, price_evidence: null }]);
    console.log('TEXT path:', r.ctx.actions.join('\n'));
    console.log(brief(r.events, ['coin.changed', 'object.created', 'offer.closed', 'transaction.completed']).join('\n'));
}
