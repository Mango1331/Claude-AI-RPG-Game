// .269: the confirmed User19 findings on the real, archived prefixes of user-20261129-004725-268 (archived answers,
// no provider): M16 flat person.new.at, M18 joined standpoint, M20 told way into Mossback (correction, detour),
// M12 free fact on a listed contract, M8 measuring rod (equipment:false, owner). Red: the archived answer as it was
// handled on .268 (recorded events). Green: this build.
import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
import {engineAt} from '../../tools/replay/replay.mjs';
import {flatNewPlaceRefs} from '../../src/v4/extract.js';
import {narratedSummary} from '../../src/v4/narration_evidence.js';
import {approachingHere} from '../../src/v4/domain.js';
import {thresholdSlot} from '../../src/v4/living.js';
const root = fileURLToPath(new URL('../../', import.meta.url));
const {messages, answers} = JSON.parse(gunzipSync(fs.readFileSync(new URL('user19/original.json.gz', import.meta.url))));
const {host, runtime, content} = await engineAt(root);
const DEN = 'loc.the_fork_on_the_old_quarry_track.the_flooded_den_under_the_brambles', FORK = 'loc.the_fork_on_the_old_quarry_track';
const recorded = (i) => host.rec(messages[i]).events;

/** Re-apply the extraction of reply i on the archived prefix (optionally with an edited answer). */
async function reply(i, edit = null) {
    const chat = structuredClone(messages.slice(0, i + 1));
    delete chat[i].extra.avereth;
    const raw = JSON.parse(answers[i][0].content);
    if (edit) edit(raw);
    runtime.processReplyAny(chat, i, content, {});
    const calls = [];
    await runtime.runExtraction(chat, i, content, async ({purpose}) => { calls.push(purpose); return JSON.stringify(raw); });
    const fold = host.foldChat(chat);
    assert.deepEqual(fold.errors, []);
    return {chat, state: fold.state, record: host.rec(chat[i]), events: host.rec(chat[i]).events, calls};
}
const rejected = (events) => events.filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.item.type}:${e.d.rule}`);

test('User19 M16 red/green: the flat person.new.at no longer drops the woodcutter, his thread and facts; the girl stays scene colour; no repair, no new PULSE roll', async () => {
    assert.deepEqual(rejected(recorded(16)).filter((r) => r.startsWith('person.new')), ['person.new:schema', 'person.new:schema'], 'red: .268 refused both persons');
    const {state, events, calls} = await reply(16);
    assert.deepEqual(calls, ['extract']);
    assert.deepEqual(rejected(events), ['person.new:ambient'], 'the girl (relevant:false) remains scene colour');
    assert.ok(state.scene.present.includes('npc.woodcutter_fork'));
    assert.equal(state.scene.at, FORK);
    assert.ok(Object.values(state.threads).some((t) => /dragged itself/.test(t.text)));
    assert.ok(Object.values(state.facts).some((f) => f.s === 'npc.woodcutter_fork' && f.p === 'occupation'));
    assert.equal(events.filter((e) => e.t === 'pulse.rolled').length, 0, 'a re-extraction never rolls PULSE');
    assert.equal(events.find((e) => e.t === 'pulse.outcome').d.persisted.persons, 1);
});

test('flatNewPlaceRefs: only the complete flat shape is rewritten; the same answer\'s arrive is preferred only when unique', () => {
    const arrive = {type: 'arrive', at: {new: {name: 'The Fork', kind: 'site', parent: 'realm.x'}}};
    const flat = () => ({type: 'person.new', at: {new: 'the fork', kind: 'site', parent: 'realm.x'}});
    let v = flatNewPlaceRefs({deltas: [arrive, flat()]});
    assert.deepEqual(v.deltas[1].at, arrive.at);
    assert.notEqual(v.deltas[1].at, arrive.at, 'a copy, not the same object');
    v = flatNewPlaceRefs({deltas: [flat()]});
    assert.deepEqual(v.deltas[0].at, {new: {name: 'the fork', kind: 'site', parent: 'realm.x'}}, 'no arrive: nested form of the same fields');
    v = flatNewPlaceRefs({deltas: [arrive, {...arrive}, flat()]});
    assert.deepEqual(v.deltas[2].at, {new: {name: 'the fork', kind: 'site', parent: 'realm.x'}}, 'two matching arrives: no guess');
    v = flatNewPlaceRefs({deltas: [{type: 'arrive', at: {new: {name: 'The Fork', kind: 'site', parent: 'realm.y'}}}, flat()]});
    assert.deepEqual(v.deltas[1].at.new.parent, 'realm.x', 'another parent is another place');
    for (const at of [{new: 'the fork', kind: 'site'}, {new: 'the fork', parent: 'realm.x', kind: 'site', extra: 1}, {new: {name: 'x', kind: 'site', parent: 'p'}}, 'loc.a', null]) {
        const d = {type: 'person.new', at: structuredClone(at)};
        assert.deepEqual(flatNewPlaceRefs({deltas: [d]}).deltas[0].at, at, JSON.stringify(at));
    }
    const creature = {type: 'creature.new', at: {new: 'the fork', kind: 'site', parent: 'realm.x'}};
    assert.deepEqual(flatNewPlaceRefs({deltas: [structuredClone(creature)]}).deltas[0], creature, 'only person.new');
});

test('User19 M18 red/green: a standpoint joined from two narrated clauses is taken over; a part not narrated, out of order or far apart is diagnosed', async () => {
    assert.equal(recorded(18).filter((e) => e.t === 'scene.focus').length, 0, 'red: .268 dropped it silently');
    const {state, events} = await reply(18);
    assert.equal(state.scene.focus, JSON.parse(answers[18][0].content).expected['1'].standpoint);
    assert.equal(state.scene.at, FORK, 'the approach stays at the fork');
    assert.deepEqual(rejected(events), []);
    const prose = messages[18].mes;
    assert.equal(narratedSummary(prose, 'the ground dipped into a hollow where a stream oozed through mud, and he crawled into the hole under the brambles').ok, false);
    assert.equal(narratedSummary(prose, 'the track led straight to the water and stopped at the bank, and the ground dipped into a hollow where a stream oozed through mud').ok, false);
    assert.equal(narratedSummary(prose, 'The flattened track ran in off the road between two leaning hawthorns, and the track led straight to the water and stopped at the bank').ok, false);
    const bad = await reply(18, (raw) => { raw.expected['1'].standpoint = 'the ground dipped into a hollow where a stream oozed through mud, and he climbed down into the hole'; });
    assert.equal(bad.state.scene.focus, undefined);
    assert.deepEqual(rejected(bad.events), ['expected:standpoint_evidence']);
});

test('User19 M20: the told way into Mossback stays refused, the next narration hears it is no established way; the den is a detour without threshold (Arch-Paket 2: the fork\'s told inside)', async () => {
    const {state, record, events} = await reply(20);
    assert.ok(rejected(events).includes('passage:dungeon_way'));
    assert.ok(record.corrections.some((c) => /not an established way into Mossback Warrens; where it leads is not yet known\./.test(c)));
    assert.ok(!record.corrections.some((c) => /locked|shut|impassable|barred/i.test(c)));
    // Arch-Paket 2 (Fachplan §13.3.3): the den under the brambles is the fork's told inside – he is at the fork, the den no
    // place of its own (.286: the room DEN inside the fork)
    assert.equal(state.scene.at, FORK);
    assert.ok(!state.places[DEN], 'no den of its own');
    assert.equal(state.scene.approaching, 'loc.mossback_warrens', 'the journey can still be resumed');
    assert.equal(state.scene.approaching_at, FORK);
    // at the fork itself his interrupted way to Mossback is the one here (.286: null from the den beside it); the reserved
    // scouts across its threshold are the extractor's hint there, as at M18 at the fork, and no encounter is started
    assert.equal(approachingHere(state), 'loc.mossback_warrens');
    assert.equal(thresholdSlot(state)?.id, 'scouts');
    assert.equal(state.encounter ?? null, null, 'no Mossback threshold encounter');
});

test('User19 M12 red/green: no free fact makes the just generated Millpond contract taken; it stays listed, its story is a note under its status; the serpent note stays', async () => {
    assert.ok(recorded(12).some((e) => e.t === 'fact.asserted' && e.d.fact.s === 'quest.thin_the_millpond_snappers'), 'red: .268 stored it');
    const {state, record, events} = await reply(12);
    assert.deepEqual(rejected(events), []);
    const q = state.quests['quest.thin_the_millpond_snappers'];
    assert.equal(q.status, 'listed');
    assert.ok(!Object.values(state.facts).some((f) => f.s === q.id), 'no free fact on the contract');
    assert.match(q.notes.at(-1), /^margin note: /, 'its circumstances are a note');
    assert.ok(record.corrections.some((c) => /Thin the Millpond Snappers" is still LISTED/.test(c)), 'the next reply hears its actual state');
    assert.match(state.quests['quest.kill_the_barrow_field_serpent'].notes.join(' '), /Bring rope/);
});

test('User19 M8 red/green: the measuring rod reported as a tool gets no focus values; held by the clerk it is no free TAKE', async () => {
    const rod = (s) => Object.values(s.objects).find((o) => /measuring rod/.test(o.name));
    assert.equal(rod((await reply(8)).state).profile.base, 'arcane_focus', 'red: the archived answer still names a rod');
    const tool = await reply(8, (raw) => { for (const d of raw.deltas) if (/rod/.test(d.name || '')) { d.equipment = false; d.holder = 'npc.ashbridge_clerk'; } });
    const o = rod(tool.state);
    assert.deepEqual([o.use, o.profile, o.holder], ['tool', null, {entity: 'npc.ashbridge_clerk'}]);
    const staff = await reply(8, (raw) => { raw.deltas.push({seq: 99, type: 'object.new', name: 'oak staff', kind: 'item', qty: 1, holder: 'here', in: null, teaches: null, effect: null, equipment: true}); });
    assert.equal(Object.values(staff.state.objects).find((x) => x.name === 'oak staff').profile.kind, 'gear', 'real equipment keeps its values');
});

test('User19 T11 narrator block: the journey goal, the stop and the detour are told apart; the Mossback contract is one background line', async () => {
    const chat = structuredClone(messages.slice(0, 22));
    delete chat[21].extra.avereth;
    const q = structuredClone(answers[21]);
    const step = await runtime.prepareGenerationAsync(chat, content, {type: 'normal', llm: async () => q.shift().content, settings: {budget: 1400, rulesBudget: 800, recentTurns: 4}});
    const text = JSON.stringify(step.context);
    assert.match(text, /JOURNEY — his journey to Mossback Warrens stopped at the fork on the old quarry track and Mossback Warrens is not reached\. The flooded den under the brambles is a side way he chose himself/);
    assert.match(text, /ACTIVE QUEST, NOT PURSUED IN THIS SCENE — Clear Mossback Warrens, Level 1 \(at Mossback Warrens, not reached\)/);
    assert.doesNotMatch(text, /ACTIVE QUEST MEMORY/);
    // at the stop itself the journey is still the way on, with the full quest memory
    const atFork = structuredClone(messages.slice(0, 18));
    delete atFork[17].extra.avereth;
    const q2 = structuredClone(answers[17]);
    const step2 = await runtime.prepareGenerationAsync(atFork, content, {type: 'normal', llm: async () => q2.shift().content, settings: {budget: 1400, rulesBudget: 800, recentTurns: 4}});
    const t2 = JSON.stringify(step2.context);
    assert.match(t2, /JOURNEY — on his way to Mossback Warrens, not reached yet; he stopped here\./);
    assert.match(t2, /ACTIVE QUEST MEMORY/);
});
