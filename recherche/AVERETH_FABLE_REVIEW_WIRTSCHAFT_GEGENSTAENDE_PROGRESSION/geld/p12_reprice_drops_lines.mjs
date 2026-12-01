// Suspicion (world.js:4051-4053): a new price for ONE article closes the seller's whole open offer ("repriced"); the other
// lines of that offer are gone although the seller never withdrew them. Same root: one offer = one closable unit.
import { hall, TAM, content, world, brief, turn, next, imp } from './lib.mjs';
const { tradeDraft, localOffers } = await imp('src/trade_input.js');
const TOTAL = (quote) => ({ basis: 'total', quote, currency_quote: null });
const L = (what, cp, said, quote) => ({ what, kind: 'goods', service: null, qty: 1, price_cp: cp, said, phase: 'firm', condition: null, pricing: TOTAL(quote), equipment: false });
const p1 = 'Tam nods at his shelf. "Two copper for the loaf of bread. Three copper for the wedge of cheese. Four copper for the jar of honey."';
const s1 = next(world(hall(), [{ seq: 1, type: 'offer', seller: TAM, lines: [L('loaf of bread', 2, 'Two copper for the loaf of bread', 'Two copper'), L('wedge of cheese', 3, 'Three copper for the wedge of cheese', 'Three copper'), L('jar of honey', 4, 'Four copper for the jar of honey', 'Four copper')] }], p1).state);
const list = (s) => localOffers(s, TAM).map(o => `${o.id}: ${o.lines.map(l => `${l.what}@${l.price_cp}`).join(', ')}`);
console.log('after reply 1, open:', list(s1));
console.log('=== A: he haggles; reply 2: "One copper for the loaf of bread, it is yesterday\'s."');
{
    const p2 = 'Tam shrugs. "One copper for the loaf of bread, it is yesterday\'s."';
    const w = world(s1, [{ seq: 1, type: 'offer', seller: TAM, lines: [L('loaf of bread', 1, 'One copper for the loaf of bread', 'One copper')] }], p2, 702);
    console.log(brief(w.events, ['offer.created', 'offer.closed']).join('\n'));
    console.log('open now:', list(w.state));
    const s = next(w.state);
    const m = 'I buy the wedge of cheese.';
    const r = turn(s, m, [{ seq: 1, type: 'buy', what: 'wedge of cheese', from: TAM, qty: null, max_cp: null, any_price: false, quote: m, price_evidence: null }]);
    console.log(JSON.stringify(m), '->', r.ctx.actions.join(' | '));
}
console.log('=== B: HUD: he buys ONE position (bread) of the three');
{
    const s = next(world(hall(), [{ seq: 1, type: 'offer', seller: TAM, lines: [L('loaf of bread', 2, 'Two copper for the loaf of bread', 'Two copper'), L('wedge of cheese', 3, 'Three copper for the wedge of cheese', 'Three copper'), L('jar of honey', 4, 'Four copper for the jar of honey', 'Four copper')] }], p1).state);
    const id = localOffers(s, TAM)[0].id;
    const d = tradeDraft(s, content, { kind: 'trade.accept', party: TAM, offer: id, rows: [{ id: 'l1', units: 1 }] });
    console.log('draft:', d.ok, d.label);
    const r = turn(s, d.label, [{ seq: 1, type: 'offer.accept', offer: id, lines: ['l1'], quote: undefined, hudTrade: d.selection }]);
    console.log(r.ctx.actions.join(' | ')); console.log(brief(r.events, ['coin.changed', 'offer.closed']).join('\n'));
    console.log('trade panel offers of Tam afterwards:', list(s));
}
