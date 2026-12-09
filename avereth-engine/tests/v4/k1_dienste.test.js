// Architekturtransformation, Korrekturrunde 1 (§13.10.4): K1-05 (GPT-P5-04) – eindeutige Dienstleistungserfüllung. Ein bezahlter
// Dienst bleibt geschuldet, bis eine Folge einer Antwort ihn gibt (trade.js claimsGiven, world.js bucht service.fulfilled).
// Geprüft wird, ob eine Übergabe, eine Führung oder eine Auskunft einem offenen Anspruch eindeutig zugeordnet wird: über den
// Anbieter, das Kopfwort und die Angebots- und Positionsreferenz des Anspruchs. Mehrdeutig bleibt offen.
// Alle Antworten SYNTHETIC (Zeilen- bzw. Deltaform wie tests/v4/arch5_gpt_p34.test.js GPT-P34-05), ohne Provider.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { resolveCommands } from '../../src/v4/commands.js';
import { guardCommands } from '../../src/v4/agency.js';
import { guardContext, buildCatalog } from '../../src/v4/catalog.js';
import { paidServices, claimsGiven } from '../../src/v4/trade.js';

const content = await loadProductContent();
const F138 = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch20_finance138.json.gz', import.meta.url)))).records[99];
const TAM = F138.commands[0].to;
const forge = (coin = 2000) => { const s = structuredClone(F138.state); s.entities.pc.sheet.gold = coin; s.turn += 1; return s; };
const svcWorld = (s, deltas, prose, msg = 700) => applyWorld(structuredClone(s), content, { scene: 'here', expected: {}, deltas }, { msg, prose });
const SV = (what, price_gold, said, qty = 1) => ({ what, kind: 'service', service: 'other', qty, price_gold, said, effect: null, teaches: null, equipment: false, phase: 'firm', condition: null, pricing: { basis: 'total', quote: said } });
const NEWTHING = (seq, name, holder, qty = 1) => ({ seq, type: 'object.new', name, kind: 'item', qty, unit: null, holder });
const TOPC = (seq, name, qty = 1) => ({ seq, type: 'object.move', object: { new: name }, qty, to: 'pc' });
const givenOf = (w) => w.events.filter((e) => e.t === 'service.fulfilled').map((e) => e.d);
const later = (s) => { s = structuredClone(s); s.turn += 1; return s; };

/** He asks (quote), the provider names the service at its price (prose), he accepts: the state with the claim owed. */
function paidTo(s, what, price, said, quote, { qty = 1, by = TAM } = {}) {
    s = structuredClone(s); s.turn += 1; s.last = { ...(s.last || {}), input: quote };
    const w = svcWorld(s, [{ seq: 1, type: 'offer', seller: by, lines: [SV(what, price, said, qty)] }], `"${said}."`);
    const o = Object.values(w.state.offers).filter((x) => x.status === 'open' && x.seller === by && !x.bid).at(-1);
    assert.ok(o, `${what}: ${w.system.join(' ')}`);
    const t = structuredClone(w.state); t.turn += 1;
    const g = guardCommands(quote, [{ seq: 1, type: 'offer.accept', offer: o.id, lines: [o.lines[0].id], qty: null, quote }], guardContext(t, content, buildCatalog(t, content, { known: true, c: true })));
    resolveCommands(t, content, g.kept, (e) => applyEvent(t, e), { c: true, msg: 701, text: quote });
    assert.equal(t.services.at(-1)?.offer, o.id, 'the claim is booked under its offer line');
    return t;
}
const WOLF = ['forging a dagger with a wolf-head pommel', 7, '7 gold and I forge you a dagger with a wolf-head pommel', 'Forge me a dagger with a wolf-head pommel.'];
const CREST = ['forging a dagger with his crest', 6, '6 gold and I forge you a dagger with your crest', 'And a dagger with my crest, too.'];
/** Two different works of one smith whose head word is the same (a dagger): the wolf-head one ordered first. */
const twoDaggers = () => paidTo(paidTo(forge(200), ...WOLF), ...CREST);

test('K1-05 Gegenprobe: eindeutig erfüllter Dienst – die Wolfskopf-Klinge gibt den Wolfskopf-Auftrag, der Wappendolch bleibt geschuldet', () => {
    const s = twoDaggers();
    const [wolf, crest] = paidServices(s, TAM);
    assert.deepEqual([wolf.line.what, crest.line.what], [WOLF[0], CREST[0]]);
    const w = svcWorld(later(s), [NEWTHING(1, 'dagger with a wolf-head pommel', TAM), TOPC(2, 'dagger with a wolf-head pommel')], 'Tam hands over the dagger with the wolf-head pommel.');
    assert.deepEqual(givenOf(w), [{ offer: wolf.offer, line: wolf.line.id }]);
    assert.deepEqual(paidServices(w.state, TAM).map((x) => x.line.what), [CREST[0]]);
});

test('K1-05 Gegenprobe: zwei verschiedene, ähnlich bezeichnete Maßanfertigungen – der Dolch mit Alarics Wappen gibt den Wappenauftrag, nicht den zuerst bestellten', () => {
    const s = twoDaggers();
    const [, crest] = paidServices(s, TAM);
    const w = svcWorld(later(s), [NEWTHING(1, 'dagger with Alaric\'s crest', TAM), TOPC(2, 'dagger with Alaric\'s crest')], 'Tam hands over the dagger with Alaric\'s crest.');
    assert.deepEqual(givenOf(w), [{ offer: crest.offer, line: crest.line.id }]);
    assert.deepEqual(paidServices(w.state, TAM).map((x) => x.line.what), [WOLF[0]]);
});

test('K1-05 rot→grün: gleich gute Zuordnung zu zwei verschiedenen Aufträgen – ein "crested dagger" gibt keinen (beide bleiben offen), statt den zuerst bestellten', () => {
    const s = twoDaggers();
    const w = svcWorld(later(s), [NEWTHING(1, 'crested dagger', TAM), TOPC(2, 'crested dagger')], 'Tam hands over the dagger with Alaric\'s crest.');
    // until K1: the wolf-head order – both claims share one key word ("dagger"; "crested" is no "crest"), the first ordered won
    assert.deepEqual(givenOf(w), []);
    assert.deepEqual(paidServices(w.state, TAM).map((x) => x.line.what), [WOLF[0], CREST[0]]);
});

test('K1-05 rot→grün: mehrdeutige Zuordnung – ein schlichter Dolch gibt keinen der beiden Aufträge (beide bleiben offen)', () => {
    const s = twoDaggers();
    const w = svcWorld(later(s), [NEWTHING(1, 'dagger', TAM), TOPC(2, 'dagger')], 'Tam hands over a dagger.');
    // until K1: the first ordered (wolf-head) – an arbitrary pick between two different works
    assert.deepEqual(givenOf(w), []);
    assert.equal(paidServices(w.state, TAM).length, 2);
    assert.ok(w.state.objects && Object.values(w.state.objects).some((o) => o.name === 'dagger' && o.holder?.entity === 'pc'), 'the dagger itself is his (the handover stands)');
});

test('K1-05 Gegenprobe: zwei identische Ansprüche – ein Stück gibt einen, das nächste den anderen (wie GPT-P34-05)', () => {
    const s = paidTo(paidTo(forge(200), ...CREST), CREST[0], 6, '6 gold for another dagger with your crest', 'Forge me another dagger with my crest.');
    const claims = paidServices(s, TAM);
    assert.equal(claims.length, 2);
    const one = svcWorld(later(s), [NEWTHING(1, 'crested dagger', TAM), TOPC(2, 'crested dagger')], 'Tam hands over a crested dagger.');
    assert.deepEqual(givenOf(one), [{ offer: claims[0].offer, line: claims[0].line.id }]);
});

test('K1-05 Gegenprobe: Teillieferung – das erste von zwei Stücken einer Position ist ein Teil', () => {
    const pair = paidTo(forge(200), 'forging two daggers with his crest', 12, '12 gold for two daggers with your crest', 'I pay for the two daggers.', { qty: 2 });
    const first = svcWorld(later(pair), [NEWTHING(1, 'crested dagger', TAM), TOPC(2, 'crested dagger')], 'Tam hands over the first of the two crested daggers.');
    assert.deepEqual(givenOf(first), [{ offer: pair.services.at(-1).offer, line: pair.services.at(-1).line, units: 1 }]);
});

test('K1-05 Gegenprobe: ein gewöhnlicher Gegenstand, der nur einen Teil der Leistungsbezeichnung trägt (eine Scheide), gibt die Klinge nicht', () => {
    const s = twoDaggers();
    const w = svcWorld(later(s), [NEWTHING(1, 'dagger sheath', TAM), TOPC(2, 'dagger sheath')], 'Tam hands over a plain dagger sheath.');
    assert.deepEqual(givenOf(w), []);
});

test('K1-05 Gegenprobe: Führung und Auskunft durch den falschen Anbieter geben nichts', () => {
    const info = paidTo(forge(200), 'telling him where the smugglers hide', 3, '3 gold and I tell you where the smugglers hide', 'I pay you to tell me.');
    const other = Object.keys(info.entities).find((id) => id !== 'pc' && id !== TAM && info.entities[id].kind === 'npc');
    assert.ok(other, 'someone else is known');
    const told = svcWorld(later(info), [{ seq: 1, type: 'learn', from: other, who: 'pc', s: 'the smugglers', p: 'hide at', o: 'the old quarry', how: 'told' }], 'Someone else says the smugglers hide at the old quarry.');
    assert.deepEqual(givenOf(told), [], 'another\'s answer is no answer he paid Tam for');
    const guide = paidTo(forge(200), 'guiding him to the old mill', 5, '5 gold and I take you to the old mill', 'I hire you to guide me to the old mill.');
    const before = later(guide), after = structuredClone(before);
    after.places['loc.k1.mill'] = { id: 'loc.k1.mill', name: 'the old mill', kind: 'site', parent: before.places[before.scene.at]?.parent ?? null };
    after.scene.at = 'loc.k1.mill';
    after.scene.present = ['pc', other];
    assert.deepEqual(claimsGiven(before, after, [{ t: 'scene.moved', d: { at: 'loc.k1.mill' } }]), [], 'led there by another, without Tam');
});
