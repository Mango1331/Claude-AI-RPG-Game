// .281 Etappe 9, Teil A – Auflösung vor den Kappen (F5b; Fachplan F §3.4, §10.3 F5b; F-P5/ENT-323, ENT-267, ENT-333;
// Wirtschaftsreview U5; Kanon §2 Namenswissen, §3 NPC-Wiederbegegnungen). One test per cause and protective limit:
//   PERSON_AUFLOESUNG (Fachplan F §3.4 1.; probe "Dole"/"Embla": a returning person called by her first name was made a
//     second person): a call name or surname of the one person Alaric has met is her identity (identity.js
//     resolvePersonRef): here she enters, elsewhere the reintroduction is refused as with her full name, a remote mention
//     and enter "Dole" mean her; a name of several makes no one (a question, never a third person); distinct_from keeps
//     the legitimate namesake; the resolution writes no name knowledge and never binds a person he has not met.
//   OBJEKTIDENTITAET_STAPEL (Wirtschaftsreview U5, Fachplan F §3.4 2.): what he holds is no source of his TAKE of a new
//     thing (a second room key beside his own); a new report of a thing already here at the same holder or spot is that
//     thing (no copy); another source makes a legitimate second piece.
// Places keep the place book unchanged (src/v4/place_book.js; Fachplan F §3.4: 36/36, measured again in the protocol).
// "until .280" marks a case red on 502b4c76; the rest are protection cases.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, inject } from './patch8_lib.js';

const content = await loadProductContent();

const P = (name, more = {}) => ({ seq: 1, type: 'person.new', ref: 'npc.newcomer', name, role: 'herbalist', desc: ['comes over to Alaric'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null, ...more });
const OBJ = (name, holder, more = {}) => ({ seq: 1, type: 'object.new', name, kind: 'item', qty: 1, unit: null, holder, for_quest: null, in: null, effect: null, equipment: null, teaches: null, ...more });
const TAKE = (name) => ({ type: 'take', object: { new: name }, qty: null, quote: `I take the ${name}` });

/**
 * A campaign with these people and things of the world (a test's precondition, not play). people: [id, name, opts]
 * with opts.known (known_name), opts.at (undefined: here; null: nowhere known), opts.met (saw Alaric: f.pc.appearance,
 * default true), opts.present; objects: [id, name, holder ('here' or an entity id), extra fields]
 */
async function world(people = [], objects = []) {
    const g = await campaign(content);
    const s = g.state();
    const ev = [];
    for (const [id, name, o = {}] of people) {
        ev.push({ t: 'entity.created', d: { entity: { id, kind: 'npc', name, ...('known' in o ? { known_name: o.known } : {}), descriptors: ['herbalist'], traits: '', status: 'alive', location: s.scene.location,
            at: o.at === undefined ? s.scene.at : o.at, created: { turn: 0, minute: 0 }, source: { kind: 'narration', msg: 1 }, card: {}, template: 'commoner' } } });
        if (o.met !== false) ev.push({ t: 'knowledge.gained', d: { who: id, about: 'f.pc.appearance', stance: 'knows', source: 'witnessed', turn: 0, minute: 0 } });
        if (o.present) ev.push({ t: 'scene.entered', d: { id, band: 'SHORT' } });
    }
    for (const [id, name, holder, extra = {}] of objects)
        ev.push({ t: 'object.created', d: { object: { id, name, kind: 'item', stack: false, qty: 1, unit: null, holder: holder === 'here' ? { loc: s.scene.at } : { entity: holder }, marks: [], for_quests: [], source: { turn: 0, how: 'story' }, ...extra } } });
    inject(g, ev);
    return g;
}
/** One player message and the reply with these deltas: the new people, who is here, what was refused. */
async function turn(g, prose, deltas, { text = '*I look up as someone walks over.*', commands = [], expected = {} } = {}) {
    const before = new Set(Object.keys(g.state().entities));
    await say(g, text, ...commands);
    // Arch-P3/4: an answer already in JSON Lines (a string: an ADAPTED MOCK of a test below) goes to the reply as it is
    const r = await g.reply(prose, typeof deltas === 'string' ? deltas : { expected, deltas });
    const s = g.state();
    return { s, fresh: Object.values(s.entities).filter((e) => !before.has(e.id)).map((e) => e.id), present: s.scene.present.filter((x) => x !== 'pc'),
        refused: (r.record.rejected || []).map((x) => `${x.type}:${x.rule}`) };
}
const named = (s, name) => Object.values(s.objects).filter((o) => o.name === name);

// ------------------------------------------------------------------------------------------------ PERSON_AUFLOESUNG
test('PERSON_AUFLOESUNG (F-P5/ENT-323): the call name of the one person he has met is her identity on her return, never a second person', async () => {
    const DOLE = ['npc.dole', 'Dole Merrow', { known: 'Dole' }];
    // (1) until .280: she is at this place and comes over by her first name: she enters (npc.dole_2 was made)
    let r = await turn(await world([DOLE]), 'Dole walked over and nodded to Alaric. "Back again," Dole said.', [P('Dole')]);
    assert.deepEqual(r.fresh, []);
    assert.deepEqual(r.present, ['npc.dole']);
    assert.deepEqual(r.refused, []);
    // (2) until .280: she was last elsewhere: refused as with her full name (no presence, no duplicate), and what this
    // reply says of the refused reintroduction is not booked on anyone
    // Arch-P3/4 (§13.5, §13.6, §13.8): refused npc_continuity, nothing booked → the person line by her call name, here,
    // brings her back (no duplicate), and the reply's fact of her is hers; she keeps the name he knows
    const away = ['npc.dole', 'Dole Merrow', { known: 'Dole', at: null }];
    r = await turn(await world([away]), 'Dole walked over, worried about her brother.', [P('Dole'), { seq: 2, type: 'fact', s: 'npc.newcomer', p: 'situation', o: 'worried about her brother' }]);
    assert.deepEqual(r.fresh, []);
    assert.deepEqual(r.present, ['npc.dole']);
    assert.deepEqual(r.refused, []);
    assert.deepEqual(Object.values(r.s.facts).filter((f) => f.p === 'situation').map((f) => f.s), ['npc.dole']);
    assert.equal(r.s.entities['npc.dole'].known_name, 'Dole');
    // (3) until .280: the return itself is enter, by her call name ("Dole" was made a second person, not present)
    // Arch-P3/4 (§13.5, §13.7.2): input only – the old enter by her call name → its person line (assertions unchanged)
    // ADAPTED MOCK (Arch-P3/4): tools/extract_adapter.mjs writes enter.who as the person line's id; a call name is the line's
    // name in the line contract (enter is a person line here:true), derived from the original enter
    const backByName = (old) => JSON.stringify({ type: 'person', name: old.who, here: true });
    r = await turn(await world([away]), 'Dole came back in from the road.', backByName({ seq: 1, type: 'enter', who: 'Dole' }));
    assert.deepEqual(r.fresh, []);
    assert.deepEqual(r.present, ['npc.dole']);
    // (4) until .280: a mention of her while she is elsewhere is her, never a remote second person
    r = await turn(await world([away]), 'He remembered Dole was away at the mill.', [P('Dole', { present: false })], { text: '*I think of the herbalist.*' });
    assert.deepEqual(r.fresh, []);
    // (5) her full name, elsewhere: refused as before
    // Arch-P3/4 (§13.5, §13.8): refused npc_continuity → her full name, here, brings her back (no duplicate, no refusal)
    r = await turn(await world([away]), 'Dole Merrow walked over.', [P('Dole Merrow')]);
    assert.deepEqual([r.fresh, r.present, r.refused], [[], ['npc.dole'], []]);
});

test('PERSON_AUFLOESUNG (ENT-323, ENT-333): a name of several makes no one, a question instead of a third person; of several the one here', async () => {
    const two = [['npc.dole', 'Dole Merrow', { at: null }], ['npc.dole_brand', 'Dole Brand', { at: null }]];
    // Arch-P3/4 (§13.5, §13.8): (1)-(3) a question (npc_identity refusal), no one made → no question any more: the line binds
    // none of them (no arbitrary choice) and is a new person of its own, nothing refused
    // User29 P17 (Fachplan §6 P17, GPT-FP06: "Mehrdeutigkeit bei mehreren Namensträgern (identity_ambiguous, keine
    // Buchung)"): no longer a new person of its own when in doubt – the line is refused, no one is made, no one enters
    // (1) until .280: two Doles he has met, neither here: no one is made, no one enters
    let r = await turn(await world(two), 'Dole walked over.', [P('Dole')]);
    assert.deepEqual([r.fresh.length, r.present, r.refused], [0, [], ['person:identity_ambiguous']]);
    // (2) until .280: the same for a mention elsewhere
    r = await turn(await world(two), 'He remembered Dole.', [P('Dole', { present: false })], { text: '*I think.*' });
    assert.deepEqual([r.fresh.length, r.present, r.refused], [0, [], ['person:identity_ambiguous']]);
    // (3) until .280: two people of the same whole name, neither here: no one is picked by order (the first entered)
    r = await turn(await world([['npc.tam', 'Tam', { at: null }], ['npc.tam_2', 'Tam', { at: null }]]), 'Tam walked over.', [P('Tam')]);
    assert.deepEqual([r.fresh.length, r.present, r.refused], [0, [], ['person:identity_ambiguous']]);
    // (4) of two, the one here is meant (as the engine reads a name of the present)
    r = await turn(await world([['npc.dole', 'Dole Merrow', { present: true }], ['npc.dole_brand', 'Dole Brand', { at: null }]]), 'Dole nodded.', [P('Dole')]);
    assert.deepEqual([r.fresh, r.present, r.refused], [[], ['npc.dole'], []]);
});

test('PERSON_AUFLOESUNG (ENT-323): distinct_from keeps the legitimate namesake, also beside the known person and by the whole name', async () => {
    // Arch-P3/4 (§13.5, §13.7.2): distinct_from is no field of the person line any more (the converted lines drop it), so
    // (1)-(4) a new namesake beside the known person → the name means the known person he has met (identity by name): no
    // newcomer, the known one is here, his name supplemented at most, never replaced
    // (1) a newcomer called by the known person's first name whom the report distinguishes: a new person
    let r = await turn(await world([['npc.dole', 'Dole Merrow', { at: null }]]), 'A girl called Dole, not the herbalist, walked over.', [P('Dole', { distinct_from: 'npc.dole' })]);
    assert.deepEqual([r.fresh, r.present, r.refused], [[], ['npc.dole'], []]);
    // (2) until .280: the same while Dole Merrow is here: bound to her, no newcomer
    r = await turn(await world([['npc.dole', 'Dole Merrow', { present: true }]]), 'A girl called Dole, not the herbalist, walked over.', [P('Dole', { distinct_from: 'npc.dole' })]);
    assert.deepEqual([r.fresh, r.present, r.refused], [[], ['npc.dole'], []]);
    // (3) until .280: another person of the very same name: refused as the known one's return
    r = await turn(await world([['npc.dole', 'Dole Merrow', { at: null }]]), 'Another Dole Merrow, a cousin, walked over.', [P('Dole Merrow', { distinct_from: 'npc.dole' })]);
    assert.deepEqual([r.fresh, r.present, r.refused], [[], ['npc.dole'], []]);
    assert.equal(r.s.entities['npc.dole'].name, 'Dole Merrow');
    // (4) until .280: a fuller name distinguished from the known Brast here: bound to him by the name
    r = await turn(await world([['npc.brast', 'Brast', { present: true }]]), 'Another man, Brast Wenlock, introduced himself.', [P('Brast Wenlock', { distinct_from: 'npc.brast' })]);
    assert.deepEqual([r.fresh, r.present, r.refused], [[], ['npc.brast'], []]);
    assert.match(r.s.entities['npc.brast'].name, /^Brast\b/);
});

test('PERSON_AUFLOESUNG (Kanon §2, ENT-323, Fachplan F §3.5): the resolution is identity only: no name knowledge, never a person he has not met', async () => {
    // (1) until .280: met without her name (known_name ''); the report calls her by her first name, the reply does not:
    // she enters as herself (npc.embla_2 was made) and Alaric still knows no name of hers
    const EMBLA = ['npc.embla', 'Embla Ivers', { known: '' }];
    let r = await turn(await world([EMBLA]), 'The herb woman came back and nodded to Alaric.', [P('Embla')]);
    assert.deepEqual([r.fresh, r.present], [[], ['npc.embla']]);
    assert.equal(r.s.entities['npc.embla'].known_name, '');
    assert.equal(r.s.entities['npc.embla'].name, 'Embla Ivers');
    // (2) until .280: enter by that name from elsewhere: her, still no name of hers learned
    // Arch-P3/4 (§13.5, §13.7.2): input only – the old enter by her name → its person line (assertions unchanged)
    // ADAPTED MOCK (Arch-P3/4): tools/extract_adapter.mjs writes enter.who as the line's id; a name is the line's name in the
    // line contract, derived from the original enter
    // Arch-P3/4 (§13.5, §13.7.2): the typed return is the person line by her id ("a known one by id"); a call name with
    // here alone is no typed return (it binds no met person elsewhere: r281_gr1 KURZNAME) → the line names npc.embla
    const old = { seq: 1, type: 'enter', who: 'Embla' };
    r = await turn(await world([['npc.embla', 'Embla Ivers', { known: '', at: null }]]), 'The herb woman came back in.', JSON.stringify({ type: 'person', id: `npc.${old.who.toLowerCase()}`, here: true }));
    assert.deepEqual([r.fresh, r.present, r.s.entities['npc.embla'].known_name], [[], ['npc.embla'], '']);
    // (3) the call name he knows stays the name he knows (never her full name from the resolution)
    r = await turn(await world([['npc.dole', 'Dole Merrow', { known: 'Dole' }]]), 'Dole walked over.', [P('Dole')]);
    assert.equal(r.s.entities['npc.dole'].known_name, 'Dole');
    // (4) a person he was only told of (never saw him) is not bound by a part of her name: perspective before the match
    r = await turn(await world([['npc.ossler', 'Ossler Vane', { known: '', at: null, met: false }]]), 'A man walked over.', [P('Ossler')]);
    assert.ok(!r.present.includes('npc.ossler'));
    assert.equal(r.s.entities['npc.ossler'].known_name, '');
});

// ------------------------------------------------------------------------------------------------ OBJEKTIDENTITAET_STAPEL
test('OBJEKTIDENTITAET_STAPEL (U5, Fachplan F §3.4 2., ENT-333): a second thing of a name stays possible, a copy of the one here does not', async () => {
    const took = { expected: { 1: { taken: true } } };
    // (1) until .280 (U5): he carries a room key and takes a second one from the anvil: booked beside his own
    let g = await world([], [['obj.key', 'room key', 'pc']]);
    await turn(g, 'The boy sets a second room key on the anvil. Alaric picks it up.', [OBJ('room key', 'pc')], { text: '*I take the room key from the anvil.*', commands: [TAKE('room key')], ...took });
    assert.deepEqual(named(g.state(), 'room key').map((o) => o.holder.entity), ['pc', 'pc']);
    // (2) until .280 (U5): the same with a bare confirmation (the engine's fallback object of his TAKE)
    g = await world([], [['obj.key', 'room key', 'pc']]);
    await turn(g, 'Alaric picks up the second room key.', [], { text: '*I take the room key from the anvil.*', commands: [TAKE('room key')], ...took });
    assert.equal(named(g.state(), 'room key').length, 2);
    // (3) the key lying here is the one he takes: a new report of it is refused, it stays where it lies (no copy)
    g = await world([], [['obj.key', 'room key', 'here']]);
    let r = await turn(g, 'Alaric picks up the room key.', [OBJ('room key', 'pc')], { text: '*I take the room key from the anvil.*', commands: [TAKE('room key')], ...took });
    // Arch-P3/4 (§13.7.3, §13.2.1 rule 4): refused object_identity → open_p_identity: a new thing in his hands that the
    // engine cannot tell from the one here leaves that booking open (no copy)
    assert.deepEqual(r.refused, ['object.new:open_p_identity']);
    assert.deepEqual(named(g.state(), 'room key').map((o) => o.id), ['obj.key']);
    // (4) until .280: the lantern hanging here reported again as new is that lantern, never a second one
    g = await world([], [['obj.lantern', 'lantern', 'here']]);
    r = await turn(g, 'A lantern hangs by the door.', [OBJ('lantern', 'here')], { text: '*I look around.*' });
    // Arch-P3/4 (§13.7.3, §13.8): refused object_identity → nothing refused: the report of the lantern here is that lantern
    // (identity), still one
    assert.deepEqual([r.refused, named(g.state(), 'lantern').length], [[], 1]);
    // (5) until .280: what Wren holds, reported again as new and handed over, is her satchel itself (a copy was handed
    // over and she kept hers)
    g = await world([['npc.wren', 'Wren', { present: true }]], [['obj.satchel', 'leather satchel', 'npc.wren']]);
    await turn(g, 'Wren hands him her leather satchel.', [OBJ('leather satchel', 'npc.wren'), { seq: 2, type: 'object.move', object: { new: 'leather satchel' }, qty: null, to: 'pc' }], { text: '*I thank Wren.*' });
    assert.deepEqual(named(g.state(), 'leather satchel').map((o) => [o.id, o.holder.entity]), [['obj.satchel', 'pc']]);
    // (6) .282 K2 (E2-A, ENT-379): another piece needs its own real source. Other container words alone are none (until
    // .281 "the shelf" made a second lantern, and "her saddlebag" a second satchel at Wren); a real container of the place
    // (a feature) sets one apart
    g = await world([], [['obj.lantern', 'lantern', 'here']]);
    r = await turn(g, 'A second lantern stands on the shelf.', [OBJ('lantern', 'here', { in: 'shelf' })], { text: '*I look around.*' });
    // Arch-P3/4 (§13.7.3, §13.8): refused object_identity → nothing refused, still one lantern (the one here)
    assert.deepEqual([r.refused, named(g.state(), 'lantern').length], [[], 1]);
    g = await world([], [['obj.lantern', 'lantern', 'here']]);
    inject(g, [{ t: 'feature.set', d: { feature: { id: 'feat.cabinet', name: 'iron wall cabinet', at: g.state().scene.at, kind: 'obstacle', status: 'cleared', hidden: false } } }]);
    r = await turn(g, 'A second lantern stands in the iron wall cabinet.', [OBJ('lantern', 'here', { in: 'iron wall cabinet' })], { text: '*I look around.*' });
    assert.deepEqual([r.refused, named(g.state(), 'lantern').length], [[], 2]);
    g = await world([['npc.wren', 'Wren', { present: true }]], [['obj.satchel', 'leather satchel', 'npc.wren']]);
    await turn(g, 'Wren pulls a spare leather satchel from her saddlebag and hands it to him.', [OBJ('leather satchel', 'npc.wren', { in: 'saddlebag' }), { seq: 2, type: 'object.move', object: { new: 'leather satchel' }, qty: null, to: 'pc' }], { text: '*I thank Wren.*' });
    assert.deepEqual(named(g.state(), 'leather satchel').map((o) => o.holder.entity).sort(), ['pc'], 'her satchel is the one she hands on, no copy');
    // (7) his own key reported again as new under a TAKE of something else stays one key
    g = await world([], [['obj.key', 'room key', 'pc']]);
    r = await turn(g, 'Alaric takes the apple; his room key jingles.', [OBJ('room key', 'pc')], { text: '*I take the apple.*', commands: [TAKE('apple')], ...took });
    // Arch-P3/4 (§13.7.3, §13.2.1 rule 4): refused object_identity → open_p_identity (the booking stays open), still one key
    assert.deepEqual([r.refused, named(g.state(), 'room key').length], [['object.new:open_p_identity'], 1]);
});
