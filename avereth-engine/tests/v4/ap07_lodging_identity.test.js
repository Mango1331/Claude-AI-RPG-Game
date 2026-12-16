// AP-07 Unterkunft und Personenidentität (Abschließende Problemliste .298; N-02/B-03, User30 .288 msg 62/64/68): sein Zimmer
// bei gebuchter Unterkunft ist das Gasthaus, kein neuer Ort der Stadt; der Wirt wird dort wiedererkannt. Zwei Wirte in zwei
// Gasthäusern bleiben zwei Personen. Node-Hostpfad mit Mock-Planer und Mock-Extractor, ohne Modell.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk, GO } from './patch8_lib.js';

const content = await loadProductContent();
const KEEPER = (ref, desc) => ({ seq: 1, type: 'person.new', ref, name: null, role: 'innkeeper', desc: [desc], present: true, relevant: true, threat: false, at: null, band: 'SHORT' });
const ROOM = (seller) => ({ seq: 2, type: 'offer', seller, lines: [{ what: 'a room for the night', kind: 'service', service: 'lodging', qty: 1, price_gold: 4, said: '4 gold a night' }] });
const innkeepers = (g) => Object.values(g.state().entities).filter((e) => e.kind === 'npc' && (e.descriptors || []).some((d) => /innkeeper/.test(d)));
const roomOffer = (g) => Object.values(g.state().offers).find((o) => o.status === 'open' && o.lines.some((l) => l.service === 'lodging'));

async function lodged() {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    await walk(g, 'loc.alderwatch', { text: '*i walk into town to the inn*', at: { new: { name: 'The Dented Kettle', kind: 'site', parent: 'loc.alderwatch' } },
        deltas: [KEEPER('keeper', 'stout innkeeper'), ROOM('keeper')], prose: 'He goes. "A room is 4 gold a night," the innkeeper says.' });
    const inn = g.state().scene.at;
    await say(g, 'I pay for the room.', { type: 'offer.accept', offer: roomOffer(g).id, lines: ['l1'], qty: null, quote: 'I pay for the room' });
    await g.reply('He pays; the innkeeper hands him a key.', { expected: {}, deltas: [] });
    assert.equal(g.state().lodging?.at, inn, 'the lodging is booked at the inn');
    await say(g, 'I step out into the street.', GO('loc.alderwatch', 'I step out into the street'));
    await g.reply('He steps out.', { expected: { 1: { arrived: true, at: 'loc.alderwatch', with: null } }, deltas: [] });
    assert.equal(g.state().scene.at, 'loc.alderwatch');
    return { g, inn };
}

test('AP-07 N-02: "my room" while he lodges in town is the inn he lodges at, not a new place of the town', async () => {
    const { g, inn } = await lodged();
    const places = Object.keys(g.state().places).length;
    await say(g, 'I go up to my room.', { type: 'go', to: { new: 'my room' }, quote: 'I go up to my room' });
    await g.reply('He climbs the stairs of the Dented Kettle to his room.', { expected: { 1: { arrived: true, at: null, with: null } }, deltas: [] });
    assert.equal(g.state().scene.at, inn);
    assert.ok(!Object.values(g.state().places).some((p) => /my room/i.test(p.name)), 'no place "my room"');
    assert.equal(Object.keys(g.state().places).length, places);
    // B-03: the innkeeper the reply names by role there is the one he met
    await say(g, 'I ask the innkeeper for some bread.', { type: 'talk', to: null, quote: 'I ask the innkeeper for some bread' });
    await g.reply('The innkeeper nods.', { expected: {}, deltas: [{ seq: 1, type: 'person', ref: 'the innkeeper', id: null, name: null, role: 'innkeeper', desc: null, here: true, away: null, home: null, home_change: null, armed: null, individual_rank: null, threat: false, relevant: true, unseen: false }] });
    assert.equal(innkeepers(g).length, 1, innkeepers(g).map((e) => e.id).join(', '));
});

test('AP-07 negatives: no lodging means no room of his; two innkeepers of two inns stay two people', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    await walk(g, 'loc.alderwatch', { text: '*i walk into town*', at: 'loc.alderwatch', deltas: [], prose: 'He reaches the town.' });
    const r = await say(g, 'I go up to my room.', { type: 'go', to: { new: 'my room' }, quote: 'I go up to my room' });
    assert.ok((g.chat.at(-1).extra.avereth.events || []).some((e) => e.t === 'cmd.resolved' && e.d.reason === 'place not known yet'), 'no lodging: a place not known yet, as before');
    assert.ok(r);
    await g.reply('He looks around.', { expected: {}, deltas: [] });
    await walk(g, 'loc.alderwatch', { text: '*i walk to the inn*', at: { new: { name: 'The Dented Kettle', kind: 'site', parent: 'loc.alderwatch' } }, deltas: [KEEPER('keeper', 'stout innkeeper')], prose: 'The innkeeper greets him.' });
    await walk(g, 'loc.alderwatch', { text: '*i walk to the other inn*', at: { new: { name: 'The Leaning Post', kind: 'site', parent: 'loc.alderwatch' } }, deltas: [KEEPER('keeper2', 'thin innkeeper')], prose: 'Another innkeeper greets him.' });
    assert.equal(innkeepers(g).length, 2, 'two inns, two innkeepers');
});
