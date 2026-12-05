// Continuity candidate (branch experiment/abc2-reise, OPT; content/rules.json continuity): offline positive and protection
// cases of each switch over the full data path (planner answer, reply, extractor answer, fold). Every switch off is the
// C-offen2 behaviour (caff68c4); each case runs with the switch on (this branch) and off and names what must differ and
// what must stay. The natural cases these come from are in the OPT report (recherche/AVERETH_OPT_REISEKONTINUITAET.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import { content, loadChat, playTurn, observe, PLAN, EXTRACT } from '../helpers/movement_chain.js';
import { guardCommands } from '../../src/v4/agency.js';
import { foldChat } from '../../src/host.js';

const U22 = loadChat(new URL('../v4/fixtures/user22_277.jsonl.gz', import.meta.url));
const HALL = 'loc.ashbridge.guild_hall';
const SWITCHES = ['person_return', 'met_at_arrival', 'catalog_visited', 'clause_question', 'within_building', 'local_wild', 'halt_party', 'report_names', 'head_name', 'rest_in_town', 'search_there'];
// within_building (W1) is shipped off: a narrated room change without his own step also moved him where his words kept him
// ("I only want to pay. I stay here.", user12_travel; review of .190 G3) – player sovereignty first
const SHIPPED_OFF = ['within_building'];

/** Run fn with continuity switches changed (on: this branch; off: C-offen2 for that switch). */
async function cont(over, fn) {
    const before = content.rules.continuity;
    content.rules.continuity = { ...(before || {}), ...over };
    try { return await fn(); } finally { content.rules.continuity = before; }
}
const pair = async (key, fn) => ({ on: await cont({ [key]: true }, fn), off: await cont({ [key]: false }, fn) });
const rejected = (o) => (o.record?.rejected || []).map((x) => `${x.type}:${x.rule}`);
const created = (o) => (o.record?.events || []).filter((e) => e.t === 'place.created').map((e) => e.d.place);
const resolved = (t) => (t.chat[t.u].extra?.avereth?.events || []).filter((e) => e.t === 'cmd.resolved').map((e) => `${e.d.type}:${e.d.status}${e.d.reason ? `(${e.d.reason})` : ''}`);
const turn = async (chat, player, prose, commands, report) => {
    const t = await playTurn(chat, player, prose, { plan: [PLAN(commands)], extract: [EXTRACT(report)] });
    return { t, o: await observe(t.chat, t.x) };
};
const arrive = (at, evidence, extra = {}) => ({ seq: 1, type: 'arrive', at, evidence, open: true, forced_by: null, with: null, realizes: null, step: null, ...extra });

test('candidate switches: this branch ships every continuity switch on', () => {
    for (const k of SWITCHES) assert.equal(content.rules.continuity?.[k], !SHIPPED_OFF.includes(k), k);
});

test('Q1 clause_question: a question in a later clause keeps the deed quoted before it; a deed asked as a question stays dropped', () => {
    const go = (m, q) => guardCommands(m, [{ seq: 1, type: 'go', to: 'loc.x', quote: q }], { clauseQuestions: true, present: [] });
    const ref = (m, q) => guardCommands(m, [{ seq: 1, type: 'go', to: 'loc.x', quote: q }], { clauseQuestions: false, present: [] });
    // the natural cases (CM-s285 T98, T152)
    const keep = [
        ['"Agreed. But the cold\'s driving me back to town tonight; shall I fetch you at dawn on the way?"', "the cold's driving me back to town tonight"],
        ['I push open the gate and walk toward their fire so they can see me, calling: hello there — have either of you seen Dunny this evening?', 'I push open the gate and walk toward their fire so they can see me'],
        ['I go back to the inn: is the cook still up?', 'I go back to the inn'],
    ];
    for (const [m, q] of keep) {
        assert.equal(go(m, q).kept.length, 1, m);
        assert.equal(ref(m, q).dropped[0]?.rule, 'question', `C-offen2 drops it: ${m}`);
    }
    const drop = [
        ['Shall we go to the mill; or should we wait here?', 'go to the mill'],
        ['Can I walk with you to the hall - is it far?', 'walk with you to the hall'],
        ['I head to the market, right?', 'I head to the market'],
        ['Should I go back to the inn?', 'go back to the inn'],
    ];
    for (const [m, q] of drop) assert.equal(go(m, q).dropped[0]?.rule, 'question', m);
});

test('W1 within_building (shipped off): a narrated step into a room of the building he stands in is booked without a go; out of it, another building, spoken words or no evidence stay no_go', async () => {
    const play = (prose, at, evidence) => turn(U22.slice(0, 7), '*i wait by the counter*', prose, [], { scene: null, expected: {}, deltas: [arrive(at, evidence)] });
    const room = { new: { name: 'records room', kind: 'interior', parent: HALL } };
    const told = 'Alaric followed the clerk\'s nod through the door behind the counter into the records room, where ledgers stood in rows.';
    const r = await pair('within_building', () => play(told, room, 'through the door behind the counter into the records room'));
    assert.equal(r.on.o.state.scene.at, `${HALL}.records_room`);
    assert.ok(!rejected(r.on.o).some((x) => x.startsWith('arrive:')));
    assert.equal(r.off.o.state.scene.at, HALL);
    assert.ok(rejected(r.off.o).includes('arrive:no_go'));
    // protection, switch on: only spoken ("Go through into the records room," she said), a room of another building, a
    // site of the town outside the building, no evidence at all
    const cases = [
        ['"Go through the door behind the counter into the records room," the clerk said. Alaric stayed where he was.', room, 'through the door behind the counter into the records room'],
        ['Alaric crossed the street to the cooper\'s shop and went into its back room, where the staves were stacked.', { new: { name: 'back room of the cooper\'s shop', kind: 'interior', parent: { new: { name: 'the cooper\'s shop', kind: 'site', parent: 'loc.ashbridge' } } } }, 'went into its back room, where the staves were stacked'],
        ['Alaric walked out of the hall and stood at the lamp market among the stalls.', { new: { name: 'the lamp market', kind: 'site', parent: 'loc.ashbridge' } }, 'walked out of the hall and stood at the lamp market'],
        [told, room, undefined],
    ];
    for (const [prose, at, evidence] of cases) {
        const x = await play(prose, at, evidence);
        assert.equal(x.o.state.scene.at, HALL, prose.slice(0, 50));
        assert.ok(rejected(x.o).includes('arrive:no_go'), prose.slice(0, 50));
    }
});

test('G1 local_wild: open country the report hangs in the town stays in the town as an open site; hung in the realm it stays wilderness there', async () => {
    const go = [{ seq: 1, type: 'go', to: { new: 'the mud flats behind the hall' }, quote: 'i walk out to the mud flats behind the hall' }];
    const told = 'Alaric went round the back of the hall and down the slope to the mud flats behind the hall, where the reeds began.';
    const play = (parent) => turn(U22.slice(0, 7), '*i walk out to the mud flats behind the hall*', told, go,
        { scene: null, expected: {}, deltas: [arrive({ new: { name: 'mud flats behind the hall', kind: 'wilderness', parent } }, 'down the slope to the mud flats behind the hall')] });
    const r = await pair('local_wild', () => play(HALL));
    const on = created(r.on.o).find((p) => /mud flats/.test(p.name));
    const off = created(r.off.o).find((p) => /mud flats/.test(p.name));
    assert.deepEqual([on.kind, on.parent], ['site', HALL]);
    assert.deepEqual([off.kind, off.parent], ['wilderness', 'realm.duskreach']);
    assert.equal(r.on.o.state.scene.at, on.id);
    const wild = await cont({ local_wild: true }, () => play('realm.duskreach'));
    const w = created(wild.o).find((p) => /mud flats/.test(p.name));
    assert.deepEqual([w.kind, w.parent], ['wilderness', 'realm.duskreach']);
});

test('B3 head_name: a known place\'s full name with a locative tail is that place; a place that only names it as its landmark stays new', async () => {
    const chat = U22.slice(0, 21); // the east gate is known (reported by Maren)
    const play = (name) => turn(chat, '*i walk over to the east gate*', `Alaric crossed the square and came to the ${name}, where carts queued for the toll.`,
        [{ seq: 1, type: 'go', to: { new: name }, quote: 'i walk over to the east gate' }],
        { scene: null, expected: {}, deltas: [arrive({ new: { name, kind: 'site', parent: 'loc.ashbridge' } }, `came to the ${name}`)] });
    const r = await pair('head_name', () => play('east gate by the toll house'));
    assert.equal(r.on.o.state.scene.at, 'loc.ashbridge.east_gate');
    assert.ok(!created(r.on.o).length);
    assert.equal(r.off.o.state.scene.at, 'loc.ashbridge.east_gate_by_the_toll_house');
    const landmark = await cont({ head_name: true }, () => play('toll house by the east gate'));
    assert.equal(landmark.o.state.scene.at, 'loc.ashbridge.toll_house_by_the_east_gate');
});

test('B2 report_names: the proper name a report of a known place leads with names that place later; a description is no name', async () => {
    const TANNERY = 'realm.duskreach.tannery_run_west_bank_of_ashbridge';
    const chat0 = U22.slice(0, 15); // Maren at the counter
    const report = (where) => turn(chat0, '*i ask Maren about the tannery run*', 'Maren tapped the notice. "The Wickmill, half a mile down the west bank. That is where the tannery run starts."', [],
        { scene: null, expected: {}, deltas: [{ seq: 1, type: 'place.reported', place: TANNERY, by: 'npc.maren', how: 'told', where, false: null }] });
    const visit = (chat) => turn(chat, '*i walk down to the Wickmill*', 'Alaric walked down the west bank road until the Wickmill came up out of the willows.',
        [{ seq: 1, type: 'go', to: { new: 'the Wickmill' }, quote: 'i walk down to the Wickmill' }],
        { scene: null, expected: {}, deltas: [arrive({ new: { name: 'Wickmill', kind: 'site', parent: 'realm.duskreach' } }, 'the Wickmill came up out of the willows')] });
    const named = await report('the Wickmill, half a mile down the west bank');
    const r = await pair('report_names', () => visit(named.t.chat));
    assert.equal(r.on.o.state.scene.at, TANNERY);
    assert.notEqual(r.off.o.state.scene.at, TANNERY);
    const described = await report('half a mile down the west bank from the mill');
    const d = await cont({ report_names: true }, () => visit(described.t.chat));
    assert.notEqual(d.o.state.scene.at, TANNERY);
});

test('A1 person_return / A3 met_at_arrival: a known person booked at the building he is in, reported as new, is entered (her return, not a second person); elsewhere the refusal stays; someone "with" him whose place is the destination is there when he arrives', async () => {
    const chat0 = U22.slice(0, 15); // Maren present at the hall counter
    const pnew = { seq: 1, type: 'person.new', ref: 'npc.maren', name: 'Maren', role: 'clerk', desc: ['desk clerk'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null, unseen: null };
    // he steps into the records room of the hall (W1); Maren stays booked at the hall
    const room = await turn(chat0, '*i go through into the records room*', 'Alaric followed the clerk\'s nod through the door behind the counter into the records room, where ledgers stood in rows.',
        [{ seq: 1, type: 'go', to: { new: 'the records room' }, relation: 'enter', quote: 'i go through into the records room' }],
        { scene: null, expected: {}, deltas: [arrive({ new: { name: 'records room', kind: 'interior', parent: HALL } }, 'through the door behind the counter into the records room')] });
    assert.equal(room.o.state.scene.at, `${HALL}.records_room`);
    assert.ok(!room.o.state.scene.present.includes('npc.maren'));
    const comes = () => turn(room.t.chat, '*i read the ledgers*', 'Maren came in after him with a candle and set it on the shelf beside the ledgers.', [], { scene: null, expected: {}, deltas: [pnew] });
    const a1 = await pair('person_return', comes);
    assert.ok(a1.on.o.state.scene.present.includes('npc.maren'));
    assert.ok(!rejected(a1.on.o).includes('person.new:npc_continuity'));
    assert.ok(rejected(a1.off.o).includes('person.new:npc_continuity'));
    // protection: out at the lamp market (another place of the town) the same report stays the refused reintroduction
    const out = await turn(chat0, '*i walk out to the lamp market*', 'Alaric walked out of the hall and stood at the lamp market among the stalls.',
        [{ seq: 1, type: 'go', to: { new: 'the lamp market' }, quote: 'i walk out to the lamp market' }],
        { scene: null, expected: {}, deltas: [arrive({ new: { name: 'the lamp market', kind: 'site', parent: 'loc.ashbridge' } }, 'walked out of the hall and stood at the lamp market')] });
    const market = out.o.state.scene.at;
    assert.ok(!out.o.state.scene.present.includes('npc.maren'));
    const far = await cont({ person_return: true }, () => turn(out.t.chat, '*i wait at the stall*', 'Maren came out of the hall after him, a sheet of paper in her hand, and stopped at the stall beside him.', [], { scene: null, expected: {}, deltas: [pnew] }));
    assert.ok(!far.o.state.scene.present.includes('npc.maren'));
    assert.ok(rejected(far.o).includes('person.new:npc_continuity'));
    assert.equal(far.o.state.scene.at, market);
    // A3: he goes back to the hall; the report has Maren "with" him, but she is booked at the hall
    const hall = () => turn(out.t.chat, '*i walk back to the hall*', 'Alaric walked back into the hall; Maren was at the counter again, sorting the morning notices.',
        [{ seq: 1, type: 'go', to: HALL, quote: 'i walk back to the hall' }],
        { scene: null, expected: {}, deltas: [arrive(HALL, 'walked back into the hall', { with: ['npc.maren'] })] });
    const a3 = await pair('met_at_arrival', hall);
    assert.equal(a3.on.o.state.scene.at, HALL);
    assert.ok(a3.on.o.state.scene.present.includes('npc.maren'));
    assert.ok(!rejected(a3.on.o).includes('arrive:world_rule'));
    assert.ok(rejected(a3.off.o).includes('arrive:world_rule'));
    assert.ok(!a3.off.o.state.scene.present.includes('npc.maren'));
});

test('D1 rest_in_town: a sleep after his way within the town is booked as told; after a journey out of the town it still waits for the arrival', async () => {
    const plan = (to, newName) => [
        { seq: 1, type: 'go', to: to ? to : { new: newName }, quote: 'i go up to my room' },
        { seq: 2, type: 'activity', kind: 'sleep', what: null, minutes: null, until: 'morning', watch: null, shelter: null, quote: 'sleep until morning' },
    ];
    const play = (commands) => playTurn(U22.slice(0, 15), '*i go up to my room and sleep until morning*', 'Alaric went up and slept.', { plan: [PLAN(commands)], extract: [EXTRACT({ scene: null, expected: {}, deltas: [] })] });
    const r = await pair('rest_in_town', () => play(plan(null, 'my room')));
    assert.ok(resolved(r.on).some((x) => /^activity:(resolved|authorized)/.test(x)), resolved(r.on).join(' '));
    assert.ok(resolved(r.off).includes('activity:refused(arrival pending)'), resolved(r.off).join(' '));
    const away = await cont({ rest_in_town: true }, () => play(plan('realm.duskreach.tannery_run_west_bank_of_ashbridge', null)));
    // out of the town the sleep is not booked before the way: it waits for the arrival (here PULSE halts that road first)
    assert.ok(resolved(away).some((x) => /^activity:refused\((?:arrival pending|road halted)\)$/.test(x)), resolved(away).join(' '));
});

test('D2 search_there (cycle 2): a search after his way to a known place of the town is resolved there now; after a way to a new place or out of the town it waits for the arrival', async () => {
    const chat = U22.slice(0, 21); // the east gate is known (reported by Maren)
    const plan = (to) => [
        { seq: 1, type: 'go', to, quote: 'i walk over to the east gate' },
        { seq: 2, type: 'activity', kind: 'search', what: 'the gatehouse ground for tracks', minutes: null, until: null, quote: 'search the ground there for tracks' },
    ];
    const play = (commands) => playTurn(chat, '*i walk over to the east gate and search the ground there for tracks*', 'Alaric walked over.', { plan: [PLAN(commands)], extract: [EXTRACT({ scene: null, expected: {}, deltas: [] })] });
    const r = await pair('search_there', () => play(plan('loc.ashbridge.east_gate')));
    const search = (t) => (t.chat[t.u].extra?.avereth?.events || []).filter((e) => e.t === 'cmd.resolved' && e.d.type === 'activity').map((e) => `${e.d.status}${e.d.reason ? `(${e.d.reason})` : ''}`);
    const checks = (t) => (t.chat[t.u].extra?.avereth?.events || []).filter((e) => e.t === 'check.recorded' && e.d.search);
    assert.deepEqual(search(r.on), ['authorized']);
    assert.equal(checks(r.on)[0]?.d.at, 'loc.ashbridge.east_gate', 'the search is of the place his way goes to');
    assert.deepEqual(search(r.off), ['refused(arrival pending)']);
    for (const to of [{ new: 'the old tannery' }, 'realm.duskreach.tannery_run_west_bank_of_ashbridge']) {
        const x = await cont({ search_there: true }, () => play(plan(to)));
        assert.ok(search(x).every((v) => /^refused\((?:arrival pending|road halted)\)$/.test(v)), `${JSON.stringify(to)}: ${search(x)}`);
    }
});

test('candidate off = C-offen2: every switch off folds the W1 and G1 turns exactly as with the switches absent', async () => {
    const allOff = Object.fromEntries(SWITCHES.map((k) => [k, false]));
    const run = () => turn(U22.slice(0, 7), '*i wait by the counter*', 'Alaric followed the clerk\'s nod through the door behind the counter into the records room.', [],
        { scene: null, expected: {}, deltas: [arrive({ new: { name: 'records room', kind: 'interior', parent: HALL } }, 'through the door behind the counter into the records room')] });
    const a = await cont(allOff, run);
    const before = content.rules.continuity;
    delete content.rules.continuity;
    let b;
    try { b = await run(); } finally { content.rules.continuity = before; }
    assert.equal(JSON.stringify(foldChat(a.t.chat).state.places), JSON.stringify(foldChat(b.t.chat).state.places));
    assert.deepEqual(rejected(a.o), rejected(b.o));
});
