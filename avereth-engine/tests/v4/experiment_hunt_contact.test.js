import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { availableActions, validateActionSelection } from '../../src/action_input.js';
import { foldChat, rec } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { defeatTally } from '../../src/v4/guild.js';
import { deedEvidence, passiveDrafts } from '../../src/v4/passive_growth.js';
import { onEditedV4, prepareGenerationAsync, runExtraction } from '../../src/v4/runtime.js';
import { persistView } from '../../src/v4/persist_view.js';
import { content, playTurn, EXTRACT, PLAN } from '../helpers/movement_chain.js';

const F = JSON.parse(gunzipSync(readFileSync(new URL('./fixtures/user26_286_originals.json.gz', import.meta.url))));
const prefix = F.chat.slice(0, 23);
const check = t => rec(t.chat[t.u]).events.find(e => e.t === 'check.recorded')?.d;
const state = chat => foldChat(chat).state;
const saved = chat => state(JSON.parse(JSON.stringify(persistView(chat))));
const activeQuest = s => Object.values(s.quests).find(q => q.status === 'active' && q.hunt);
const tally = s => defeatTally(s, content, activeQuest(s))[0].done;
const alive = s => Object.values(s.entities).filter(e => e.kind === 'creature' && e.status !== 'dead');
const original = JSON.parse(F.answers[33].content);
const onlyTime = { ...original, deltas: original.deltas.slice(0, 1) };
const nothing = {expected:{}, deltas:[]};
const hunt = (chat, x) => playTurn(chat, chat.length === 23 ? F.chat[23] : F.chat[23].mes,
    chat.length === 23 ? F.chat[24] : 'He searches the ditch; the next serpent rests in the reeds.', {
    plan:[F.answers[31]], extract:x ? [EXTRACT(x), EXTRACT(x)] : []
});
function canAttack(s, id) {
    return validateActionSelection({...F.chat[19].extra.avereth_action_input.selection, target:id}, s, content).ok;
}
async function kill(chat, id) {
    for (let k = 0; k < 12 && state(chat).entities[id].status !== 'dead'; k++) {
        const input = { name:'You', is_user:true, is_system:false, send_date:'', mes:'', extra:{
            avereth_action_input:structuredClone(F.chat[19].extra.avereth_action_input)
        } };
        input.mes = 'Basic Attack → ' + id;
        const hud = input.extra.avereth_action_input;
        Object.assign(hud, { id:'action.' + chat.length, text:input.mes, label:input.mes,
            encounter:state(chat).encounter?.id || null, selection:{ ...hud.selection, id:'s' + chat.length, target:id } });
        chat = (await playTurn(chat, input, 'Alaric casts at the serpent.', {plan:[], extract:[EXTRACT(nothing)]})).chat;
    }
    assert.equal(state(chat).entities[id].status, 'dead');
    return chat;
}

test('one engine sighting across archived, incomplete and missing reports, without combat or quest credit', async () => {
    const start = state(prefix);
    for (const [report, minutes, calls] of [[original,10,['extract']], [onlyTime,10,['extract']],
        [null,content.rules.time.engine_clock.go_min_same_settlement,['extract','extract_recovery']]]) {
        const t = await hunt(prefix, report), s = saved(t.chat), id = check(t).contact;
        assert.deepEqual(s, state(t.chat));
        assert.equal(check(t).roll, 6);
        assert.equal(check(t).found, id);
        assert.equal((s.deeds || []).some(d => d.thing === id), false, 'a hunt sighting does not train passive PER on reload');
        assert.equal(typeof id, 'string');
        assert.equal(check(t).success, true);
        assert.equal(s.scene.at, start.scene.at);
        assert.equal(s.clock.minute, start.clock.minute + minutes);
        assert.equal(tally(s), 1);
        assert.deepEqual(alive(s).map(e => e.id), [id]);
        assert.equal(availableActions(s, content).targets.find(x => x.id === id)?.band, 'MEDIUM');
        assert.ok(canAttack(s, id)); assert.ok(!canAttack(s, 'mon.ditch_serpent_1'));
        assert.ok(!s.encounter && !s.pending_combat?.length);
        assert.deepEqual(t.asked.extract, calls);
        assert.ok(t.prep.context.text.includes(id), 'N receives the concrete contact before prose');
        assert.equal(rec(t.chat[t.u]).events.filter(e => e.t === 'entity.created').length, 1);
        assert.equal(rec(t.chat[t.x]).events.filter(e => e.t === 'entity.created').length, 0);
    }
});

test('three hunt contacts across two days do not earn passive PER; three ordinary finds still do', async () => {
    const t = await hunt(prefix, onlyTime);
    const actual = check(t);
    const s = state(prefix);
    const record = d => applyEvent(s, { t: 'check.recorded', d });
    const nextDay = () => applyEvent(s, { t: 'time.advanced', d: { minutes: 1440, why: 'test day boundary' } });
    // Replay the User26 receipt shape with three different individuals, over the two
    // game days required for an Ordinary passive. The original turn's HUD is tested above.
    for (const id of [actual.contact, 'mon.serpent.two', 'mon.serpent.three']) {
        record({ ...actual, found: id, contact: id });
        if (id === actual.contact) nextDay();
    }
    const evidence = () => deedEvidence(s, content).filter(e => e.d.evidence.focus === 'PER');
    assert.deepEqual(evidence(), [], 'three different animals cannot earn a development');
    // Earlier saves use found alone for a hidden feature, a hidden way, or a contract object.
    // Two qualifying finds plus the earlier hunt contacts still do not reach the threshold.
    const { contact, hunt_population, ...legacy } = actual;
    const finds = ['feat.snare', 'link.hidden_gate', 'obj.contract_relic'];
    record({ ...legacy, found: finds[0] });
    nextDay();
    record({ ...legacy, found: finds[1] });
    assert.deepEqual(evidence(), []);
    record({ ...legacy, found: finds[2] });
    const deeds = evidence();
    assert.equal(deeds.length, 1);
    assert.deepEqual(deeds[0].d.evidence.things, finds);
    applyEvent(s, deeds[0]);
    assert.ok(passiveDrafts(s, content).some(d => d.evidence === deeds[0].d.evidence.key));
});

test('wrong species binding, strength, number and past identity cannot introduce duplicates or transfer awareness', async () => {
    const normal = await hunt(prefix, onlyTime), id = check(normal).contact;
    for (const change of [{population:'independent'}, {ref:'mon.ditch_serpent_1'}, {count:3},
        {more:true}, {present:false}, {life_stage:'young'}, {species:'ditch wolf', anchor:'wolf'}]) {
        const report = structuredClone(original);
        Object.assign(report.deltas[1], change);
        const t = await hunt(prefix, report), s = saved(t.chat);
        assert.deepEqual(alive(s).map(e => e.id), [id]);
        assert.deepEqual(s.entities[id].profile, state(normal.chat).entities[id].profile);
        assert.equal(tally(s), 1);
        assert.ok(!s.encounter);
    }
});

test('a different object of search, a qualified request, or a stale kill cannot pre-book the creature', async () => {
    const more = JSON.parse(F.answers[31].content).commands[0];
    const sample = async (chat, text, what) => {
        const t = await playTurn(chat, text, 'He watches the road.', {plan:[PLAN([{...more,quote:text,what}])],
            extract:[EXTRACT(onlyTime),EXTRACT(onlyTime)]});
        assert.ok(!check(t)?.contact);
        assert.deepEqual(alive(saved(t.chat)), []);
    };
    await sample(prefix,'I search for tracks of ditch serpents','tracks of ditch serpents');
    await sample(prefix,'I search for tracks of ditch serpents',more.what); // a mistaken Planner interpretation
    await sample(prefix,'I search for a wounded porter','the wounded porter');
    await sample(prefix,'I search for ditch serpents at the Guild hall','ditch serpents at the Guild hall');
    await sample(prefix,'I search for ditch serpents only if the gate opens',more.what);
    const next = await playTurn(prefix,'I take stock','He pauses.',{plan:[PLAN([])],extract:[EXTRACT(nothing)]});
    await sample(next.chat,'I search for ditch serpents',more.what);
});

test('an edit removes the mechanically found individual, a new narration preserves it once, and replay restores it', async () => {
    const t = await hunt(prefix, null), id = check(t).contact;
    const chat = structuredClone(t.chat);
    chat[t.x].mes = 'One serpent rests where Alaric can see it.';
    onEditedV4(chat, t.x, content);
    await runExtraction(chat,t.x,content, async () => JSON.stringify(onlyTime));
    assert.deepEqual(alive(saved(chat)).map(e => e.id), [id]);
    assert.equal(saved(chat).clock.minute, state(prefix).clock.minute + 10, 'the failed revision and its minimum were replaced');
    chat[t.u].mes = '*I examine the old track*';
    onEditedV4(chat,t.u,content);
    await prepareGenerationAsync(chat,content,{type:'swipe',llm:async () => JSON.stringify({commands:[]})});
    assert.ok(!saved(chat).entities[id]);
    assert.deepEqual(alive(saved(chat)), []);
    const again = await hunt(prefix, original);
    assert.deepEqual(alive(saved(again.chat)).map(e => e.id), [id]);
});

test('full U26 chain on its own state: real M17–22, time-only second animal, no extractor for the third, three actual kills', async tcase => {
    let chat = F.chat.slice(0,17);
    for (const [u,p,x] of [[17,[F.answers[23]],[F.answers[25]]],[19,[],[F.answers[28]]],[21,[],[F.answers[30]]]]) {
        chat = (await playTurn(chat,F.chat[u],F.chat[u+1],{plan:p,extract:x})).chat;
    }
    assert.equal(tally(state(chat)), 1);
    const b = await hunt(chat, onlyTime);
    assert.equal(tally(saved(b.chat)), 1);
    chat = await kill(b.chat, check(b).contact);
    assert.equal(tally(saved(chat)), 2);
    // This counterfactual follows the actual dice. Failed searches have no contact,
    // take their time even on X failure, and a continued attempt can roll again.
    let c;
    let misses = 0;
    for (let i = 0; i < 12; i++) {
        c = await hunt(chat, null);
        const result = check(c);
        assert.equal(result.hunt_population, activeQuest(saved(c.chat)).hunt.at);
        if (result.success) break;
        const outcome = rec(c.chat[c.u]).events.find(e => e.t === 'outcome.recorded').d.outcome;
        if (!outcome.auth.pulse?.open) {
            const invented = await hunt(chat, original);
            assert.deepEqual(alive(saved(invented.chat)), [], 'reporting a find on the failed attempt cannot turn it into a success');
            assert.ok(rec(invented.chat[invented.x]).rejected.some(r => r.rule === 'hunt_contact'));
        }
        assert.ok(!result.contact);
        assert.deepEqual(alive(saved(c.chat)), []);
        assert.ok(saved(c.chat).clock.minute > state(chat).clock.minute);
        chat = c.chat;
        misses++;
    }
    assert.ok(misses > 0);
    tcase.diagnostic('Second sighting d100 ' + check(b).roll + '; ' + misses + ' subsequent unsuccessful searches before the third sighting, d100 ' + check(c).roll);
    assert.ok(check(c).success);
    assert.notEqual(check(c).contact, check(b).contact);
    assert.ok(canAttack(saved(c.chat), check(c).contact));
    assert.equal(tally(saved(c.chat)), 2);
    chat = await kill(c.chat, check(c).contact);
    assert.equal(tally(saved(chat)), 3);
    const done = await hunt(chat, onlyTime);
    assert.ok(!check(done)?.contact);
    assert.deepEqual(alive(saved(done.chat)), []);
});
