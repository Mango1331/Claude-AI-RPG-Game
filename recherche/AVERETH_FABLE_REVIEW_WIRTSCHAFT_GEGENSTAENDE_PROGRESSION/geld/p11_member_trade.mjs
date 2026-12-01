// Suspicion: a companion's purse IS tracked (sheet.coin_cp; coin.gift from a member is refused as party_custody), but a
// bid or an offer of the same companion books only Alaric's side: coin appears / disappears.
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib';
import { ROOT, imp, content, applyWorld, brief, clone, turn } from './lib.mjs';
const { foldChat } = await imp('src/host.js');
const chat = gunzipSync(fs.readFileSync(`${ROOT}/tests/v4/fixtures/user22_277.jsonl.gz`)).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const DOLE = 'npc.dole';
let end = null, st = null;
for (let i = 2; i <= chat.length; i++) { const f = foldChat(chat, i); const s = f.state; if (s?.party?.members?.[DOLE] && s.party.members[DOLE].mode !== 'left' && s.scene.present.includes(DOLE) && s.entities[DOLE]?.sheet && !s.encounter && !f.failures.length) { end = i; st = s; } }
if (!st) { console.log('no fold point with Dole as present member'); process.exit(0); }
const s0 = clone(st);
console.log('fold end', end, 'turn', s0.turn, 'at', s0.scene.at, '| member', JSON.stringify(s0.party.members[DOLE]).slice(0, 120));
console.log('Dole purse', s0.entities[DOLE].sheet.coin_cp, '| Alaric purse', s0.entities.pc.sheet.coin_cp);
const mine = Object.values(s0.objects).filter(o => o.holder?.entity === 'pc' && !(o.for_quests || []).length && o.id !== 'obj.guild_plate');
console.log('Alaric holds', mine.map(o => `${o.id}:${o.name}x${o.qty ?? 1}`).slice(0, 8));
const total = (s) => s.entities.pc.sheet.coin_cp + s.entities[DOLE].sheet.coin_cp;
const TOTAL = (quote) => ({ basis: 'total', quote, currency_quote: null });
const o = mine[0];
// A: Dole bids for a thing of Alaric's, Alaric accepts with a command
{
    const prose = `Dole turns it over in his hands. "Twenty copper for the ${o.name}."`;
    const s = clone(s0);
    s.last = { ...(s.last || {}), outcome: { ...(s.last?.outcome || {}), c: true, auth: { ...(s.last?.outcome?.auth || {}), c: true }, resolutions: [], booked: {} } };
    const w = applyWorld(s, content, { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'bid', buyer: DOLE, lines: [{ object: o.id, qty: o.qty ?? 1 }], price_cp: 20, said: `Twenty copper for the ${o.name}`, phase: 'firm', condition: null, pricing: TOTAL('Twenty copper') }] }, { msg: 900, prose });
    console.log('--- A bid of the companion:', brief(w.events, ['offer.created', 'delta.rejected']).join(' | '));
    const s2 = w.state; s2.turn += 1;
    const id = Object.values(s2.offers).find(x => x.bid && x.status === 'open')?.id;
    if (id) {
        const before = total(s2);
        const r = turn(s2, 'Deal.', [{ seq: 1, type: 'offer.accept', offer: id, lines: null, qty: null, quote: 'Deal.' }]);
        console.log(r.ctx.actions.join('\n')); console.log(brief(r.events, ['coin.changed', 'object.moved', 'transaction.completed']).join('\n'));
        console.log('Alaric', s2.entities.pc.sheet.coin_cp, 'Dole', s2.entities[DOLE].sheet.coin_cp, '| coin of both together', before, '->', total(s2));
    }
}
// B: Dole offers a thing, Alaric buys
{
    const prose = 'Dole holds out his spare whetstone. "Five copper for the whetstone."';
    const s = clone(s0);
    s.last = { ...(s.last || {}), outcome: { ...(s.last?.outcome || {}), c: true, auth: { ...(s.last?.outcome?.auth || {}), c: true }, resolutions: [], booked: {} } };
    const w = applyWorld(s, content, { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'offer', seller: DOLE, lines: [{ what: 'whetstone', kind: 'goods', service: null, qty: 1, price_cp: 5, said: 'Five copper for the whetstone', phase: 'firm', condition: null, pricing: TOTAL('Five copper'), equipment: false }] }] }, { msg: 900, prose });
    console.log('--- B offer of the companion:', brief(w.events, ['offer.created', 'delta.rejected']).join(' | '));
    const s2 = w.state; s2.turn += 1;
    const id = Object.values(s2.offers).find(x => !x.bid && x.status === 'open' && x.seller === DOLE)?.id;
    if (id) {
        const before = total(s2);
        const r = turn(s2, 'Deal.', [{ seq: 1, type: 'offer.accept', offer: id, lines: null, qty: null, quote: 'Deal.' }]);
        console.log(r.ctx.actions.join('\n')); console.log(brief(r.events, ['coin.changed', 'object.created', 'transaction.completed']).join('\n'));
        console.log('Alaric', s2.entities.pc.sheet.coin_cp, 'Dole', s2.entities[DOLE].sheet.coin_cp, '| coin of both together', before, '->', total(s2));
    }
}
// C: counter-probe, the same companion GIVES coin
{
    const prose = 'Dole presses five copper into his hand.';
    const s = clone(s0);
    const w = applyWorld(s, content, { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'coin.gift', from: DOLE, cp: 5, why: 'thanks', said: prose, repeat_of: null, phase: 'transferred', relation: 'independent', money: { quote: 'five copper', currency_quote: null } }] }, { msg: 900, prose });
    console.log('--- C gift of the companion:', brief(w.events, ['coin.changed', 'delta.rejected']).join(' | '));
}
