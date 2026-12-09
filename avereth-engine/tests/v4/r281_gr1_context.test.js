// .281 Gegenreview 1, Gruppe 3 (Kontext, Wissensgrenzen, Identität): one test per confirmed cause. Reviewer probes of
// the diff 502b4c76..091d9cf9, reduced to what the cause needs (Auftrag Etappe 9; ENT-323, ENT-333, ENT-334, ENT-267;
// Kanon §2 Namenswissen):
//   KURZNAME_OHNE_BELEG (ENT-323 "als Kandidaten einer belegten Rückkehr oder Referenz … nicht allein wegen
//     Namensgleichheit", ENT-333): a call name or surname bound a met person by the equal word alone; a namesake (her
//     father "Merrow") was refused as her absent reintroduction or made her enter, and person.named by her surname gave
//     Alaric a name he never heard (identity.js resolvePersonRef, world.js idOf)
//   NAMENSWISSEN_AUS_AUFLOESUNG (Kanon §2, ENT-323 "keine Namenskenntnis allein aus Identitätsauflösung"): person.named
//     of a person found by her call name wrote the reported fuller name as the name he knows (world.js person.named)
//   OBJEKT_ZWEITES_STUECK (Auftrag Etappe 9, U5, ENT-333): the "exists already" check took a second piece of a name at
//     the same person for the piece that person holds (world.js objectNew)
//   ORTSERWAEHNUNG_NAMENSWORT (ENT-334, ENT-267; Fachplan F §3.3.5): the protected tier of PLACES took a known place he
//     named only by its whole name; named by its own word, a place beyond the cap was in no list (catalog.js)
//   V3_ALTBUDGET (Auftrag Etappe 8: Rückfall auf das heutige Packverfahren): a V3 campaign packed with the v2 budget
//     contextBudget instead of settings.budget (host.js turnBlock)
// The register of the P/X catalog heads (Fachplan F §3.3.1) is tested in r281_context_register.test.js.
// "until GR1" marks what was red on 091d9cf9; the rest are protection cases. No model is called.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, inject } from './patch8_lib.js';
import { buildCatalog } from '../../src/v4/catalog.js';
import { catalogText } from '../../src/v4/interpret.js';
import { ensureCampaign, turnBlock } from '../../src/host.js';

const content = await loadProductContent();

const P = (name, more = {}) => ({ seq: 1, type: 'person.new', ref: 'npc.newcomer', name, role: 'farmer', desc: ['an old man'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null, ...more });
/**
 * A campaign with these people (a test's precondition, not play): [id, name, opts] with opts.known (known_name; absent:
 * the whole name), opts.at (undefined: this place; null: nowhere known), opts.present; each has met Alaric.
 */
async function world(people = [], things = []) {
    const g = await campaign(content);
    const s = g.state();
    const ev = [];
    for (const [id, name, o = {}] of people) {
        ev.push({ t: 'entity.created', d: { entity: { id, kind: 'npc', name, ...('known' in o ? { known_name: o.known } : {}), descriptors: [o.role || 'herbalist'], traits: '', status: 'alive', location: s.scene.location,
            at: o.at === undefined ? s.scene.at : o.at, created: { turn: 0, minute: 0 }, source: { kind: 'narration', msg: 1 }, card: {}, template: 'commoner' } } });
        ev.push({ t: 'knowledge.gained', d: { who: id, about: 'f.pc.appearance', stance: 'knows', source: 'witnessed', turn: 0, minute: 0 } });
        if (o.present) ev.push({ t: 'scene.entered', d: { id, band: 'SHORT' } });
    }
    for (const [id, name, holder] of things)
        ev.push({ t: 'object.created', d: { object: { id, name, kind: 'item', stack: false, qty: 1, unit: null, holder: { entity: holder }, marks: [], for_quests: [], source: { turn: 0, how: 'story' } } } });
    inject(g, ev);
    return g;
}
async function turn(g, prose, deltas, text = '*I knock at the farmhouse door.*') {
    const before = new Set(Object.keys(g.state().entities));
    await say(g, text);
    const r = await g.reply(prose, { expected: {}, deltas });
    const s = g.state();
    return { s, fresh: Object.keys(s.entities).filter((id) => !before.has(id)), present: s.scene.present.filter((x) => x !== 'pc'),
        refused: (r.record.rejected || []).map((x) => `${x.type}:${x.rule}`), corrections: r.record.corrections || [],
        // Arch-P3/4 (§13.7.3): a D/V line against the world is snapped (kept as what it means), no longer refused
        snapped: r.record.events.filter((e) => e.t === 'extract.applied').flatMap((e) => e.d.snaps || []).map((x) => `${x.type}:${x.rule}`) };
}

// ------------------------------------------------------------------------------------------------ KURZNAME_OHNE_BELEG
test('KURZNAME_OHNE_BELEG (ENT-323, ENT-333): a call name or surname binds a met person only with a reference beyond the equal word; a namesake stays a new person', async () => {
    const FATHER = 'An old man opened the door. "Merrow," he said gruffly, "this is my farm. My daughter Dole is in town."';
    // (1) until GR1: he knows Dole Merrow by her full name, she is elsewhere; her father "Merrow" was refused as her
    // reintroduction (with a false correction to the narrator); now he is a new person, here
    let r = await turn(await world([['npc.dole', 'Dole Merrow', { at: null }]]), FATHER, [P('Merrow')]);
    assert.equal(r.fresh.length, 1, `until GR1: ${r.refused}`);
    assert.deepEqual([r.present, r.refused, r.s.entities[r.fresh[0]].name], [r.fresh, [], 'Merrow']);
    assert.ok(!r.corrections.some((c) => c.includes('npc.dole')), r.corrections.join(' | '));
    // (2) until GR1: the same while the world has her at this farm: she entered in her father's place
    r = await turn(await world([['npc.dole', 'Dole Merrow']]), FATHER, [P('Merrow')]);
    assert.equal(r.fresh.length, 1, 'until GR1: Dole entered instead of her father');
    assert.deepEqual(r.present, r.fresh);
    // (3) until GR1: a "Tam" while the Tam Holt he met (and never heard named) is elsewhere: a second Tam, not her
    r = await turn(await world([['npc.tam', 'Tam Holt', { known: '', at: null }]]), 'A carter called Tam unhitched his mule.', [P('Tam', { role: 'carter' })]);
    assert.deepEqual([r.fresh.length, r.refused], [1, []]);
    // (4) until GR1 (Kanon §2): person.named by the surname of a person he never heard named, elsewhere, is no person of
    // his (as on .280): Alaric does not come to "know" her full name
    let g = await world([['npc.dole', 'Dole Merrow', { known: '', at: null }]]);
    r = await turn(g, 'He wondered about the herbalist from the market. Nobody here had ever spoken of her.', [{ seq: 1, type: 'person.named', who: 'Merrow', name: 'Dole Merrow Ashby' }], '*I sit by the fire and think about the herbalist.*');
    // Arch-P3/4 (§13.5, §13.8): old → refused 'person.named:world_rule'; new → person.named is gone (a person line under
    // another name is another person): no refusal, her name and the name he knows stay
    assert.deepEqual([r.s.entities['npc.dole'].name, r.s.entities['npc.dole'].known_name, r.refused], ['Dole Merrow', '', []]);
    // protection (r281_resolution, User22 "Dole"): the name he knows her by, her return to her place, a typed return
    // Arch-P3/4 (§13.5, §13.8 npc_continuity removed): old → refused 'person.new:npc_continuity', she stayed away; new → the
    // name he knows her by binds her (no second Dole) and her presence follows the reply
    r = await turn(await world([['npc.dole', 'Dole Merrow', { known: 'Dole', at: null }]]), 'Dole walked over.', [P('Dole')]);
    assert.deepEqual([r.fresh, r.present, r.refused], [[], ['npc.dole'], []]);
    r = await turn(await world([['npc.dole', 'Dole Merrow', { known: 'Dole Merrow', at: null }]]), 'Dole walked over.', [P('Dole')]);
    assert.deepEqual([r.fresh, r.refused], [[], []], 'the call name of the full name he knows');
    r = await turn(await world([['npc.embla', 'Embla Ivers', { known: '' }]]), 'The herb woman came back and nodded to Alaric.', [P('Embla')]);
    assert.deepEqual([r.fresh, r.present, r.s.entities['npc.embla'].known_name], [[], ['npc.embla'], '']);
    // ADAPTED MOCK (Arch-P3/4, §13.7.2 enter → person): the typed enter by her surname is gone; the person line of her
    // return names her id (a surname alone of someone elsewhere is a namesake, (1)); assertion unchanged
    r = await turn(await world([['npc.dole', 'Dole Merrow', { known: 'Dole Merrow', at: null }]]), 'Merrow came back in from the road.', [{ seq: 1, type: 'enter', who: 'npc.dole' }]);
    assert.deepEqual([r.fresh, r.present], [[], ['npc.dole']], 'enter by her surname: a typed return');
    // a present person keeps her own short name (as before, by id in PRESENT: distinct_from sets a namesake apart)
    r = await turn(await world([['npc.dole', 'Dole Merrow', { present: true }]]), 'Merrow nodded.', [P('Merrow')]);
    assert.deepEqual([r.fresh, r.present], [[], ['npc.dole']]);
});

// ------------------------------------------------------------------------------------------------ NAMENSWISSEN_AUS_AUFLOESUNG
test('NAMENSWISSEN_AUS_AUFLOESUNG (Kanon §2, ENT-323): person.named of a person found by her call name learns only what the reply or his message says', async () => {
    // Arch-P3/4 (§13.5, §13.8): old → person.named of a named person grows her name in the world ("Dole Merrow Ashby") and
    // the name he knows by the source model ("Dole Ashby", "Dole Merrow", null when said in full); new → person.named is
    // gone, a person line names a known person by her id, and a named person keeps her name (another name is another
    // person): her name does not change, nobody new is made of it, and the name he knows follows the source model as before
    // (Arch-P4 Abschlusskorrektur, Kanon §2: once per reply, whatever lines it holds) – of her name "Dole Merrow" only what
    // the reply or his message says. ADAPTED MOCK (Arch-P3/4): (1)–(3) named her by her call name "Dole" in "who"; the person
    // line takes a known person by id (the adapter would make "Dole" a ref of a new person), so they give npc.dole
    const SAME = (r, known) => {
        assert.deepEqual(r.fresh, [], 'nobody new');
        assert.equal(r.s.entities['npc.dole'].name, 'Dole Merrow', 'her name in the world stays');
        assert.equal(r.s.entities['npc.dole'].known_name, known, 'the name he knows stays');
    };
    // (1) he knows her as "Dole"; the report gives her fuller name, the reply says none of it
    let g = await world([['npc.dole', 'Dole Merrow', { known: 'Dole', at: null }]]);
    let r = await turn(g, 'He wondered about the herbalist from the market. Nobody here had ever spoken of her.', [{ seq: 1, type: 'person.named', who: 'npc.dole', name: 'Dole Merrow Ashby' }], '*I think about Dole.*');
    SAME(r, 'Dole');
    // (2) the reply says part of it (old: he learnt "Dole Ashby")
    g = await world([['npc.dole', 'Dole Merrow', { known: 'Dole', at: null }]]);
    r = await turn(g, 'The innkeeper said the herbalist Dole was of the Ashby family.', [{ seq: 1, type: 'person.named', who: 'npc.dole', name: 'Dole Merrow Ashby' }], '*I ask about Dole.*');
    SAME(r, 'Dole');
    // (3) he knew her whole name (no known_name: all of it), and still does
    g = await world([['npc.dole', 'Dole Merrow', { at: null }]]);
    r = await turn(g, 'He thought of the herbalist.', [{ seq: 1, type: 'person.named', who: 'npc.dole', name: 'Dole Merrow Ashby' }], '*I think about Dole.*');
    SAME(r, undefined);
    // .282 K5: by her id (old: her name in the world grew, the name he knows by the source model)
    g = await world([['npc.dole', 'Dole Merrow', { known: 'Dole', at: null }]]);
    r = await turn(g, 'He thought of the herbalist.', [{ seq: 1, type: 'person.named', who: 'npc.dole', name: 'Dole Merrow Ashby' }], '*I think about Dole.*');
    SAME(r, 'Dole');
    g = await world([['npc.dole', 'Dole Merrow', { known: 'Dole', at: null }]]);
    r = await turn(g, 'The innkeeper said it plainly: Dole Merrow Ashby.', [{ seq: 1, type: 'person.named', who: 'npc.dole', name: 'Dole Merrow Ashby' }], '*I ask about Dole.*');
    SAME(r, null); // said in full ("Dole Merrow" in "Dole Merrow Ashby"): all of it (null), as before Arch-P4
});

// ------------------------------------------------------------------------------------------------ OBJEKT_ZWEITES_STUECK
test('OBJEKT_ZWEITES_STUECK (Auftrag Etappe 9, U5, ENT-333): a second piece of a name at the same person stays possible; the piece the person hands on is hers', async () => {
    const OBJ = (name, holder) => ({ seq: 1, type: 'object.new', name, kind: 'item', qty: 1, unit: null, holder, for_quest: null, in: null, effect: null, equipment: null, teaches: null });
    const knives = (s) => Object.values(s.objects).filter((o) => o.name === 'skinning knife').map((o) => o.holder.entity);
    // (1) .282 K2 (E2-A, ENT-379, GPT-281-C.2): the same name reported again at the same person is that person's piece
    // unless it has its own evidence (another holder, a real container of the place, a quest the known one is not bound to);
    // a missing hand-over alone is none. GR1 had let it stand as a second knife at Hob (until .281); now refused again,
    // with the correction naming its piece
    let g = await world([['npc.smith', 'Hob', { present: true, role: 'smith' }]], [['obj.hob_knife', 'skinning knife', 'npc.smith']]);
    let r = await turn(g, 'Hob grunted, reached under the counter and set a second skinning knife beside the first one in his hands.', [OBJ('skinning knife', 'npc.smith')], '*I ask Hob whether he has another skinning knife.*');
    // Arch-P3/4 (§13.7.3): old → refused 'object_identity'; new → snapped 'object_identity' (the line means Hob's knife)
    assert.deepEqual([knives(r.s), r.refused, r.snapped], [['npc.smith'], [], ['object.new:object_identity']]);
    // a piece of another name, or brought by another holder, stays possible
    r = await turn(g, 'Hob sets a bone-handled skinning knife beside it.', [OBJ('bone-handled skinning knife', 'npc.smith')], '*I look at the knives.*');
    assert.deepEqual(r.refused, []);
    // protection (r281_resolution OBJEKTIDENTITAET_STAPEL 5): what Wren holds, reported again as new and handed over, is
    // her satchel itself (no copy)
    g = await world([['npc.wren', 'Wren', { present: true }]], [['obj.satchel', 'leather satchel', 'npc.wren']]);
    r = await turn(g, 'Wren hands him her leather satchel.', [OBJ('leather satchel', 'npc.wren'), { seq: 2, type: 'object.move', object: { new: 'leather satchel' }, qty: null, to: 'pc' }], '*I thank Wren.*');
    assert.deepEqual(Object.values(r.s.objects).filter((o) => o.name === 'leather satchel').map((o) => [o.id, o.holder.entity]), [['obj.satchel', 'pc']]);
});

// ------------------------------------------------------------------------------------------------ ORTSERWAEHNUNG_NAMENSWORT
const WORDS = ['Ashen', 'Birch', 'Cobble', 'Dovecote', 'Elder', 'Fuller', 'Gable', 'Hazel', 'Iron', 'Juniper', 'Kestrel', 'Linden',
    'Miller', 'Nettle', 'Osier', 'Pewter', 'Quarry', 'Rowan', 'Saddler', 'Tanner', 'Umber', 'Vintner', 'Willow', 'Yarrow',
    'Alder', 'Bramble', 'Chandler', 'Drover', 'Ember', 'Furrow', 'Glover', 'Heron', 'Ivy', 'Joiner', 'Kiln', 'Lark', 'Mason',
    'Nutmeg', 'Orchard', 'Plover'];
test('ORTSERWAEHNUNG_NAMENSWORT (ENT-334, ENT-267): a known place he names by a word of its own name comes into the protected tier, never one by a shared word', async () => {
    const g = await campaign(content);
    inject(g, WORDS.map((w, i) => ({ t: 'place.created', d: { place: { id: `loc.alderwatch.yard_${i}`, name: `${w} Yard`, kind: 'site', parent: 'loc.alderwatch', realm: 'realm.valedorn_crown', by: 'reply' } } })));
    const s = g.state();
    const places = (msg, o = {}) => (catalogText(buildCatalog(s, content, { known: true, c: true, mentions: msg, player: msg, ...o })).split('\n').find((l) => l.startsWith('PLACES: ')) || '');
    // (1) until GR1: "the Pewter" for Pewter Yard among forty yards beyond the cap: in no list (caps off: listed)
    assert.ok(places('I walk back over to the Pewter to look for the smith.').includes('loc.alderwatch.yard_15 (Pewter Yard'), 'until GR1: not listed');
    assert.ok(places('I walk back over to the Pewter.', { caps: false }).includes('loc.alderwatch.yard_15'));
    // protection: a word every yard carries names none of them; without a mention the cap holds as before
    const plain = places('I look around.');
    assert.equal(places('I walk back over to the yard.'), plain);
    assert.ok(!plain.includes('yard_15 ('), 'Pewter Yard is beyond the cap without a mention');
    // the whole name as before
    assert.ok(places('I walk to Pewter Yard.').includes('loc.alderwatch.yard_15 (Pewter Yard'));
});

// ------------------------------------------------------------------------------------------------ V3_ALTBUDGET
test('V3_ALTBUDGET (Auftrag Etappe 8): a V3 campaign keeps the old packing with settings.budget also with "Kontextplan v2" on', () => {
    const chat = [{ name: 'Avereth', is_user: false, is_system: false, mes: 'Welcome.', extra: {} }];
    ensureCampaign(chat, content, { seed: 7 });
    chat.push({ name: 'Alaric', is_user: true, is_system: false, mes: '*I look around the square.*', extra: {} });
    const u = chat.length - 1;
    // the ST defaults (index.js DEFAULTS): plan on, contextBudget 2.400, budget 1.400
    const on = turnBlock(chat, u, content, { contextPlan: true, contextBudget: 2400, budget: 1400 }).context;
    const off = turnBlock(chat, u, content, { contextPlan: false, contextBudget: 2400, budget: 1400 }).context;
    assert.equal(on.diagnostics.v, 1);
    assert.equal(on.diagnostics.budget, 1400, 'until GR1: 2400');
    assert.equal(JSON.stringify(on), JSON.stringify(off), 'byte for byte the switch-off block');
    // without settings.budget the old default (1.400), as the old packing always had
    assert.equal(turnBlock(chat, u, content, { contextBudget: 3200 }).context.diagnostics.budget, 1400);
});
