// AP-08 Feldfamilien im Freitext (Abschließende Problemliste .298; C1-04, HB-5 field_action.js, O I365–I369 nur per HUD):
// die Arbeit eines Gildenauftrags (mitnehmen, lebend fangen, vertreiben, beseitigen, Wache halten) ist ein typisierter
// Planner-Befehl field {act, target} auf denselben Richter wie #field und die Bühne (field_action.js fieldEvents), kein
// zweiter Weg. Je Familie ein Positiv- und ein Negativfall offline (Planner-Antwort gescriptet), der Planner-Vertrag
// (Liste FIELD WORK, Prüfung, Kampf, Agency) und ein Lauf durch den Host.
import test from 'node:test';
import assert from 'node:assert/strict';
import { playerTurnV4, replyTurnV4 } from '../../src/v4/turn.js';
import { registered, listed, content, withForce, QUIET } from './chain_lib.js';
import { say, GO } from './patch8_lib.js';
import { applyEvent } from '../../src/state.js';
import { validateState } from '../../src/validate.js';
import { today } from '../../src/v4/domain.js';
import { FAMILIES, bookOffer, worldView, offerWhy } from '../../src/v4/quests/index.js';
import { acceptContract, completeContract, impossibleEvents } from '../../src/v4/guild.js';
import { goalState, latchEvents, watchWindows, windowEvents } from '../../src/v4/objectives.js';
import { following } from '../../src/party.js';
import { arrivalEvents } from '../../src/v4/arrival.js';
import { fieldOptions, occupation, ward } from '../../src/v4/field.js';
import { buildCatalog, guardContext } from '../../src/v4/catalog.js';
import { planContext, plannerSystem, plannerUser, parsePlan, mapPlan, withContentSkills } from '../../src/v4/planner.js';
import { guardCommands } from '../../src/v4/agency.js';
import { rec } from '../../src/host.js';

const { g } = await registered({ board: null });
const branch = listed(g)[0].source.branch;
const base = g.state();
const hall = base.scene.at;
const vocab = content.commandVocab;

/** A Guild contract of this family, accepted (as tests/v4/quest_field.test.js scenario), and its ways there and back. */
function scenario(family, seed = 42) {
    const s = structuredClone(base);
    s.rng.seed = seed;
    const events = [];
    const watch = watchWindows(s, content, (e) => emit(e));
    const emit = (e) => { applyEvent(s, e); events.push(e); watch(e); };
    const need = { branch, rank: 'Novice', day: today(s) };
    const w = worldView(s, content, need);
    const offer = FAMILIES.find((x) => x.id === family).offers(w).find((x) => !offerWhy(w, x, new Set()));
    const id = 'quest.free.' + family;
    assert.deepEqual(bookOffer(s, content, need, { ...offer, family }, id, emit), { id });
    assert.ok(acceptContract(s, content, s.quests[id], emit).ok);
    const finish = () => { windowEvents(s, content, emit); impossibleEvents(s, content, emit); };
    function go(to, minutes = 15) {
        const start = events.length, party = following(s).map((m) => m.who);
        arrivalEvents(s, content, { to, party }).forEach(emit);
        emit({ t: 'time.advanced', d: { minutes, why: 'travel' } });
        latchEvents(s, events.slice(start), { company: () => party }).forEach(emit);
        finish();
    }
    return { s, q: s.quests[id], o: s.quests[id].objectives.at(-1), go, emit, events };
}
/** What the planner reads as FIELD WORK in this state (planContext), and the story turn of one field command. */
const fieldWork = (s) => planContext(s, content, buildCatalog(s, content, { c: true })).fieldWork;
function story(s, text, command) {
    const p = playerTurnV4(s, content, text, { c: true, commands: [{ seq: 1, type: 'field', quote: text, ...command }] });
    const r = replyTurnV4(p.state, content, { deltas: [], expected: {} });
    return { p, state: r.state, line: (p.outcome?.actions || []).find((x) => x.startsWith('1. '))?.slice(3) || '' };
}
const ACT = { reclaim: 'drive', guard: 'stand', drive: 'drive', rescue: 'guide', escort: 'guide', capture: 'catch', open: 'clear', interrupt: 'clear' };

for (const family of Object.keys(ACT)) test(`AP-08 ${family}: his words do the field work through the planner's field command, as #field would; not before he is there, and not as another act`, async () => {
    await withForce(QUIET, async () => {
        const sc = scenario(family);
        let { s } = sc;
        const { q, o } = sc;
        // negative: before he is at the work's place, FIELD WORK lists nothing and a field command books nothing of it
        if ((o.from || o.site) !== s.scene.at) {
            // The scout can be guided from the hall, but the obstacle cannot be cleared there.
            assert.deepEqual(fieldWork(s).map(f => f.act), q.passage ? ['guide'] : []);
            const before = structuredClone(s.quests[q.id]);
            const r = story(s, 'I get on with the job', { act: ACT[family], target: o.work });
            assert.match(r.line, /^NOT DONE — .*none of his contracts has this work here now/);
            assert.deepEqual(r.state.quests[q.id].latched || {}, before.latched || {});
            assert.equal(r.p.events.filter((e) => ['party.member', 'check.recorded', 'feature.set'].includes(e.t)).length, 0);
            sc.go(o.from || o.site);
        }
        s = sc.s;
        const listedWork = fieldWork(s);
        assert.ok(listedWork.length, `${family}: FIELD WORK lists his work here`);
        assert.ok(listedWork.every((f) => f.act === ACT[family] || (family === 'guard' && f.act === 'drive') || (family === 'reclaim' && f.act === 'stand')), JSON.stringify(listedWork));
        // negative: an act FIELD WORK does not list for this target is refused by the planner's check and by the engine
        const work = listedWork[0];
        const wrong = ['guide', 'catch', 'drive', 'clear', 'stand'].find((a) => !listedWork.some((f) => f.act === a && f.target === work.target));
        const ctx = withContentSkills(planContext(s, content, buildCatalog(s, content, { c: true })), content, s);
        const text = `*I see to it: ${work.what}*`;
        const bad = parsePlan(JSON.stringify({ commands: [{ seq: 1, type: 'field', act: wrong, target: work.target, quote: text.replace(/\*/g, '') }] }), vocab, ctx, text);
        assert.ok(bad.errors.some((e) => /FIELD WORK lists|act must be/.test(e)), JSON.stringify(bad.errors));
        const refused = story(s, text, { act: wrong, target: work.target });
        assert.match(refused.line, /^NOT DONE/);
        assert.equal(refused.p.events.filter((e) => ['party.member', 'check.recorded'].includes(e.t)).length, 0);
        // positive: what FIELD WORK lists, again and again until the work is done, as his words
        let state = s;
        for (let i = 0; i < 16 && fieldWork(state).length; i++) {
            const f = fieldWork(state)[0];
            const said = `*I see to it: ${f.what}*`;
            const plan = parsePlan(JSON.stringify({ commands: [{ seq: 1, type: 'field', act: f.act, target: f.target, quote: said.replace(/\*/g, '') }] }), vocab, withContentSkills(planContext(state, content, buildCatalog(state, content, { c: true })), content, state), said);
            assert.deepEqual(plan.errors || [], [], JSON.stringify(plan.errors));
            const mapped = mapPlan(plan.commands, planContext(state, content, buildCatalog(state, content, { c: true })), content, said, state);
            assert.deepEqual(mapped.commands.map((c) => c.type), ['field']);
            const r = story(state, said, mapped.commands[0]);
            assert.match(r.line, /^FIELD WORK \(the contract's\) — /, r.line);
            assert.doesNotMatch(r.p.events.map((e) => e.t).join(' '), /encounter\.started|combat\./, 'the field work starts no fight');
            state = r.state;
            if (f.act === 'guide') {
                const m = state.party.members[f.target];
                assert.equal(m.mode, 'follow'); assert.equal(m.combat, false, 'the ward has no fighting role'); assert.equal(m.duty, o.work);
            }
            if (f.act === 'stand') assert.ok(r.p.events.some((e) => e.t === 'time.advanced' && e.d.why === 'field work'), 'the watch takes its time block');
        }
        // the contract as #field would leave it: done where it is done here, else delivered at its destination
        const qq = state.quests[q.id];
        assert.equal(qq.status, 'active', `${family}: the contract stands after his work`);
        if (o.to) {
            const id = ward(state, qq, o);
            if (o.animal) assert.equal(state.entities[id].custody, 'pc'); else assert.equal(state.party.members[id].mode, 'follow');
        } else assert.ok(goalState(state, content, qq).ready || qq.objectives.some((x) => qq.latched?.[x.id]), JSON.stringify(qq.latched));
        assert.deepEqual(qq.standard_workers || [], [], 'no share of the payout for a ward');
        assert.deepEqual(validateState(state, content), []);
    });
});

test('AP-08 the planner contract: the field line, its rule and FIELD WORK only where there is field work; ids, acts and a fight are checked', async () => {
    const plain = plannerSystem(vocab);
    assert.doesNotMatch(plain, /- field \{act, target\}|FIELD WORK/);
    assert.equal(plannerSystem(vocab, { fieldWork: false }), plain, 'every prompt without field work is the one of before');
    assert.doesNotMatch(plannerSystem(vocab, { fight: true, fieldWork: true }), /- field \{act, target\}/, 'not in a fight');
    const sc = scenario('capture');
    sc.go(sc.o.from);
    const ctx = withContentSkills(planContext(sc.s, content, buildCatalog(sc.s, content, { c: true })), content, sc.s);
    assert.equal(ctx.fieldWork.length, 1);
    const [f] = ctx.fieldWork;
    assert.match(plannerSystem(vocab, { ruleset: 2, fieldWork: true }), /- field \{act, target\}: the work of one of his Guild contracts listed in FIELD WORK/);
    assert.ok(plannerUser(ctx, 'I grab it').includes(`FIELD WORK (his active Guild contracts; the command field with act and id):\n- catch ${f.target}: ${f.what} (${sc.q.title})`));
    const said = 'I edge closer and grab it by the horns';
    const plan = (c) => parsePlan(JSON.stringify({ commands: [{ seq: 1, type: 'field', quote: said, ...c }] }), vocab, ctx, said);
    assert.deepEqual(plan({ act: 'catch', target: f.target }).errors || [], []);
    assert.ok(plan({ act: 'catch', target: 'mon.somebody_else' }).errors.some((e) => /target must be an id from FIELD WORK/.test(e)));
    assert.ok(plan({ act: 'tame', target: f.target }).errors.some((e) => /act must be one of guide, catch, drive, clear, stand/.test(e)));
    assert.ok(plan({ act: 'catch', target: f.target, result: 'caught' }).errors.some((e) => /unknown field result/.test(e)), 'the engine decides the outcome');
    // in a fight the field step is not taken (like attempt)
    const mapped = mapPlan(plan({ act: 'catch', target: f.target }).commands, { ...ctx, fight: true }, content, said, sc.s);
    assert.deepEqual((mapped.commands || []).filter((c) => c.type === 'field'), []);
    assert.ok(mapped.notes.some((n) => /^not possible during a fight: /.test(n)), JSON.stringify(mapped.notes));
});

test('AP-08 agency: a question, a plan for later or a refusal is no field work; the act he does now is', () => {
    const sc = scenario('capture');
    sc.go(sc.o.from);
    const target = fieldWork(sc.s)[0].target;
    const guard = (message, quote) => guardCommands(message, [{ seq: 1, type: 'field', act: 'catch', target, quote }], guardContext(sc.s, content));
    assert.equal(guard('Should I catch the goat alive?', 'catch the goat alive').kept.length, 0);
    assert.equal(guard('I\'ll catch the goat tomorrow morning.', 'catch the goat tomorrow morning').kept.length, 0);
    assert.equal(guard('I do not catch the goat.', 'catch the goat').kept.length, 0);
    assert.equal(guard('A goat? Why would I chase a goat?', 'chase a goat').kept.length, 0);
    assert.equal(guard('*I lunge and catch the goat by its horns*', 'I lunge and catch the goat by its horns').kept.length, 1);
    assert.equal(guard('*I lunge and catch the goat by its horns*', 'I wrestle the goat down').kept.length, 0, 'the quote must be in his message');
});

test('AP-08 through the host: his message with the scripted planner answer books the clearing of an interrupt contract, and the planner saw FIELD WORK', async () => {
    await withForce(QUIET, async () => {
        const { g: h } = await registered({ board: null });
        const job = listed(h).find((q) => q.family === 'interrupt' || q.family === 'open');
        assert.ok(job, `a quiet contract with field work is on the first board: ${listed(h).map((q) => q.family)}`);
        await say(h, 'I take that contract.', { type: 'quest.accept', quest: job.id, quote: 'I take that contract' });
        await h.reply('The clerk logs it.', { expected: {}, deltas: [] });
        assert.equal(h.state().quests[job.id].status, 'active');
        const o = h.state().quests[job.id].objectives.find((x) => x.block === 'DISABLE');
        await say(h, `I walk out to ${h.state().places[o.site].name}.`, GO(o.site, `I walk out to ${h.state().places[o.site].name}`));
        await h.reply('He walks out there.', { expected: { 1: { arrived: true, at: o.site, with: null } }, deltas: [] });
        assert.equal(h.state().scene.at, o.site);
        const asked = [];
        const ask = h.llm;
        h.llm = async (req) => { if (req.purpose.startsWith('plan')) asked.push(req); return ask(req); };
        const text = '*I climb up and tear the false signal down*';
        await say(h, text, { type: 'field', act: 'clear', target: o.feature, quote: 'I climb up and tear the false signal down' });
        h.llm = ask;
        assert.ok(asked.length, 'the planner was asked');
        assert.match(asked[0].messages[0].content, /- field \{act, target\}/);
        assert.match(asked[0].messages[1].content, new RegExp(`FIELD WORK \\(his active Guild contracts; the command field with act and id\\):\\n- clear ${o.feature.replace(/\./g, '\\.')}: `));
        const events = rec(h.chat.findLast((m) => m.is_user)).events;
        const outcome = events.findLast((e) => e.t === 'outcome.recorded').d.outcome;
        const step = outcome.resolutions.find((r) => r.type === 'field');
        assert.ok(step, JSON.stringify(outcome.resolutions));
        assert.equal(step.status, 'resolved');
        assert.ok(!events.some(e => e.t === 'check.recorded' && e.d.feature === o.feature));
        assert.equal(events.filter(e => e.t === 'time.advanced' && e.d.why === 'field work').reduce((n,e)=>n+e.d.minutes,0),10);
        assert.equal(h.state().features[o.feature].status,'disabled');
        assert.equal(h.state().quests[job.id].status,'active');
    });
});
