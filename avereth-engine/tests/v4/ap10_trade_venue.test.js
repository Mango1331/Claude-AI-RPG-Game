// AP-10 Händler nach Rolle und Dienstfunktion (Abschließende Problemliste .298; N-01, User30 .288 T88 "Hart & Hide — Buyer
// of Beast Parts"): ein Aufkäufer in einem Gebäude seiner Siedlung bekommt die Ankaufquote der Theke, auch ohne Ladenwort im
// Ortsnamen; ebenso ein Atlas-Dienst einer Ware (Schmiede, Markt). Ohne Handelsrolle, unterwegs oder im Wirtshaus bleibt die
// Theke zu. Node-Hostpfad, ohne Modell.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, walk, inject } from './patch8_lib.js';
import { counterOffers } from '../../src/trade_input.js';

const content = await loadProductContent();
const PERSON = (ref, role, desc) => ({ seq: 1, type: 'person.new', ref, name: null, role, desc: [desc], present: true, relevant: true, threat: false, at: null, band: 'SHORT' });
const PELT = { id: 'obj.loot.wolf.pelt.f', name: 'F-Rank Wolf Pelt', kind: 'resource', stack: true, qty: 3, unit: null, holder: { entity: 'pc' },
    source: { turn: 1, how: 'loot', encounter: 'enc.t1' }, rank: 'F', level: 1, material: 'pelt', species: 'Wolf', anchor: 'wolf', value_gold: 8, marks: [], for_quests: [] };
const bidOf = (g, id) => counterOffers(g.state(), content, id).find((o) => o.bid) || null;

async function at(name, role, desc, road = false) {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    inject(g, [{ t: 'object.created', d: { object: PELT } }]);
    if (road) {
        // Ein Ort an der Straße außerhalb jeder Siedlung (Kind des Reichs), direkt gebucht wie in AP-07.
        const realm = g.state().places['loc.alderwatch'].realm, id = `${realm}.vale_road_bend`;
        inject(g, [{ t: 'place.created', d: { place: { id, name, kind: 'site', parent: realm, realm, tags: [], by: 'reply' } } },
            { t: 'scene.moved', d: { at: id, location: null, place: name, reset_present: true } }]);
        assert.equal(g.state().scene.at, id);
        await g.reply(`A pedlar waits at ${name}.`, { expected: {}, deltas: [PERSON('keeper', role, desc)] });
    } else await walk(g, 'loc.alderwatch', { text: `*i walk to ${name}*`, at: { new: { name, kind: 'site', parent: 'loc.alderwatch' } }, deltas: [PERSON('keeper', role, desc)], prose: `He reaches ${name}.` });
    const id = g.state().scene.present.find((x) => x !== 'pc');
    assert.ok(id, 'the person is here');
    return { g, id };
}

test('AP-10 T88: a monster-parts buyer at premises without a shop word gives the counter\'s bid for his parts', async () => {
    const { g, id } = await at('Hart & Hide', 'monster-parts buyer', 'broad woman with leather apron');
    const bid = bidOf(g, id);
    assert.ok(bid, 'an engine bid');
    assert.deepEqual(bid.lines.map((l) => [l.object, l.qty]), [[PELT.id, 3]]);
    assert.ok(bid.price_gold > 0);
});

test('AP-10 counterexamples: no trade role, or an innkeeper, gets no counter; the role does not open a counter out on the road', async () => {
    const idle = await at('The Crooked Lintel', 'old woman', 'old woman knitting');
    assert.equal(bidOf(idle.g, idle.id), null, 'no trade by role');
    const inn = await at('The Leaning Post', 'innkeeper', 'thin innkeeper');
    assert.equal(bidOf(inn.g, inn.id), null, 'an innkeeper buys no parts');
    const road = await at('a bend of the vale road', 'monster-parts buyer', 'a pedlar with a cart of hides', true);
    assert.equal(road.g.state().places[road.g.state().scene.at].parent, road.g.state().places['loc.alderwatch'].realm, 'the bend lies outside any settlement');
    assert.equal(bidOf(road.g, road.id), null, 'outside a settlement his role opens no counter');
});
