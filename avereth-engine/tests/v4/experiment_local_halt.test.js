// Two archived GO/PULSE outcomes and the exact N/X replies. The fixture keeps the message
// text and event records needed to fold each prefix, plus the next player's text and plan.
// On main: testrun_10b/{openrouter-20261204-abc2-langlauf/CM-seed285,
// openrouter-20261205-opt-reise/K2-seed290}/chat.jsonl.xz (messages 114 and 52).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { content } from '../helpers/movement_chain.js';
import { foldChat } from '../../src/host.js';
import { processReplyAny, runExtraction, prepareGenerationAsync } from '../../src/v4/runtime.js';
import { sceneHandles } from '../../src/v4/scene_handles.js';

const [toll, alley] = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/local_halts.json.gz', import.meta.url))));
async function replay(fixture, change = () => {}) {
    const chat = structuredClone(fixture.prefix);
    const before = foldChat(chat);
    assert.deepEqual(before.errors, []);
    const report = structuredClone(fixture.report);
    change(report, before.state);
    const reply = { mes: fixture.prose, is_user: false, extra: {} };
    chat.push(reply);
    processReplyAny(chat, fixture.message, content, {});
    const calls = [];
    await runExtraction(chat, fixture.message, content, async request => {
        calls.push(request.purpose);
        return JSON.stringify(report);
    });
    const after = foldChat(chat);
    assert.deepEqual(after.errors, []);
    const saved = JSON.parse(JSON.stringify(chat));
    assert.deepEqual(foldChat(saved).state, after.state);
    assert.deepEqual(foldChat(saved.slice(0, -1)).state, before.state, 'revising the reply removes the stop and its people');
    return { chat, before: before.state, state: after.state, record: reply.extra.avereth, calls };
}

async function nextPlayer(chat, text, plan) {
    const copy = structuredClone(chat);
    const message = { mes: text, is_user: true, extra: {} };
    copy.push(message);
    await prepareGenerationAsync(copy, content, { type: 'normal', settings: { planner: true },
        llm: async request => { assert.ok(['plan', 'plan_repair'].includes(request.purpose)); return JSON.stringify(plan); } });
    return message.extra.avereth;
}

for (const fixture of [toll, alley]) {
    test('local route stop binds its encounter: ' + fixture.run, async () => {
        const { chat, before, state, record, calls } = await replay(fixture);
        const go = before.last.outcome.auth.gos.at(-1);
        assert.equal(go.halt, 'road');
        assert.equal(go.mode, 'local');
        const at = state.scene.at;
        assert.notEqual(at, before.scene.at);
        assert.notEqual(at, go.to);
        assert.equal(state.places[at].parent, 'loc.alderwatch');
        assert.equal(state.places[at].name, fixture.report.deltas.find(d => d.type === 'arrive').at.new.name);
        assert.deepEqual(calls, ['extract']);
        const handles = sceneHandles(state, content);
        for (const person of fixture.report.deltas.filter(d => d.type === 'person.new')) {
            assert.ok(handles[person.ref], person.ref);
            assert.ok(state.scene.present.includes(person.ref), person.ref);
        }
        assert.equal(record.events.find(e => e.t === 'pulse.outcome').d.stop, at);
        assert.equal(record.events.filter(e => e.t === 'scene.moved' && e.d.at).length, 1);
        assert.equal(state.encounter, null);
        assert.deepEqual(state.party, before.party);
        assert.equal(state.entities.pc.sheet.coin_cp, before.entities.pc.sheet.coin_cp);
        assert.deepEqual(state.entities.pc.sheet.inventory, before.entities.pc.sheet.inventory);
        const later = await nextPlayer(chat, fixture.next, fixture.nextPlan);

        if (fixture === toll) {
            assert.equal(state.clock.minute - before.clock.minute, 15, 'the quoted travel time belongs to the confirmed midpoint');
            assert.ok(!handles['npc.furrier']);
            assert.equal(fixture.nextPlan.commands[0].to, 'npc.furrier');
            assert.equal(later.plan.failed, true, 'the old payee falls outside the planner catalogue');
            assert.ok(!later.events.some(e => e.t === 'coin.changed'));
            const payer = structuredClone(fixture.nextPlan.commands[0]);
            payer.to = 'npc.toll_chief';
            payer.recipient_quote = handles[payer.to];
            payer.quote = 'I give ' + payer.recipient_quote + ' one copper for the toll.';
            const chosen = await nextPlayer(chat, payer.quote, { commands: [payer] });
            assert.ok(chosen.events.some(e => e.t === 'decision.opened' && e.d.decision.route === 'free'));
            assert.ok(!chosen.events.some(e => e.t === 'coin.changed'), 'only the separate payment confirmation may book it');
        } else {
            const outcome = later.events.find(e => e.t === 'outcome.recorded').d.outcome;
            assert.ok(outcome.auth.gos.some(g => g.to === before.scene.at), 'walking back is a genuine next action');
        }
    });
}

test('even after an established halt, no destination encounter or later action is realized', async () => {
    const { state, before, record } = await replay(alley, (report, start) => {
        report.deltas.push({ seq: report.deltas.length + 1, type: 'arrive', at: start.last.outcome.auth.gos[0].to,
            open: true, forced_by: null, with: null });
        const npc = report.deltas.find(d => d.type === 'person.new');
        report.deltas.push({ ...npc, seq: report.deltas.length + 1, ref: 'npc.at_unreached_target', role: 'clerk', desc: ['a clerk at the granary'] });
    });
    assert.ok(record.rejected.some(r => r.rule === 'road_halt'));
    assert.ok(record.rejected.some(r => r.rule === 'scene_context'));
    assert.ok(!state.entities['npc.at_unreached_target']);
    assert.ok(state.scene.present.includes('npc.toll_tall_man'));
    assert.notEqual(state.scene.at, before.last.outcome.auth.gos[0].to);
});

test('a compromised location report cannot bind the encounter to another house, dungeon or an unquoted midpoint', async () => {
    for (const change of [
        a => { a.at = 'loc.old_crown_catacombs'; },
        a => { a.at = 'loc.alderwatch.granary_loft'; },
        a => { a.at.new.kind = 'interior'; },
        a => { a.at.new.parent = 'realm.duskreach'; },
        a => { a.step = 3; },
        a => { a.evidence = 'an event absent from this reply'; },
        a => { a.at.new.name = 'granary loft'; },
    ]) {
        const { state, before, record } = await replay(alley, report => change(report.deltas.find(d => d.type === 'arrive')));
        assert.equal(state.scene.at, 'loc.alderwatch', 'PULSE fixes only a stop along the shared local route');
        assert.equal(Object.keys(state.places).length, Object.keys(before.places).length);
        assert.ok(!state.entities['npc.toll_tall_man']);
        assert.ok(record.rejected.some(r => r.type === 'arrive' && ['road_halt', 'schema'].includes(r.rule)), String(change));
    }
});

test('K2 T27: a sleep that needs the way past a present threat waits for an actual return', async () => {
    const { chat, state: stopped } = await replay(alley);
    const user = { mes: alley.next, is_user: true, extra: {} };
    chat.push(user);
    await prepareGenerationAsync(chat, content, { type: 'normal', settings: { planner: true },
        llm: async () => JSON.stringify(alley.nextPlan) });
    const planned = user.extra.avereth.events.find(e => e.t === 'outcome.recorded').d.outcome;
    const dest = planned.auth.gos[0].to;
    assert.equal(planned.resolutions.find(r => r.type === 'activity').reason, 'arrival pending');
    assert.equal(foldChat(chat).state.clock.minute, stopped.clock.minute, 'no night on the lane');
    for (const arrived of [false, true]) {
        const branch = structuredClone(chat);
        const reply = { mes: alley.nextProse, is_user: false, extra: {} };
        branch.push(reply);
        const index = branch.length - 1;
        const report = structuredClone(alley.nextReport);
        if (arrived) {
            report.expected['1'] = { arrived: true };
            report.deltas.unshift({ type: 'arrive', at: dest, with: null, forced_by: null, evidence: 'the third door\'s bar answered his knock' });
            report.deltas.forEach((d, i) => { d.seq = i + 1; });
        }
        processReplyAny(branch, index, content, {});
        await runExtraction(branch, index, content, async () => JSON.stringify(report));
        const after = foldChat(branch);
        assert.deepEqual(after.errors, []);
        assert.equal(after.state.scene.at, arrived ? dest : stopped.scene.at);
        assert.ok(after.state.clock.minute - stopped.clock.minute < 60, 'travel time only');
        assert.ok(!reply.extra.avereth.events.some(e => e.t === 'time.advanced' && ['sleep', 'rest'].includes(e.d.why)));
        if (arrived) {
            const text = 'I sleep here until morning.';
            const sleep = await nextPlayer(branch, text, { commands: [{ seq: 1, type: 'activity', kind: 'sleep', until: 'morning', quote: text }] });
            assert.ok(sleep.events.some(e => e.t === 'time.advanced' && e.d.why === 'sleep'), 'the return to the room permits rest');
        }
    }
});

test('a way within the same building or through a barred exit cannot acquire an outdoor town midpoint', async () => {
    const start = 'loc.alderwatch.bretas_room_past_the_third_door', town = 'loc.alderwatch';
    for (const scope of ['same building', 'blocked exit']) {
        const fixture = structuredClone(alley);
        const previous = fixture.prefix.at(-2).extra.avereth;
        if (scope === 'same building') {
            previous.events.push({ t: 'place.updated', d: { id: 'loc.alderwatch.granary_loft', set: { parent: start, kind: 'interior' } } });
        } else {
            const since = { turn: 1, minute: 0 };
            previous.events.push(
                { t: 'feature.set', d: { feature: { id: 'feat.bar', at: start, name: 'barred outer door',
                    kind: 'obstacle', hidden: false, status: 'active', since, history: [] } } },
                { t: 'link.set', d: { link: { id: 'link.exit', a: start, b: town, name: 'barred outer door',
                    both: true, hidden: false, feature: 'feat.bar', since, found: { ...since, how: 'seen' }, by: 'reply' } } });
        }
        const { state, before } = await replay(fixture);
        assert.equal(state.scene.at, start, scope);
        assert.ok(!state.entities['npc.toll_tall_man'], scope);
        assert.equal(Object.keys(state.places).length, Object.keys(before.places).length, scope);
    }
});
