// .286 continuity rules taken over from the OPT candidate K2 (branch experiment/abc2-reise, 337acff1; main:
// recherche/AVERETH_OPT_REISEKONTINUITAET.md §4, GPT counter-review §15) as plain product rules, without switches. Each rule
// has its positive case from the natural runs and the protection cases of the GPT review (GPT-OPT-01 to 04) over the full data
// path (planner answer, reply, extractor answer, fold, save round trip). Not taken over: W1 (a room change without his own
// step: player sovereignty, user12_travel) and B1 (visited places in the catalog: no own benefit shown, deferred).
import test from 'node:test';
import assert from 'node:assert/strict';
import { content, loadChat, playTurn, observe, PLAN, EXTRACT } from '../helpers/movement_chain.js';
import { guardCommands } from '../../src/v4/agency.js';
import { tolerantJson } from '../../src/delta.js';
import { resolvePlaceRef } from '../../src/v4/place_book.js';
import { foldChat } from '../../src/host.js';

const U22 = loadChat(new URL('../v4/fixtures/user22_277.jsonl.gz', import.meta.url));
const HALL = 'loc.ashbridge.guild_hall';
const GATE = 'loc.ashbridge.east_gate';
const rejected = (o) => (o.record?.rejected || []).map((x) => `${x.type}:${x.rule}`);
const created = (o) => (o.record?.events || []).filter((e) => e.t === 'place.created').map((e) => e.d.place);
const playerEvents = (t) => t.chat[t.u].extra?.avereth?.events || [];
const resolved = (t) => playerEvents(t).filter((e) => e.t === 'cmd.resolved').map((e) => `${e.d.type}:${e.d.status}${e.d.reason ? `(${e.d.reason})` : ''}`);
const turn = async (chat, player, prose, commands, report) => {
    const t = await playTurn(chat, player, prose, { plan: [PLAN(commands)], extract: [EXTRACT(report)] });
    return { t, o: await observe(t.chat, t.x) };
};
const arrive = (at, evidence, extra = {}) => ({ seq: 1, type: 'arrive', at, evidence, open: true, forced_by: null, with: null, realizes: null, step: null, ...extra });
/** A copy of a chat whose last record carries some more events (a place, a feature, a person the case needs). */
const withEvents = (chat, ...events) => { const c = structuredClone(chat); c.findLast((m) => Array.isArray(m.extra?.avereth?.events)).extra.avereth.events.push(...events); return c; };
const site = (id, name, parent, extra = {}) => ({ t: 'place.created', d: { place: { id, name, kind: 'site', parent, realm: 'realm.duskreach', tags: [], by: 'reply', ...extra } } });

// ------------------------------------------------------------------------------------------------ Q1, let's
test('Q1: a question in a later clause keeps the way quoted before it; a way asked, weighed or set on a condition stays dropped, and so does every other deed beside a question', () => {
    const go = (m, q) => guardCommands(m, [{ seq: 1, type: 'go', to: 'loc.x', quote: q }], { present: [] });
    // the natural cases (CM-s285 T98, T152)
    for (const [m, q] of [
        ['"Agreed. But the cold\'s driving me back to town tonight; shall I fetch you at dawn on the way?"', "the cold's driving me back to town tonight"],
        ['I push open the gate and walk toward their fire so they can see me, calling: hello there — have either of you seen Dunny this evening?', 'I push open the gate and walk toward their fire so they can see me'],
        ['I go back to the inn: is the cook still up?', 'I go back to the inn'],
    ]) assert.equal(go(m, q).kept.length, 1, m);
    // protection: the deed's own clause is the question, carries the question mark, or opens with a question word
    for (const [m, q] of [
        ['Shall we go to the mill; or should we wait here?', 'go to the mill'],
        ['Can I walk with you to the hall - is it far?', 'walk with you to the hall'],
        ['I head to the market, right?', 'I head to the market'],
        ['Should I go back to the inn?', 'go back to the inn'],
        ['Do I go back to the inn: or stay?', 'go back to the inn'],
    ]) assert.equal(go(m, q).dropped[0]?.rule, 'question', m);
    // a question that weighs the deed itself keeps the whole sentence a question (review K4, finding 5)
    for (const [m, q] of [
        ['I go back to the inn; or should I stay with the cart?', 'I go back to the inn'],
        ['I head down to the mill - or would it be better to wait for morning?', 'I head down to the mill'],
        ['I walk to the gate: or is that a bad idea?', 'I walk to the gate'],
        ['I walk to the gate: is that wise?', 'I walk to the gate'],
    ]) assert.equal(go(m, q).dropped[0]?.rule, 'question', m);
    // a condition and a negation are no deed now, as before
    assert.equal(go("If the rain stops I'll go to the mill; is that wise?", "I'll go to the mill").kept.length, 0);
    assert.equal(go("I won't go to the mill; shall we wait?", 'go to the mill').kept.length, 0);
    // only his ways: an acceptance with a question beside it keeps the whole sentence's protection (.185 T22)
    const accept = guardCommands('I wonder whether I should accept the Mossback contract — and what does it pay?', [{ seq: 1, type: 'quest.accept', quest: 'quest.x', quote: 'I wonder whether I should accept the Mossback contract' }], { present: [] });
    assert.equal(accept.kept.length, 0);
});

test("let's is his own first person: his proposal to go is his step; the same words in someone else's mouth or asked are not", () => {
    const present = [{ id: 'npc.maren', names: ['maren', 'clerk'] }];
    const go = (m, q) => guardCommands(m, [{ seq: 1, type: 'go', to: 'loc.x', quote: q }], { present });
    assert.equal(go("Let's head down to the mill before it gets dark.", "Let's head down to the mill").kept.length, 1);
    assert.equal(go('"Let\'s head down to the mill," says Maren.', "Let's head down to the mill").kept.length, 0, 'her words');
    assert.equal(go("Let's head down to the mill?", "Let's head down to the mill").dropped[0]?.rule, 'question');
});

// ------------------------------------------------------------------------------------------------ JSON balancer
test('the JSON balancer drops a stray closer of the other kind (live C2-s285 T48); the repaired answer is validated as any other', () => {
    const raw = '{"scene":null,"expected":{},"deltas":[{"seq":1,"type":"fact","s":"pc","p":"saw","o":"the weir","evidence":"he saw the weir"}}]}';
    const a = tolerantJson(raw).value;
    assert.equal(a.deltas.length, 1);
    assert.equal(a.deltas[0].o, 'the weir');
    // a well-formed answer is unchanged; strings keep their brackets
    const ok = '{"scene":null,"expected":{},"deltas":[{"seq":1,"type":"fact","s":"pc","p":"saw","o":"a sign: ]} closed","evidence":"x"}]}';
    assert.deepEqual(tolerantJson(ok).value, JSON.parse(ok));
    // where the innermost bracket's own closer is missing, nothing is guessed: no answer whose rest moved into the wrong container
    // (the delta's with list swallowing the next delta, the top-level keys inside the last delta); it goes to the repair
    for (const bad of [
        '{"scene":null,"expected":{},"deltas":[{"seq":1,"type":"arrive","at":"loc.x","with":["npc.maren"},{"seq":2,"type":"object.move","object":"obj.a","to":"pc"}]}',
        '{"deltas":[{"seq":1,"type":"arrive","at":"loc.ashbridge.east_gate","evidence":"he walked to the gate"],"scene":"loc.ashbridge.east_gate","expected":{"1":{"arrived":true}}}',
    ]) {
        const r = tolerantJson(bad).value;
        assert.ok(!r || (Array.isArray(r.deltas) && r.deltas.every((d) => !Array.isArray(d.with) || d.with.every((w) => typeof w === 'string')) && !r.deltas.some((d) => 'scene' in d && 'expected' in d)), JSON.stringify(r));
    }
});

// ------------------------------------------------------------------------------------------------ G1
test('G1: open country the report hangs in a place of the town is an open site of the town (Arch-Paket 2: in the town itself); hung in the town itself or in the realm it stays wilderness of the realm (Run16 T35)', async () => {
    const go = [{ seq: 1, type: 'go', to: { new: 'the mud flats behind the hall' }, quote: 'i walk out to the mud flats behind the hall' }];
    const told = 'Alaric went round the back of the hall and down the slope to the mud flats behind the hall, where the reeds began.';
    const play = (parent) => turn(U22.slice(0, 7), '*i walk out to the mud flats behind the hall*', told, go,
        { scene: null, expected: {}, deltas: [arrive({ new: { name: 'mud flats behind the hall', kind: 'wilderness', parent } }, 'down the slope to the mud flats behind the hall')] });
    const inHall = await play(HALL);
    const p = created(inHall.o).find((x) => /mud flats/.test(x.name));
    // Arch-Paket 2 (Fachplan §13.3.1): a persistent place hangs in exactly one settlement – hung in a place of the town, the
    // open site lies in the town itself (.286: in the hall)
    assert.deepEqual([p.kind, p.parent], ['site', 'loc.ashbridge']);
    assert.equal(inHall.o.state.scene.at, p.id);
    for (const parent of ['loc.ashbridge', 'realm.duskreach']) {
        const x = await play(parent);
        const w = created(x.o).find((q) => /mud flats/.test(q.name));
        assert.deepEqual([w.kind, w.parent], ['wilderness', 'realm.duskreach'], parent);
    }
});

// ------------------------------------------------------------------------------------------------ B2, B3 (GPT-OPT-04)
test('B3: a known place\'s full name with a locative tail is that place; its landmark, another class (a settlement, a place by the town), two candidates stay new (GPT-OPT-04)', async () => {
    const chat = U22.slice(0, 21); // the east gate is known (reported by Maren)
    const play = (c, name, kind = 'site', parent = 'loc.ashbridge') => turn(c, `*i walk over to the ${name}*`, `Alaric crossed the square and came to the ${name}, where carts queued for the toll.`,
        [{ seq: 1, type: 'go', to: { new: name }, quote: `i walk over to the ${name}` }],
        { scene: null, expected: {}, deltas: [arrive({ new: { name, kind, parent } }, `came to the ${name}`)] });
    const head = await play(chat, 'east gate by the toll house');
    assert.equal(head.o.state.scene.at, GATE);
    assert.ok(!created(head.o).length, 'no second place');
    // its landmark: a place that names the gate only as where it lies
    const landmark = await play(chat, 'toll house by the east gate');
    assert.equal(landmark.o.state.scene.at, 'loc.ashbridge.toll_house_by_the_east_gate');
    // a place by the town is never the town (no settlement for a site)
    const byTown = await play(chat, 'Ashbridge by the river', 'site', 'realm.duskreach');
    assert.notEqual(byTown.o.state.scene.at, 'loc.ashbridge');
    // two known places with that head: neither is taken
    const two = withEvents(chat, site('loc.ashbridge.mill_row', 'Mill Row', 'loc.ashbridge'), site('loc.ashbridge.the_tannery.mill_row', 'Mill Row', 'loc.ashbridge.the_tannery'));
    const amb = await play(two, 'Mill Row by the river');
    assert.ok(!['loc.ashbridge.mill_row', 'loc.ashbridge.the_tannery.mill_row'].includes(amb.o.state.scene.at));
});

test('B3 at the place book (resolvePlaceRef): a new settlement is only a known settlement of the realm, never a site of that name; a generic head and two places of one head are neither; B2 not taken over: a report\'s leading name is no name of the place (GPT-OPT-04, review K4 findings 3 and 6)', () => {
    const state = (...places) => ({ scene: { at: 'loc.ashbridge.guild_hall', present: ['pc'] }, places: Object.fromEntries([
        { id: 'realm.duskreach', name: 'Duskreach', kind: 'realm', parent: null, realm: 'realm.duskreach' },
        { id: 'loc.ashbridge', name: 'Ashbridge', kind: 'settlement', parent: 'realm.duskreach', realm: 'realm.duskreach' },
        { id: 'loc.ashbridge.guild_hall', name: 'Guild hall', kind: 'site', parent: 'loc.ashbridge', realm: 'realm.duskreach' },
        ...places].map((p) => [p.id, { tags: [], ...p }])) });
    const reach = (kind) => ({ id: 'loc.millers_reach', name: "Miller's Reach", kind, parent: 'realm.duskreach', realm: 'realm.duskreach' });
    const town = { new: { name: "Miller's Reach up the road", kind: 'settlement' } };
    assert.deepEqual(resolvePlaceRef(state(reach('settlement')), town, { from: 'realm.duskreach' }), { existing: 'loc.millers_reach' });
    assert.ok(resolvePlaceRef(state(reach('site')), town, { from: 'realm.duskreach' }).new, 'a site of that name is another class');
    // a place by the town is never the town
    assert.ok(resolvePlaceRef(state(), { new: { name: 'Ashbridge by the river', kind: 'site' } }, { from: 'realm.duskreach' }).new);
    // two places of the one head: neither
    const row = (id, parent) => ({ id, name: 'Mill Row', kind: 'site', parent, realm: 'realm.duskreach' });
    const two = state(row('loc.ashbridge.mill_row', 'loc.ashbridge'), { id: 'loc.ashbridge.tannery', name: 'the tannery', kind: 'site', parent: 'loc.ashbridge', realm: 'realm.duskreach' }, row('loc.ashbridge.tannery.mill_row', 'loc.ashbridge.tannery'));
    const amb = resolvePlaceRef(two, { new: { name: 'Mill Row by the river', kind: 'site' } }, { from: 'loc.ashbridge' });
    assert.ok(!amb.existing, JSON.stringify(amb));
    // a generic head is no name of its own: the old well behind the chapel is another well than the one by the market
    const well = state({ id: 'loc.ashbridge.the_old_well', name: 'the old well', kind: 'site', parent: 'loc.ashbridge', realm: 'realm.duskreach' });
    for (const name of ['the old well behind the chapel', 'the old well by the tannery', 'the old well down by the river'])
        assert.ok(resolvePlaceRef(well, { new: { name, kind: 'site' } }, { from: 'loc.ashbridge' }).new, name);
    // B2 (a report's leading proper name names the place) is not taken over: directions often lead with the road or gate they
    // start from – "Miller's Lane, the third house past the well" is no name of Old Tam's house
    const told = (id, name, where) => ({ id, name, kind: 'site', parent: 'loc.ashbridge', realm: 'realm.duskreach', reports: [{ where, by: 'npc.maren', turn: 1 }] });
    assert.ok(resolvePlaceRef(state(told('loc.ashbridge.tam', "Old Tam's house", "Miller's Lane, the third house past the well")), { new: { name: "Miller's Lane", kind: 'site' } }, { from: 'loc.ashbridge' }).new);
});

// ------------------------------------------------------------------------------------------------ A1, A3 (GPT-OPT-03)
const MAREN_NEW = { seq: 1, type: 'person.new', ref: 'npc.maren', name: 'Maren', role: 'clerk', desc: ['desk clerk'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null, unseen: null };
const recordsRoom = (chat) => turn(chat, '*i go through into the records room*', 'Alaric followed the clerk\'s nod through the door behind the counter into the records room, where ledgers stood in rows.',
    [{ seq: 1, type: 'go', to: { new: 'the records room' }, relation: 'enter', quote: 'i go through into the records room' }],
    { scene: null, expected: {}, deltas: [arrive({ new: { name: 'records room', kind: 'interior', parent: HALL } }, 'through the door behind the counter into the records room')] });
const lampMarket = (chat) => turn(chat, '*i walk out to the lamp market*', 'Alaric walked out of the hall and stood at the lamp market among the stalls.',
    [{ seq: 1, type: 'go', to: { new: 'the lamp market' }, quote: 'i walk out to the lamp market' }],
    { scene: null, expected: {}, deltas: [arrive({ new: { name: 'the lamp market', kind: 'site', parent: 'loc.ashbridge' } }, 'walked out of the hall and stood at the lamp market')] });

test('A1 (narrow): a known person booked at the building he is in, reported as new, is entered – her return, not a second person; out at another place of the town she is there too, still the one person (ENT-323, protect107; Arch-P5: no refusal)', async () => {
    const chat0 = U22.slice(0, 15); // Maren present at the hall counter
    const room = await recordsRoom(chat0);
    // Arch-Paket 2 (Fachplan §13.3.3): the records room is the hall's told inside – he is in the hall (.286: a room of its own,
    // Maren not with him there); Maren, reported as new, is still the one Maren
    assert.equal(room.o.state.scene.at, HALL);
    assert.ok(!Object.values(room.o.state.places).some((p) => /records room/.test(p.name)), 'no room of its own');
    const back = await turn(room.t.chat, '*i read the ledgers*', 'Maren came in after him with a candle and set it on the shelf beside the ledgers.', [], { scene: null, expected: {}, deltas: [MAREN_NEW] });
    assert.ok(back.o.state.scene.present.includes('npc.maren'));
    assert.ok(!rejected(back.o).includes('person.new:npc_continuity'));
    assert.equal(Object.values(back.o.state.entities).filter((e) => e.name === 'Maren').length, 1, 'no second Maren');
    const out = await lampMarket(chat0);
    const far = await turn(out.t.chat, '*i wait at the stall*', 'Maren came out of the hall after him, a sheet of paper in her hand, and stopped at the stall beside him.', [], { scene: null, expected: {}, deltas: [MAREN_NEW] });
    // Arch-P5 (Fachplan §13.1 class V, §13.8 "N-Ablehnungen"): who is present follows the narration – she came out after him and
    // is at the stall; the refusal person.new:npc_continuity is gone (category B). What stays: she is the one Maren, not a second.
    assert.ok(far.o.state.scene.present.includes('npc.maren'));
    assert.ok(!rejected(far.o).includes('person.new:npc_continuity'));
    assert.equal(Object.values(far.o.state.entities).filter((e) => e.name === 'Maren').length, 1, 'no second Maren out there either');
    // the dead do not come back that way either (Arch-Paket 2: she died in the hall he is in, so her body is there – she stays
    // dead and no second Maren is made; .286 checked her absence from the records room)
    const dead = withEvents(room.t.chat, { t: 'entity.status', d: { id: 'npc.maren', status: 'dead' } });
    const ghost = await turn(dead, '*i read the ledgers*', 'Maren came in after him with a candle.', [], { scene: null, expected: {}, deltas: [MAREN_NEW] });
    assert.equal(ghost.o.state.entities['npc.maren'].status, 'dead');
    assert.equal(Object.values(ghost.o.state.entities).filter((e) => e.name === 'Maren').length, 1, 'no second Maren');
});

test('A3: someone the report has "with" him whose recorded place is the destination is there when he arrives; the dead, one waiting elsewhere in his party, one bound to another place stay as they are (GPT-OPT-03)', async () => {
    const chat0 = U22.slice(0, 15);
    const out = await lampMarket(chat0);
    // Arch-P5 (category D, old mock format): the old contract's arrive.with is no line of the current one (src/v4/extract.js:
    // the go's answer line carries with, Arch-Paket 4); the scripted answer is given as that JSON line itself (the adapter
    // tools/extract_adapter.mjs drops arrive.with – 4 recorded batch answers, presence only, class V)
    const hall = (chat) => turn(chat, '*i walk back to the hall*', 'Alaric walked back into the hall; Maren was at the counter again, sorting the morning notices.',
        [{ seq: 1, type: 'go', to: HALL, quote: 'i walk back to the hall' }],
        JSON.stringify({ type: 'answer', step: '1', with: ['npc.maren'] }));
    const a3 = await hall(out.t.chat);
    assert.equal(a3.o.state.scene.at, HALL);
    assert.ok(a3.o.state.scene.present.includes('npc.maren'));
    assert.ok(!rejected(a3.o).some((x) => /world_rule/.test(x)), rejected(a3.o).join(' '));
    // the dead
    const dead = await hall(withEvents(out.t.chat, { t: 'entity.status', d: { id: 'npc.maren', status: 'dead' } }));
    assert.ok(!dead.o.state.scene.present.includes('npc.maren'));
    // booked elsewhere (the report's "with" is no move of hers): refused as before
    const moved = await hall(withEvents(out.t.chat, { t: 'entity.updated', d: { id: 'npc.maren', set: { at: 'loc.ashbridge.the_lamp_market' } } }));
    assert.ok(!moved.o.state.scene.present.includes('npc.maren'));
    assert.ok(rejected(moved.o).includes('expected:world_rule'), rejected(moved.o).join(' '));
});

// ------------------------------------------------------------------------------------------------ D1 (GPT-OPT-02)
test('D1: a rest or sleep after his granted way to a place of the town is booked as told; after a way by words only to a place not known yet (K1-02/R05: the story books that arrival), out of the town, waiting for a prerequisite or on an unsettled bed it waits (GPT-OPT-02, review K4 finding 1)', async () => {
    const rest = { seq: 2, type: 'activity', kind: 'rest', what: null, minutes: 60, until: null, watch: null, shelter: null, quote: 'rest there an hour' };
    const sleep = { seq: 2, type: 'activity', kind: 'sleep', what: null, minutes: null, until: 'morning', watch: null, shelter: null, quote: 'sleep until morning' };
    // (before Dole joins him – a way of his with a companion of a contract's journey along is that journey, mode continue – with
    // the east gate known as a place of the town)
    const before = withEvents(U22.slice(0, 15), site(GATE, 'east gate', 'loc.ashbridge'));
    const play = (go, act = rest, chat = before) => playTurn(chat, `*i go there and ${act.quote}*`, 'Alaric went and rested.', { plan: [PLAN([{ seq: 1, type: 'go', quote: 'i go there', ...go }, act])], extract: [EXTRACT({ scene: null, expected: {}, deltas: [] })] });
    const rested = (t, why) => playerEvents(t).some((e) => e.t === 'time.advanced' && e.d.why === why);
    // a known place of the town (the east gate): booked now, the hour passes
    const gate = await play({ to: GATE });
    assert.ok(resolved(gate).some((x) => /^activity:resolved/.test(x)), resolved(gate).join(' '));
    assert.ok(rested(gate, 'rest'));
    // Arch-P5 (Fachplan §13.4 default arrival, §13.4.3; category C): a way by words only to a place not known yet is no way the
    // engine books ('place not known yet': where the story shows him get there, he is there, the report's place line books
    // it). Korrekturrunde 1 (K1-02, CLAUDE-ARCH-R05): the sleep after it is at that place, whose arrival only the story books –
    // it waits as after any open way: no night before an arrival nobody booked, and no way time of the reply after his waking
    // (until K1: the night booked with his message, before the report placed him – W-rueckkehr-npc-identitaet). No room of
    // his ("my room" with no lodging booked) changes that
    for (const to of [{ new: 'the old watchtower on the north ridge' }, { new: 'my room' }]) {
        const x = await play({ to }, sleep);
        assert.ok(resolved(x).includes('go:resolved(place not known yet)'), `${JSON.stringify(to)}: ${resolved(x).join(' ')}`);
        assert.ok(resolved(x).includes('activity:refused(arrival pending)'), `${JSON.stringify(to)}: ${resolved(x).join(' ')}`);
        assert.ok(!playerEvents(x).some((e) => e.t === 'time.advanced'), 'no night and no travel time before the story books the arrival');
    }
    const away = await play({ to: 'realm.duskreach.tannery_run_west_bank_of_ashbridge' }, sleep);
    assert.ok(resolved(away).some((x) => /^activity:refused\((?:arrival pending|road halted)\)$/.test(x)), resolved(away).join(' '));
    const waits = await play({ to: GATE, after: 'the maid brings the key' });
    // Korrekturrunde 1 (K1-01): a way only after something he waits for is open; what follows at its end is his decision of
    // the next turn (until K1: refused as 'arrival pending', the same NOT DONE)
    assert.ok(resolved(waits).includes('activity:refused(way conditional)'), resolved(waits).join(' '));
    assert.ok(!rested(waits, 'rest'), 'no rest before the arrival');
    // a bed of this message not settled yet (b18-rogue#267: a hammock bought on arrival, its price to be named) keeps it waiting
    const hammock = await playTurn(before, "*i walk to the east gate and pay 1 gold for a hammock in the gatehouse loft, then sleep until morning*", 'Alaric went.',
        { plan: [PLAN([{ seq: 1, type: 'go', to: GATE, quote: 'i walk to the east gate' },
            { seq: 2, type: 'buy', what: 'a hammock in the gatehouse loft', from: null, qty: null, max_gold: 1, any_price: false, quote: 'pay 1 gold for a hammock in the gatehouse loft' },
            { ...sleep, seq: 3, needs: 2, quote: 'then sleep until morning' }])], extract: [EXTRACT({ scene: null, expected: {}, deltas: [] })] });
    assert.ok(resolved(hammock).some((x) => /^activity:refused/.test(x)), resolved(hammock).join(' '));
    assert.ok(!rested(hammock, 'sleep'), 'no night on an unsettled bed');
});

// GPT-286-01 (GPT counter-review of .286, main: recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md §13.4): his granted way
// to a known room of the town whose way in a locked door bars (an active obstacle on the recorded way, which the go handler
// leaves to the arrival check, world.js wayRefused) booked the night with his message – 1355 minutes and the pause – while
// the reply's arrival was refused and he stayed in the hall. The rest waits for the arrival where the way in is barred
// (movement.js thresholdBar, the arrival check's own rule); an open door or an open way round keeps "go and sleep" one turn.
// Arch-P5 (§13.8): the arrival check of rooms of ordinary buildings is removed (thresholdBar and wayRefused with it); the
// inconsistency GPT-286-01 found (a night booked where he is not) cannot recur – way and night are booked together.
test('GPT-286-01: his way and his night agree – where the night is booked he is, once; an open door, a locked door of an ordinary building (Arch-P5: no arrival check of rooms), an open way round and a sleep where he stands are booked as told, once', async () => {
    const DORM = 'loc.ashbridge.guild_hall.dormitory';
    const SIDE = 'loc.ashbridge.guild_hall.side_passage';
    const since = { turn: 1, minute: 0 };
    const room = (id, name) => ({ t: 'place.created', d: { place: { id, name, kind: 'interior', parent: HALL, realm: 'realm.duskreach', tags: [], by: 'reply' } } });
    const door = (status) => ({ t: 'feature.set', d: { feature: { id: 'feat.dorm_door', at: HALL, name: 'locked dormitory door', kind: 'obstacle', hidden: false, status, trigger: null, on: null, stat: null, difficulty: null, harm: null, since } } });
    const way = (id, a, b, name, feature = null) => ({ t: 'link.set', d: { link: { id, a, b, name, both: true, hidden: false, feature, dir: null, since, found: { ...since, how: 'seen' }, by: 'reply' } } });
    const hall = (status, ...more) => withEvents(U22.slice(0, 15), room(DORM, 'the dormitory'), door(status), way('link.dorm', HALL, DORM, 'dormitory door', 'feat.dorm_door'), ...more);
    const SLEEP = { seq: 2, type: 'activity', kind: 'sleep', what: null, minutes: null, until: 'morning', watch: null, shelter: null, quote: 'sleep until morning' };
    const intoDorm = [arrive(DORM, 'Alaric went into the dormitory')];
    const play = (chat, deltas, cmds = [{ seq: 1, type: 'go', to: DORM, quote: 'i go to the dormitory' }, SLEEP]) =>
        turn(chat, '*i go to the dormitory and sleep until morning*', 'Alaric went to the dormitory and slept until morning.', cmds, { scene: null, expected: {}, deltas });
    const nights = (r) => [...playerEvents(r.t), ...(r.o.record?.events || [])].filter((e) => e.t === 'time.advanced' && e.d.why === 'sleep');
    const pause = (r) => playerEvents(r.t).some((e) => e.t === 'pulse.rolled' && e.d.exposure === 'pause');
    // the door open: his way and his night in one turn, booked once, where the story has him
    const open = await play(hall('resolved'), intoDorm);
    assert.ok(resolved(open.t).includes('activity:resolved'), resolved(open.t).join(' '));
    assert.equal(nights(open).length, 1, 'one night');
    assert.equal(open.o.state.scene.at, DORM);
    // Arch-P5 (Fachplan §13.8: the arrival check of rooms of ordinary buildings and its passage refusal are removed; category
    // B): a locked door of an ordinary building's room bars nothing the engine books (no Dungeon, §13.1 P covers only a
    // Dungeon's structure and access). What .286 secured stays (category P): his way and his night agree – where the night is
    // booked, he is; the night is booked once, the pause rolled once; reported or not (the default arrival, §13.4), the same
    for (const [label, deltas] of [['arrival reported', intoDorm], ['no arrival reported', []]]) {
        const locked = await play(hall('active'), deltas);
        assert.ok(resolved(locked.t).includes('activity:resolved'), `${label}: ${resolved(locked.t).join(' ')}`);
        assert.equal(nights(locked).length, 1, `${label}: one night`);
        assert.equal(playerEvents(locked.t).filter((e) => e.t === 'pulse.rolled' && e.d.exposure === 'pause').length, 1, `${label}: one pause`);
        assert.equal(locked.o.state.scene.at, DORM, `${label}: he sleeps where the night is booked`);
        assert.ok(!(locked.o.record.rejected || []).some((x) => x.rule === 'passage'), `${label}: no passage refusal`);
        assert.deepEqual(locked.o.errors, []);
        assert.equal(JSON.stringify(locked.o.reloaded), JSON.stringify(locked.o.state), `${label}: the save round trip`);
    }
    // an open way round from the hall (the side passage) – the locked door bars nothing: one turn, as told
    const round = await play(hall('active', room(SIDE, 'side passage'), way('link.side_a', HALL, SIDE, 'archway'), way('link.side_b', SIDE, DORM, 'back door')), intoDorm);
    assert.ok(resolved(round.t).includes('activity:resolved'), resolved(round.t).join(' '));
    assert.equal(nights(round).length, 1);
    assert.equal(round.o.state.scene.at, DORM);
    // a sleep where he stands, no way of his: the locked door elsewhere holds up nothing
    const here = await turn(hall('active'), '*i sleep here until morning*', 'Alaric slept on a bench of the hall until morning.', [{ ...SLEEP, seq: 1, quote: 'i sleep here until morning' }], { scene: null, expected: {}, deltas: [] });
    assert.ok(resolved(here.t).includes('activity:resolved'), resolved(here.t).join(' '));
    assert.equal(nights(here).length, 1);
});

// ------------------------------------------------------------------------------------------------ D2 (GPT-OPT-01)
const HIDDEN = { t: 'feature.set', d: { feature: { id: 'feat.gate_loose_stone', at: GATE, name: 'a loose stone in the gatehouse wall', kind: 'obstacle', hidden: true, status: 'active', trigger: null, on: null, stat: null, difficulty: null, harm: null, since: 1, found: null, history: [] } } };
const D2_PLAN = (to) => [
    { seq: 1, type: 'go', to, quote: 'i walk over to the east gate' },
    { seq: 2, type: 'activity', kind: 'search', what: 'the gatehouse wall for a loose stone', minutes: null, until: null, quote: 'search the gatehouse wall there' },
];
// (Arch-P5: deltas of the old contract, or the JSON lines of the current one as text)
const d2 = (chat, to, deltas, prose = 'Alaric walked over to the east gate and ran his hands along the gatehouse wall.') =>
    turn(chat, '*i walk over to the east gate and search the gatehouse wall there*', prose, D2_PLAN(to), typeof deltas === 'string' ? deltas : { scene: null, expected: {}, deltas });
/** Run fn with the check's moderate opposition set (SURE: every search succeeds; the content's own afterwards). */
async function sure(fn) {
    const was = content.rules.checks.difficulty_scores.moderate;
    content.rules.checks.difficulty_scores.moderate = 0.0001;
    try { return await fn(); } finally { content.rules.checks.difficulty_scores.moderate = was; }
}

test('D2: his search after his way to a known place of the town is rolled with his message and booked on his arrival there – the hidden stone found, the search recorded there; without the arrival nothing is found or recorded, the next reply hears it, the place can be searched again (GPT-OPT-01)', async () => {
    const chat = withEvents(U22.slice(0, 21), HIDDEN);
    // arrival at the gate: the find and the record are booked in the reply, at the gate
    const there = await sure(() => d2(chat, GATE, [arrive(GATE, 'Alaric walked over to the east gate')]));
    assert.deepEqual(resolved(there.t).filter((x) => x.startsWith('activity')), ['activity:authorized']);
    assert.ok(!playerEvents(there.t).some((e) => e.t === 'check.recorded' || e.t === 'feature.set'), 'nothing booked with his message');
    assert.equal(there.o.state.scene.at, GATE);
    const searched = (there.o.state.searches || []).filter((x) => x.at === GATE);
    assert.equal(searched.length, 1, 'the search is recorded at the gate');
    assert.equal(there.o.state.features['feat.gate_loose_stone'].hidden, false, 'the stone is found there');
    assert.ok((there.o.record.events || []).some((e) => e.t === 'cmd.completed' && e.d.seq === 2 && e.d.ok));
    assert.match(there.t.prep.context.text, /SEARCHES .* at east gate, once he is there/i);
    // no arrival (the reply leaves him at the hall): nothing found, nothing recorded, the step expires and is said
    // Arch-P5 (Fachplan §13.4 default arrival; category C): his way arrives unless the report ends it – the reply that leaves
    // him at the hall is reported as the halt of step 1 (a JSON line of the current contract), not by the missing arrive
    const none = await sure(() => d2(chat, GATE, JSON.stringify({ type: 'halt', step: 1 }), 'Alaric meant to go to the gate, but the clerk called him back to the counter.'));
    assert.notEqual(none.o.state.scene.at, GATE);
    assert.equal((none.o.state.searches || []).filter((x) => x.at === GATE).length, 0);
    assert.equal(none.o.state.features['feat.gate_loose_stone'].hidden, true, 'the stone stays hidden');
    assert.ok((none.o.record.events || []).some((e) => e.t === 'cmd.expired' && e.d.seq === 2));
    assert.ok(none.o.record.corrections.some((l) => /did not get to east gate.*search there did not happen/i.test(l)), none.o.record.corrections.join(' | '));
    // the same search later is a new one (no "searched already" for a search that never happened)
    const again = await d2(none.t.chat, GATE, [arrive(GATE, 'Alaric walked over to the east gate')]);
    assert.ok(!resolved(again.t).some((x) => /searched already/.test(x)), resolved(again.t).join(' '));
    // an arrival somewhere else than the gate books nothing of it either (Arch-P5: the halt of step 1 and the place the reply
    // shows him at, as JSON lines; category C/D)
    const elsewhere = await sure(() => d2(chat, GATE, [JSON.stringify({ type: 'halt', step: 1 }), JSON.stringify({ type: 'place', ref: 'the lamp market', name: 'the lamp market', kind: 'site', known: 'here', parent: 'loc.ashbridge', alaric_here: true })].join('\n'), 'Alaric walked over'));
    assert.notEqual(elsewhere.o.state.scene.at, GATE);
    assert.equal((elsewhere.o.state.searches || []).filter((x) => x.at === GATE).length, 0);
    assert.ok(!(elsewhere.o.state.searches || []).some((x) => x.at === elsewhere.o.state.scene.at), 'not booked where he did get either');
});

test('D2 protections: a way to a far place or the whole town is coupled and the search runs there (Arch-P5, §13.4.2: was "waits for the arrival"); after a way to a new place it is rolled, but no search of the place he leaves; the save round trip keeps the held search', async () => {
    const chat = withEvents(U22.slice(0, 21), HIDDEN);
    // Arch-P5 (category C, §13.4.2/§13.8; Arch-P5 fix, src/v4/commands.js bookCoupledWay): a way to a known place – a far one
    // out on the land, the whole town – with his search at its end is coupled now: it arrives with his message at the flat time
    // of a way (60 elsewhere, 15 in the town he stands in) and the search runs there, rolled once; the .286 rule that it waits
    // for the reply's arrival was a remnant of the arrival chronology (was: activity refused "arrival pending"). Nothing of the
    // hall he leaves is searched (the hall's hidden stone stays hidden)
    for (const [to, minutes] of [['realm.duskreach.tannery_run_west_bank_of_ashbridge', 60], ['loc.ashbridge', 15]]) {
        const x = await d2(chat, to, []);
        assert.ok(resolved(x.t).some((v) => /^activity:(authorized|resolved)/.test(v)), `${JSON.stringify(to)}: ${resolved(x.t)}`);
        assert.equal(playerEvents(x.t).filter((e) => e.t === 'scene.moved').at(-1)?.d.at, to, `${to}: arrived with his message`);
        assert.equal(playerEvents(x.t).filter((e) => e.t === 'check.recorded').length, 1, `${to}: one roll, at the place he went to`);
        assert.equal(playerEvents(x.t).filter((e) => e.t === 'time.advanced' && e.d.why === 'travel').reduce((n, e) => n + e.d.minutes, 0), minutes, `${to}: the way's flat time`);
        assert.ok(!(x.o.state.searches || []).some((v) => v.at === HALL), `${to}: no search of the hall he left`);
    }
    // Arch-P5 fix (category A, a regression of Arch-Paket 3; src/v4/commands.js awayFrom): the way to a place not known yet is no
    // way the engine books (§13.4.3), and the search after it was the search of the hall he stands in – the hall's hidden stone
    // was found and the search remembered there, whether he got to the tannery or not. Now it is rolled with his message and
    // told at the new place (Arch-Paket 3: no wait), but finds nothing of the hall and is remembered nowhere; the halt of that
    // way books a share of the local way's time (7 minutes, world.js; it booked 30, twice the arrival's 15)
    const hallStone = { t: 'feature.set', d: { feature: { ...HIDDEN.d.feature, id: 'feat.hall_stone', at: HALL, name: 'a loose stone in the hall wall' } } };
    for (const [label, report] of [['nothing', JSON.stringify({ type: 'nothing' })], ['the place', JSON.stringify({ type: 'place', ref: 'the old tannery', name: 'the old tannery', kind: 'site', known: 'here', parent: 'loc.ashbridge', alaric_here: true })], ['a halt', JSON.stringify({ type: 'halt', step: 1 })]]) {
        const x = await sure(() => d2(withEvents(chat, hallStone), { new: 'the old tannery' }, report, 'Alaric set off for the old tannery.'));
        assert.ok(resolved(x.t).includes('activity:authorized'), `${label}: ${resolved(x.t)}`);
        assert.equal(playerEvents(x.t).filter((e) => e.t === 'check.recorded').length, 1, `${label}: one roll`);
        assert.equal((x.o.state.searches || []).length, 0, `${label}: no search remembered`);
        assert.equal(x.o.state.features['feat.hall_stone'].hidden, true, `${label}: the hall's stone stays hidden`);
        const travel = [...playerEvents(x.t), ...(x.o.record.events || [])].filter((e) => e.t === 'time.advanced' && e.d.why === 'travel').reduce((n, e) => n + e.d.minutes, 0);
        // Mechanikrunde N7 A (ENT-423): nothing: 0 → a report that puts him nowhere and halts nothing lets the way arrive by
        // default: the old tannery is made in Ashbridge and the local way's 15 minutes are booked, as for the place line
        assert.equal(travel, { nothing: 15, 'the place': 15, 'a halt': 7 }[label], `${label}: travel time`);
    }
    // the held search is part of the player's record: a reload between his message and the reply keeps it
    const t = await playTurn(chat, '*i walk over to the east gate and search the gatehouse wall there*', 'Alaric walked over to the east gate.', { plan: [PLAN(D2_PLAN(GATE))], extract: [EXTRACT({ scene: null, expected: {}, deltas: [arrive(GATE, 'Alaric walked over to the east gate')] })] });
    const outcome = t.chat[t.u].extra.avereth.events.find((e) => e.t === 'outcome.recorded').d.outcome;
    const held = outcome.conditionals.find((k) => k.kind === 'search');
    assert.equal(held?.at, GATE);
    assert.deepEqual(JSON.parse(JSON.stringify(held)), held, 'plain data');
    const s = foldChat(t.chat).state;
    assert.equal(s.scene.at, GATE);
    assert.equal((s.searches || []).filter((x) => x.at === GATE).length, 1);
});

test('D2 keeps the search memory: the held search booked on arrival records the place as it left it – the same search there again is "searched already", no roll, no second find (review K4, finding 2)', async () => {
    const SECOND = { t: 'feature.set', d: { feature: { ...HIDDEN.d.feature, id: 'feat.gate_second_stone', name: 'a second loose stone in the gatehouse wall' } } };
    const chat = withEvents(U22.slice(0, 21), HIDDEN, SECOND);
    const first = await sure(() => d2(chat, GATE, [arrive(GATE, 'Alaric walked over to the east gate')]));
    assert.equal(first.o.state.scene.at, GATE);
    const again = await sure(() => playTurn(first.t.chat, '*i search the gatehouse wall there again*', 'Alaric searched the wall again.',
        { plan: [PLAN([{ seq: 1, type: 'activity', kind: 'search', what: 'the gatehouse wall for a loose stone', minutes: null, until: null, quote: 'search the gatehouse wall there' }])], extract: [EXTRACT({ scene: null, expected: {}, deltas: [] })] }));
    assert.ok(resolved(again).some((x) => /searched already/.test(x)), resolved(again).join(' '));
    assert.equal(foldChat(again.chat).state.features['feat.gate_second_stone'].hidden, true, 'no second find from the same search');
});

test('D2 out in the land: a sibling across the realm is no place nearby – the search after the way to it waits for the arrival (review K4, finding 7)', async () => {
    const REED = 'realm.duskreach.reedbeds_at_the_eel_weirs_south_of_ashbridge';
    const BARROW = 'realm.duskreach.old_barrow_field_north_of_ashbridge';
    const chat = withEvents(U22.slice(0, 15), { t: 'scene.moved', d: { at: REED, place: 'reedbeds', reset_present: true } });
    const t = await playTurn(chat, '*i walk to the old barrow field north of Ashbridge and search the mounds*', 'Alaric set off north.',
        { plan: [PLAN([{ seq: 1, type: 'go', to: BARROW, quote: 'i walk to the old barrow field north of Ashbridge' }, { seq: 2, type: 'activity', kind: 'search', what: 'the mounds', minutes: null, until: null, quote: 'search the mounds' }])],
            extract: [EXTRACT({ scene: null, expected: {}, deltas: [] })] });
    assert.ok(resolved(t).filter((x) => x.startsWith('activity')).every((x) => /^activity:refused\((?:arrival pending|road halted)\)$/.test(x)), resolved(t).join(' '));
    assert.ok(!(playerEvents(t).find((e) => e.t === 'outcome.recorded').d.outcome.conditionals || []).some((k) => k.kind === 'search'));
});

// ------------------------------------------------------------------------------------------------ A4 (GPT-OPT-03)
test('A4: who joins him in this reply by an answer the party rules accept walks the road with him to a PULSE halt; a raw "accept" without his open offer brings no one along (GPT-OPT-03)', async () => {
    const DOLE = 'npc.dole';
    const PARTY = { object: null, qty: null, loot: null, goods: null, claim: null, due: null, priority: null, target: null, quest: null, combat: null, share: null, amount: null, money: null };
    const offer = { t: 'party.agreement', d: { id: 'party.npc.dole.r286', who: DOLE, phase: 'open', terms: { quest: null, combat: true, text: 'split fifty-fifty and we can team up' }, proposer: 'pc', standard: true, source: { actor: 'pc', quote: 'split fifty-fifty and we can team up', turn: 18, at: HALL }, previous: 0 } };
    const prose = '"Agreed, fifty-fifty," Dole said, and shook his hand. They left the hall together and took the west bank road. Half a mile on, two grey wolves came out of the ditch and blocked the road.';
    const report = { scene: HALL, expected: { 1: { arrived: false } }, deltas: [
        { seq: 1, type: 'party', act: 'accept', who: DOLE, ...PARTY, agreement: 'party.npc.dole.r286', quote: 'Agreed, fifty-fifty,', scene: HALL },
        { seq: 2, type: 'creature.new', ref: 'the wolves', species: 'wolf', anchor: 'wolf', desc: ['two grey wolves'], count: 2, present: true, band: 'MEDIUM', life_stage: 'adult', population: 'independent', threat: true, evidence: 'two grey wolves came out of the ditch', scene: null }] };
    const play = async (chat) => {
        const force = content.rules.pulse.force;
        content.rules.pulse.force = { open: true, kind: 'danger' };
        try { return await turn(chat, '*i set off down the west bank road to the tannery run*', prose, [{ seq: 1, type: 'go', to: 'realm.duskreach.tannery_run_west_bank_of_ashbridge', quote: 'i set off down the west bank road to the tannery run' }], report); }
        finally { content.rules.pulse.force = force; }
    };
    const base = U22.slice(0, 19);
    assert.ok(foldChat(base).state.scene.present.includes(DOLE), 'Dole is with him at the start');
    const agreed = await play(withEvents(base, offer));
    assert.equal(outcomeOf(agreed.t).auth.pulse?.halt, true, 'the road halts');
    assert.notEqual(agreed.o.state.scene.at, HALL);
    assert.equal(agreed.o.state.party?.members?.[DOLE]?.mode, 'follow');
    assert.ok(agreed.o.state.scene.present.includes(DOLE), 'Dole walked with him to the halt');
    const raw = await play(base);
    assert.notEqual(raw.o.state.scene.at, HALL);
    assert.ok(!raw.o.state.party?.members?.[DOLE], 'no agreement booked');
    assert.ok(!raw.o.state.scene.present.includes(DOLE), 'a raw accept takes no one along');
});
const outcomeOf = (t) => t.chat[t.u].extra.avereth.events.find((e) => e.t === 'outcome.recorded').d.outcome;
