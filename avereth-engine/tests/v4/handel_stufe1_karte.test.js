// Auftrag 15 (GPT-HU-01): eine mit "#pay" bezahlte Karte (Kauf, Verkauf) gehört in denselben Doppelbuchungsschutz wie der
// lokal quittierte Handel (Handel Stufe 1.7, trade_local): ihr Eintrag behält, was sie buchte (grants, gone, coin); die nächste
// erzählte Antwort darf die Übergabe erzählen, bucht sie aber nicht noch einmal (engine_booked). Kein zweiter Schutz: derselbe
// Leser (untoldTrade, untoldOf), dieselbe Firewall. Gegenproben: eine echte zusätzliche Gabe bleibt eine Gabe; Edit und Neuladen
// falten gleich. Die Extractor-Antworten sind geskriptet (kein Anbieter).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec, lastToldIndex, bookedSince, lastReplyIndex, tradeSinceBlock } from '../../src/host.js';
import { processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { untoldTrade } from '../../src/v4/counter.js';
import { validateState } from '../../src/validate.js';
import { campaign, say, walk, inject } from './patch8_lib.js';

const content = await loadProductContent();
const coin = (g) => g.state().entities.pc.sheet.gold;
const idOf = (g, name) => Object.keys(g.state().entities).find((id) => g.state().entities[id].name === name);
const openLines = (g, seller) => Object.values(g.state().offers).filter((o) => o.status === 'open' && !o.bid && o.seller === seller)
    .flatMap((o) => o.lines.map((l) => ({ offer: o.id, ...l })));
const daggers = (g) => Object.values(g.state().objects).filter((o) => o.holder?.entity === 'pc' && /dagger/i.test(o.name));
const PERSON = (ref, name, role) => ({ seq: 1, type: 'person.new', ref, name, role, desc: [role], present: true, relevant: true, threat: false, at: null, band: 'SHORT' });
const GEAR = (what, price_gold, said, base, quality) => ({ what, kind: 'goods', service: null, qty: 1, price_gold, said, effect: null, teaches: null, equipment: true, base, quality,
    phase: 'firm', condition: null, pricing: { basis: 'total', quote: said } });

/** GPT-Gegenprobe: Brann nennt 15 Gold für den feinen Dolch (Engine-Preis höher), "I buy the fine dagger" zeigt die Karte, #pay bezahlt sie. */
async function paidDagger() {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    inject(g, [{ t: 'coin.changed', d: { id: 'pc', value: 500, delta: 500 - coin(g), why: 'test precondition' } }]);
    await walk(g, 'loc.alderwatch', { text: '*i walk to the smithy*', at: { new: { name: "Brann's Forge", kind: 'site', parent: 'loc.alderwatch' } },
        deltas: [PERSON('smith', 'Brann', 'blacksmith'), { seq: 2, type: 'offer', seller: 'smith', lines: [GEAR('fine dagger', 15, 'Fine dagger, 15 gold', 'dagger', 'fine')] }],
        prose: 'Brann lays a dagger on the anvil. "Fine dagger, 15 gold."' });
    const smith = idOf(g, 'Brann');
    const line = openLines(g, smith).find((l) => /dagger/.test(l.what));
    await say(g, 'I buy the fine dagger.', { type: 'offer.accept', offer: line.offer, lines: [line.id], qty: null, quote: 'I buy the fine dagger.' });
    const card = g.state().decisions.find((d) => d.kind === 'payment' && d.route === 'offer' && d.status !== 'closed');
    await g.reply('Brann waits, the dagger between them.', { expected: { 1: {} }, deltas: [] });
    const before = coin(g);
    await say(g, `#pay ${card.id}`);
    const pay = rec(g.chat.findLast((m) => m.is_user));
    assert.equal(coin(g), before - line.price_gold, 'paid once at the engine price');
    assert.equal(daggers(g).length, 1);
    return { g, smith, line, card, pay, dagger: daggers(g)[0] };
}

/** The next told turn: "I thank Brann", the narrator tells the handover, the extractor answers `lines`. */
async function thankedAndTold(g, lines) {
    await say(g, 'I thank Brann.');
    g.chat.push({ is_user: false, is_system: false, mes: 'Brann hands Alaric the fine dagger, hilt first, and nods his thanks.', extra: {} });
    const id = g.chat.length - 1;
    assert.equal(processReplyAny(g.chat, id, content, {}).extract, true);
    let request = '';
    await runExtraction(g.chat, id, content, async ({ messages, purpose }) => {
        if (!purpose.startsWith('extract')) return null;
        request = messages.map((m) => m.content).join('\n');
        return lines.join('\n');
    });
    return { id, request, rejected: (rec(g.chat[id]).rejected || []).map((r) => r.rule ?? r.reason ?? r.code) };
}
const reloaded = (g) => {
    const again = foldChat(structuredClone(g.chat)).state;
    assert.deepEqual(again, g.state());
    assert.deepEqual(validateState(again, content), []);
};

test('GPT-HU-01: a purchase card paid by #pay keeps what it booked with its record (trade_local: grant, coin), as a local trade does', async () => {
    const { g, smith, line, pay, dagger } = await paidDagger();
    assert.deepEqual(pay.trade_local?.grants.map((x) => [x.id, x.name, x.qty, x.holder.entity]), [[dagger.id, dagger.name, 1, 'pc']]);
    assert.deepEqual(pay.trade_local.coin.map((c) => [c.delta, c.with]), [[-line.price_gold, smith]]);
    const u = g.chat.length;
    assert.deepEqual(untoldTrade(g.chat, lastToldIndex(g.chat, u), u, rec).grants.map((x) => x.id), [dagger.id]);
    // the narrator hears the paid card once, as before (paidCardFacts); the receipt block of clicks adds no second line
    g.chat.push({ is_user: true, mes: 'I thank Brann.', extra: {} });
    const v = g.chat.length - 1;
    assert.equal(tradeSinceBlock(g.chat, lastToldIndex(g.chat, v), v), '');
    assert.deepEqual(bookedSince(g.chat, lastReplyIndex(g.chat, v), v, foldChat(g.chat).state), []);
    g.chat.pop();
    reloaded(g);
});

test('GPT-HU-01: the told handover of the paid dagger books no second dagger (the smith\'s dagger with same_as on the paid id, moved to him)', async () => {
    const { g, smith, dagger } = await paidDagger();
    const { request, rejected } = await thankedAndTold(g, [
        `{"type":"object","ref":"dagger","name":"fine dagger","kind":"item","qty":1,"holder":"${smith}","same_as":"${dagger.id}"}`,
        '{"type":"object_moved","object":"dagger","to":"pc","qty":1}',
    ]);
    assert.deepEqual(daggers(g).map((x) => x.id), [dagger.id], 'still the one paid dagger');
    assert.match(request, new RegExp(`IN A LOCAL TRADE SINCE THE LAST REPLY[^\\n]*fine F-Rank dagger \\(${dagger.id.replace(/\./g, '\\.')}\\)`, 'i'));
    assert.ok(rejected.includes('engine_booked'), JSON.stringify(rec(g.chat.at(-1)).rejected));
    reloaded(g);
});

test('GPT-HU-01 (Gegenprobe): a real additional gift in the same reply stays a gift', async () => {
    const { g, smith, dagger } = await paidDagger();
    await thankedAndTold(g, [
        `{"type":"object","ref":"stone","name":"whetstone","kind":"item","qty":1,"holder":"${smith}"}`,
        '{"type":"object_moved","object":"stone","to":"pc","qty":1}',
    ]);
    assert.deepEqual(daggers(g).map((x) => x.id), [dagger.id]);
    assert.equal(Object.values(g.state().objects).filter((o) => o.holder?.entity === 'pc' && /whetstone/i.test(o.name)).length, 1, 'the whetstone is his');
    reloaded(g);
});
