// Suspicion: an NPC's offer / bid has no expiry: a price named once stays acceptable weeks later.
import { PLATES, ENC40, content, brief, turn, clone, applyWorld, applyEvent } from './lib.mjs';
const TOTAL = (quote) => ({ basis: 'total', quote, currency_quote: null });
const prose = 'The smith weighs a plate. "Fifty-six copper for all fourteen."';
const s0 = clone(PLATES.state), raw = clone(PLATES.raw);
const bid = raw.deltas.find((d) => d.type === 'bid');
Object.assign(bid, { lines: [{ object: ENC40, qty: 14 }], price_cp: 56, said: prose, phase: 'firm', condition: null, pricing: TOTAL('Fifty-six copper') });
raw.deltas = [bid]; raw.expected = {};
const s = applyWorld(s0, content, raw, { msg: 116, prose }).state;
const open = () => Object.values(s.offers).filter(o => o.status === 'open' && !o.canon).map(o => `${o.id} ${o.bid ? 'BID' : 'OFFER'} turn=${o.turn} ${o.lines.map(l => l.what + '@' + (l.price_cp ?? o.price_cp)).join(',')}`);
console.log('day', Math.floor(s.clock.minute / 1440), 'turn', s.turn, 'open:', open());
// 30 days and 200 turns later, by the product's own time event; he is at the smithy again with the smith
applyEvent(s, { t: 'time.advanced', d: { minutes: 30 * 1440, why: 'probe: thirty days pass' } });
s.turn += 200;
console.log('day', Math.floor(s.clock.minute / 1440), 'turn', s.turn, 'open:', open());
const id = Object.values(s.offers).find(o => o.bid && o.status === 'open').id;
const m = 'Deal. I sell you the fourteen plates.';
const r = turn(s, m, [{ seq: 1, type: 'offer.accept', offer: id, lines: null, qty: null, quote: m }]);
console.log(r.ctx.actions.join('\n')); console.log(brief(r.events, ['coin.changed', 'offer.closed']).join('\n'));
const old = Object.values(s.offers).find(o => !o.bid && o.status === 'open' && !o.canon);
if (old) {
    const m2 = 'I buy it.';
    const r2 = turn(s, m2, [{ seq: 1, type: 'offer.accept', offer: old.id, lines: null, qty: null, quote: m2 }]);
    console.log('older sell offer', old.id, JSON.stringify(old.lines.map(l => [l.what, l.price_cp, l.terms])), '\n ', r2.ctx.actions.join('\n'));
}
console.log('offers ever stored in this 49-turn save:', Object.keys(s.offers).length, '(none is ever deleted)');
