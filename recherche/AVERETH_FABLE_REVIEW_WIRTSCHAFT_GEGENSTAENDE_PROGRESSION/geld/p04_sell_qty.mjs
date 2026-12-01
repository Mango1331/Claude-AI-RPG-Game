// Suspicion (commands.js sell, `whole`): a pronoun in his words ("them", "all") accepts the WHOLE bid although the command names a number.
import { PLATES, ENC40, content, brief, turn, next, clone, applyWorld } from './lib.mjs';
const TOTAL = (quote) => ({ basis: 'total', quote, currency_quote: null });
function withBid() {
    const prose = 'The smith weighs a plate. "Fifty-six copper for all fourteen."';
    const s = clone(PLATES.state), raw = clone(PLATES.raw);
    const bid = raw.deltas.find((d) => d.type === 'bid');
    Object.assign(bid, { lines: [{ object: ENC40, qty: 14 }], price_cp: 56, said: prose, phase: 'firm', condition: null, pricing: TOTAL('Fifty-six copper') });
    raw.deltas = [bid]; raw.expected = {};
    const r = applyWorld(s, content, raw, { msg: 116, prose });
    return next(r.state);
}
const SMITH = 'npc.npcsmith';
for (const [m, qty] of [
    ['I sell two of them to the smith and keep the rest.', 2],
    ['I sell him two plates. I need them gone.', 2],
    ['I sell the smith all the plates.', null],
    ['I sell the smith two plates.', 2], // counter-probe: no pronoun
]) {
    const s = withBid();
    const bid = Object.values(s.offers).find(o => o.bid && o.status === 'open');
    const before = s.entities.pc.sheet.coin_cp;
    const r = turn(s, m, [{ seq: 1, type: 'sell', object: ENC40, to: SMITH, qty, min_cp: null, quote: m, price_evidence: null }]);
    console.log(`"${m}" (command qty=${qty}; open bid ${bid.price_cp} cp for ${bid.lines[0].qty})`);
    console.log('  ' + r.ctx.actions.join('\n  '));
    console.log('  ' + brief(r.events, ['coin.changed', 'object.moved', 'offer.closed', 'decision.opened']).join('\n  '));
    console.log('  purse', before, '->', s.entities.pc.sheet.coin_cp, '| plates left with him:', s.objects[ENC40].holder?.entity === 'pc' ? s.objects[ENC40].qty : 0, '| guard dropped:', r.dropped.map(x => x.rule));
}
