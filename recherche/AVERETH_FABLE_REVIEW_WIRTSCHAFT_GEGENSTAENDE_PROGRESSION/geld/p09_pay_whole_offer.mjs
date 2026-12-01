// Suspicion (commands.js pay -> "an open offer of the one he pays: paying it is accepting it", lines: null): a bare
// "I pay the smith" accepts EVERY line of the smith's open price list.
import { PLATES, content, brief, turn, clone } from './lib.mjs';
const SMITH = 'npc.npcsmith';
const PAY = (quote, more = {}) => ({ seq: 1, type: 'pay', to: SMITH, amount_cp: null, for: null, quote, money: null, recipient_quote: null, ...more });
for (const [m, c] of [
    ['I pay the smith.', PAY('I pay the smith.')],
    ['Good. I pay him.', PAY('I pay him.')],
    ['I pay the smith for the common longsword.', PAY('I pay the smith for the common longsword.', { for: 'the common longsword' })],   // counter-probe: goods named
    ['Deal, I\'ll take it.', { seq: 1, type: 'offer.accept', offer: 'offer.t104.6', lines: null, qty: null, quote: 'Deal, I\'ll take it.' }], // a planner that copies no line ids
]) {
    const s = clone(PLATES.state); s.turn += 1;
    s.entities.pc.sheet.coin_cp = 1000;
    const r = turn(s, m, [c]);
    console.log(JSON.stringify(m)); console.log('  ' + r.ctx.actions.join('\n  ').slice(0, 330));
    console.log('  ' + brief(r.events, ['coin.changed', 'object.created']).join('\n  '), '| guard dropped', r.dropped.map(x => x.rule));
}
