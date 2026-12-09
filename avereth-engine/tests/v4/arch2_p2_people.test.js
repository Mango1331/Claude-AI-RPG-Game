// Arch-Paket 2 (Fachplan §13.5, ENT-409–417): the people of a place. A person of a place-bound role belongs to the place
// they are met at (home: identity and context, never presence); who walks off is away and last seen there; an unnamed
// newcomer of a role binds only to the one established person of that role there, a different name is a second person;
// PEOPLE OF names the people of the place a GO goes to (at most four ordinary lines, the protected ones uncapped) to the
// narrator and the extractor alike; a companion waiting elsewhere is listed where they wait and never moved; lodging is
// a status. Real path: the planner campaign of patch8_lib (Chat4, scripted planner). Every extractor answer is SYNTHETIC.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { campaign, say, outcomeOf, GO } from './patch8_lib.js';
import { foldChat } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { applyEvent } from '../../src/state.js';
import { peopleOf, PEOPLE_OF_CAP } from '../../src/v4/catalog.js';
import { lodgedAt, LODGING_MINUTES, belongsAt } from '../../src/v4/domain.js';
import { validateState } from '../../src/validate.js';

const content = await loadProductContent();
const HALL = 'loc.alderwatch.guild_hall';
const arrive = (at, seq = 1) => ({ seq, type: 'arrive', at, forced_by: null, with: null });
const person = (seq, ref, name, role, desc, at, more = {}) => ({ seq, type: 'person.new', ref, name, role, desc: [desc], armed: null, present: true, relevant: true, threat: false, at, band: 'SHORT', distinct_from: null, ...more });
const byName = (s, name) => Object.values(s.entities).find((e) => e.name === name);
const created = (r) => r.events.filter((e) => e.t === 'entity.created').map((e) => e.d.entity);
const peopleLine = (g) => outcomeOf(g).extra.find((l) => l.startsWith('PEOPLE OF'));
/** A reply to the last player turn on a copy of its state (variants of one answer, the chat untouched). */
const answer = (s, deltas, expected = { 1: { arrived: true, at: HALL, with: null } }) => applyWorld(structuredClone(s), content, { scene: HALL, expected, deltas }, { msg: 99, prose: 'He comes back into the Guild hall.' });

/** Alaric meets two clerks and a mercenary at the Guild hall; Hessa walks off; he goes out, then back to the hall. */
async function backAtTheHall() {
    const g = await campaign(content);
    const verge = g.state().scene.at;
    await say(g, '*I walk to the Guild hall*', GO(HALL, 'I walk to the Guild hall'));
    await g.reply('He walked into the Guild hall. Hessa and Orla, two clerks, worked the counter; Brakk, a scarred mercenary, sat by the board.', { scene: HALL, expected: { 1: { arrived: true, at: HALL, with: null } },
        deltas: [arrive(HALL), person(2, 'hessa', 'Hessa', 'Guild clerk', 'grey-haired clerk with a ledger', HALL), person(3, 'orla', 'Orla', 'Guild clerk', 'young clerk with ink-stained cuffs', HALL),
            person(4, 'brakk', 'Brakk', 'mercenary', 'scarred mercenary by the board', HALL)] });
    const met = g.state();
    await say(g, '*I watch the counter*');
    await g.reply('Hessa gathered her ledgers and left through the back door.', { scene: HALL, expected: {}, deltas: [{ seq: 1, type: 'leave', who: byName(g.state(), 'Hessa').id }] });
    const left = structuredClone(g.state());
    await say(g, '*I walk back out to the verge*', GO(verge, 'I walk back out to the verge'));
    await g.reply('He walked out of town to the verge.', { scene: verge, expected: { 1: { arrived: true, at: verge, with: null } }, deltas: [arrive(verge)] });
    await say(g, '*I go back to the Guild hall to see Hessa*', GO(HALL, 'I go back to the Guild hall'));
    return { g, verge, met, left, id: (name) => byName(g.state(), name).id };
}

test('P2 home: a person of a place-bound role belongs to the place they were met at; another person only to where he last saw them', async () => {
    const { met, g } = await backAtTheHall();
    assert.deepEqual(['Hessa', 'Orla'].map((n) => byName(met, n).home), [HALL, HALL]);
    assert.equal(byName(met, 'Brakk').home, undefined, 'a mercenary has no home of their role');
    // once he has left the hall: everyone there is last seen there (entity.at), the clerks still belong to it
    const brakk = byName(g.state(), 'Brakk');
    assert.deepEqual([brakk.at, belongsAt(brakk), belongsAt(byName(g.state(), 'Orla'))], [HALL, HALL, HALL]);
});

test('P2 away: who walks off is away (since, no place told) and last seen where he saw them; the next sight of them ends it', async () => {
    const { left, g, id } = await backAtTheHall();
    const hessa = byName(left, 'Hessa');
    assert.deepEqual([hessa.at, hessa.away?.where, hessa.away?.since, left.scene.present.includes(hessa.id)], [HALL, null, left.clock.minute, false]);
    // the reply that shows her again: present, the absence over
    const s = g.state();
    const w = answer(s, [arrive(HALL), { seq: 2, type: 'enter', who: id('Hessa'), evidence: 'Hessa looked up from her ledger' }]);
    assert.ok(w.state.scene.present.includes(id('Hessa')));
    assert.equal(w.state.entities[id('Hessa')].away, undefined);
});

test('P2 PEOPLE OF: the GO back to the hall names its people with ids, "may or may not be here now", her absence and his word for her; nobody is present by it; narrator and extractor read the same lines; swipe and regenerate keep them', async () => {
    const { g, id } = await backAtTheHall();
    const people = peopleLine(g);
    assert.match(people, /^PEOPLE OF Adventurers' Guild hall, Alderwatch \(known there; /);
    const lines = people.split('\n').slice(1);
    assert.equal(lines.length, 3);
    for (const l of lines) assert.match(l, /^- npc\.[^ ]+ — .*; may or may not be here now$/);
    assert.match(lines.find((l) => l.includes(id('Hessa'))), /— Hessa, Guild clerk, grey-haired clerk with a ledger; .*away; last seen at Adventurers' Guild hall, Alderwatch; may or may not be here now$/);
    assert.deepEqual([...outcomeOf(g).known_at['1']].sort(), [id('Hessa'), id('Orla'), id('Brakk')].sort());
    assert.ok(!g.state().scene.present.some((x) => [id('Hessa'), id('Orla'), id('Brakk')].includes(x)), 'the list makes nobody present');
    const first = await prepareGenerationAsync(g.chat, g.content, { type: 'swipe', settings: { planner: true }, llm: g.llm });
    assert.ok(first.context.text.includes(people), 'the narrator reads it');
    assert.ok(!first.context.text.includes('ARRIVING AT') && !first.context.text.includes('KNOWN AT'));
    const again = await prepareGenerationAsync(g.chat, g.content, { type: 'regenerate', settings: { planner: true }, llm: g.llm });
    assert.equal(again.context.text, first.context.text);
    // the extractor of the reply reads the same lines
    const asked = [];
    const llm = g.llm;
    g.llm = async (req) => { if (req.purpose.startsWith('extract')) asked.push(req.messages.at(-1).content); return llm(req); };
    await g.reply('He came back into the Guild hall. Orla nodded from the counter.', { scene: HALL, expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [arrive(HALL), { seq: 2, type: 'enter', who: id('Orla'), evidence: 'Orla nodded from the counter' }] });
    assert.ok(asked.at(-1).includes(people));
    assert.ok(g.state().scene.present.includes(id('Orla')) && !g.state().scene.present.includes(id('Hessa')), 'only whom the story shows');
    // save and reload fold to the same people
    assert.deepEqual(foldChat(JSON.parse(JSON.stringify(g.chat))).state.entities, g.state().entities);
    assert.deepEqual(validateState(g.state(), content), []);
});

test('P2 identity protection (§13.5): an unnamed clerk binds only where one clerk of the hall is; a different name is a second person; never the established one replaced', async () => {
    const { g, id } = await backAtTheHall();
    const s = g.state();
    const clerk = (name = null) => person(2, 'desk', name, 'Guild clerk', 'clerk behind the counter', HALL);
    // two clerks belong to the hall (Hessa away, no place told): the unnamed clerk is a person of their own
    const two = answer(s, [arrive(HALL), clerk()]);
    assert.equal(created(two).length, 1);
    assert.ok(![id('Hessa'), id('Orla')].some((x) => two.state.scene.present.includes(x)));
    // one clerk (Orla dead): the unnamed clerk is Hessa, back; her absence ends
    const one = structuredClone(s);
    one.entities[id('Orla')].status = 'dead';
    const back = answer(one, [arrive(HALL), clerk()]);
    assert.deepEqual([created(back).length, back.state.scene.present.includes(id('Hessa')), back.state.entities[id('Hessa')].away], [0, true, undefined]);
    // a different name: a second person, the established clerks unchanged
    const named = answer(s, [arrive(HALL), clerk('Wenna')]);
    assert.deepEqual(created(named).map((e) => e.name), ['Wenna']);
    for (const x of [id('Hessa'), id('Orla')]) assert.deepEqual([named.state.entities[x].name, named.state.entities[x].home], [s.entities[x].name, HALL]);
    // her own name: she has come back (her home is here; the recorded state decides)
    const hessa = answer(s, [arrive(HALL), person(2, 'hessa2', 'Hessa', 'Guild clerk', 'grey-haired clerk', HALL)]);
    assert.deepEqual([created(hessa).length, hessa.state.scene.present.includes(id('Hessa'))], [0, true]);
});

// Arch-P3/4 (§13.6, §13.8): not admitted (npc_continuity refusal) → a reply that shows her here again, by name or as the
// one clerk of the hall, ends her reported absence (§13.6 table: a known candidate with a reported absence and here:true
// is present again; npc_continuity removed); she is the same person, nobody new, and her home stays the hall
test('P2 away elsewhere: a person the story sent to another place comes back when the reply shows her here by name or as the one clerk of the hall, and her home moves nothing', async () => {
    const { g, id, verge } = await backAtTheHall();
    const s = structuredClone(g.state());
    s.entities[id('Hessa')].away = { where: verge, since: s.clock.minute };
    s.entities[id('Orla')].status = 'dead';
    const byNameAgain = answer(s, [arrive(HALL), person(2, 'hessa2', 'Hessa', 'Guild clerk', 'grey-haired clerk', HALL)]);
    assert.ok(byNameAgain.state.scene.present.includes(id('Hessa')), 'the reply shows her here again');
    assert.equal(byNameAgain.state.entities[id('Hessa')].away, undefined, 'her absence ends');
    assert.deepEqual([created(byNameAgain).length, byNameAgain.rejected.filter((r) => r.rule === 'npc_continuity').length], [0, 0], JSON.stringify(byNameAgain.rejected));
    assert.equal(byNameAgain.state.entities[id('Hessa')].home, HALL, 'her home moves nothing');
    const byRole = answer(s, [arrive(HALL), person(2, 'desk', null, 'Guild clerk', 'clerk behind the counter', HALL)]);
    assert.ok(byRole.state.scene.present.includes(id('Hessa')), 'the one living clerk of the hall is Hessa, shown here again');
    assert.equal(created(byRole).length, 0, 'no second clerk');
    assert.equal(byRole.state.entities[id('Hessa')].at, HALL, 'seen where he sees her');
    assert.equal(byRole.state.entities[id('Hessa')].home, HALL);
    // her line names where she went
    assert.match(peopleOf(s, content, HALL).find((x) => x.id === id('Hessa')).line, /; away at .*; last seen at Adventurers' Guild hall, Alderwatch; may or may not be here now$/);
});

test(`P2 PEOPLE OF budget: at most ${PEOPLE_OF_CAP} ordinary lines; whom he names, an open agreement and a plan are protected and uncapped; every known person stays resolvable`, async () => {
    const { g, id } = await backAtTheHall();
    const s = structuredClone(g.state());
    for (let i = 1; i <= 6; i++) s.entities[`npc.visitor${i}`] = { ...structuredClone(s.entities[id('Brakk')]), id: `npc.visitor${i}`, name: `Visitor${i}`, descriptors: ['adventurer'] };
    s.threads['thread.p2.deal'] = { id: 'thread.p2.deal', text: 'Visitor6 owes Alaric a map of the heath road', kind: 'debt', status: 'open', who: ['pc', 'npc.visitor6'], since: { turn: 1, minute: 0 }, updated: { turn: 1, minute: 0 }, at: HALL };
    const all = peopleOf(s, content, HALL, { input: '*I go back to the Guild hall to see Hessa*' });
    const kept = all.filter((x) => !x.protected);
    assert.equal(kept.length, PEOPLE_OF_CAP);
    assert.deepEqual(all.filter((x) => x.protected).map((x) => x.id).sort(), [id('Hessa'), 'npc.visitor6'].sort(), 'named in his words; an open agreement');
    assert.match(all.find((x) => x.id === 'npc.visitor6').line, /; between you: Visitor6 owes Alaric a map of the heath road; /);
    // one left out of the list is still a known person by their name (the place book of the planner and the world applier)
    const out = Object.keys(s.entities).filter((x) => /visitor/.test(x) && !all.some((y) => y.id === x));
    assert.ok(out.length >= 1);
    const w = answer(s, [arrive(HALL), person(2, 'v', s.entities[out[0]].name, 'adventurer', 'adventurer at the board', HALL)]);
    assert.deepEqual([created(w).length, w.state.scene.present.includes(out[0])], [0, true]);
});

test('P2 companion waiting elsewhere: listed where they wait as his companion, protected; their home does not move them', () => {
    const user21 = zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user21_276_full.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
    const s = foldChat(user21, 42).state;
    const BRENNA = 'npc.brenna', gallery = s.scene.at;
    s.scene.present = s.scene.present.filter((x) => x !== BRENNA);
    Object.assign(s.party.members[BRENNA], { mode: 'wait', at: gallery, lastSeen: { at: gallery, minute: s.clock.minute - 20 } });
    const line = peopleOf(s, content, gallery).find((x) => x.id === BRENNA);
    assert.ok(line?.protected);
    assert.match(line.line, /; his companion, waiting for him; .*may or may not be here now$/);
    assert.ok(!s.scene.present.includes(BRENNA));
});

test('P2 lodging is a status: a lodging granted at a place holds there for a day, nowhere else; it folds with the record', () => {
    const s = foldChat([], 0).state;
    s.places[HALL] ??= { id: HALL, name: 'hall', kind: 'site', parent: null, tags: [] };
    s.clock = { minute: 600 };
    applyEvent(s, { t: 'service.granted', d: { service: 'lodging', at: HALL, by: 'npc.host', turn: 1 } });
    assert.deepEqual(s.lodging, { at: HALL, until: 600 + LODGING_MINUTES, by: 'npc.host' });
    assert.deepEqual([lodgedAt(s, HALL), lodgedAt(s, 'loc.elsewhere')], [true, false]);
    s.clock.minute = 600 + LODGING_MINUTES + 1;
    assert.equal(lodgedAt(s, HALL), false, 'the night is over');
});
