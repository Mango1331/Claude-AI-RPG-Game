// Runtime V4 on the chat (src/v4/runtime.js): the commit barrier and its gap, failures of the interpreter and the
// extractor, swipes, edits, resuming after a reload, V3 campaigns untouched, and a fight in a V4 campaign (the V3
// combat engine, unchanged; the reply read by the extractor like every other).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadContent, ROOT } from '../helpers.js';
import { Chat4, GREETING } from './harness.js';
import { ensureCampaign, foldChat, rec } from '../../src/host.js';
import {
    prepareGenerationAsync, processReplyAny, runExtraction, applyExtraction, extractionRequest, pendingExtraction, campaignRuntime,
    onEditedV4, LATE_CORRECTION,
} from '../../src/v4/runtime.js';
import { routeTurn } from '../../src/v4/turn.js';
import { validateState } from '../../src/validate.js';

const content = await loadContent();
const gold = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/testrun_v12/gold_v4.json'), 'utf8'));
const T = (id) => gold.turns.find((t) => t.id === id);
const fill = (answer) => {
    const a = structuredClone(answer);
    for (const d of a.deltas || []) {
        const spec = content.deltaVocab.deltas.find((x) => x.type === d.type);
        for (const [k, f] of Object.entries(spec?.fields || {})) if (d[k] === undefined) {
            if (f.nullable) d[k] = null;
            else if (k === 'count') d[k] = 1;
            else if (k === 'anchor' && d.type === 'creature.new') {
                d[k] = [...content.anchors.values()].find((a) => a.aliases.some((x) => x.toLowerCase() === String(d.species || '').toLowerCase()))?.id || 'rat';
            }
        }
    }
    return a;
};

async function created(opts = {}) {
    const g = new Chat4(content, { listings: gold.board_generator.listings, ...opts });
    const w = content.classes.get('warrior');
    await g.player('Warrior');
    await g.player(w.skill_pool.slice(0, 2).map((id) => content.skills.get(id).name).join(' and '));
    return g;
}

test('the campaign runtime: a new campaign carries Runtime V4 and path C', async () => {
    const g = await created();
    assert.equal(campaignRuntime(g.chat), 'v4');
    assert.equal(g.state().meta.runtime, 'v4');
    const chat = [{ mes: GREETING, is_user: false, is_system: false, extra: {} }];
    ensureCampaign(chat, content, { seed: 7 });
    assert.equal(campaignRuntime(chat), 'v4');
    assert.equal(rec(chat[0]).events.find((e) => e.t === 'campaign.started').d.path, 'c');
});

test('the greeting of a new chat starts the campaign in the runtime set for new campaigns (SillyTavern 1.19 sends MESSAGE_RECEIVED "first_message" for it)', () => {
    const v4 = [{ mes: GREETING, is_user: false, is_system: false, extra: {} }];
    assert.equal(processReplyAny(v4, 0, content, { seed: 7 }).changed, true);
    assert.equal(campaignRuntime(v4), 'v4');
    assert.equal(foldChat(v4).state.scene.at, 'loc.redmarch.verge');
});

test('the router: commands, creation, combat and stealth stay with the V3 engine; everything else is a story turn', async () => {
    const g = await created();
    const s = g.state();
    assert.equal(routeTurn(s, content, '#status'), 'v3');
    assert.equal(routeTurn(s, content, '*i sneak along the hedge*'), 'v3');
    assert.equal(routeTurn(s, content, '*i walk to the guild*'), 'v4');
    const fresh = new Chat4(content);
    assert.equal(routeTurn(fresh.state(), content, 'Warrior'), 'v3', 'character creation');
});

test('barrier: a reply not read before the next message is a recorded gap; its late answer is dropped; the next block corrects', async () => {
    const g = await created();
    const t = T('t1');
    await g.player(t.player, t.commands);
    // the reply arrives, its extraction is pending ...
    g.chat.push({ mes: 'He walks up to the Guild hall.', is_user: false, is_system: false, extra: {} });
    const id = g.chat.length - 1;
    assert.equal(processReplyAny(g.chat, id, content, {}).extract, true);
    const req = extractionRequest(g.chat, id, content);
    assert.ok(req);
    // ... and the player sends the next message before it was committed
    const next = await g.player(T('t2').player, T('t2').commands);
    const r = rec(g.chat[id]);
    assert.equal(r.extraction.status, 'late');
    assert.equal(r.events[0].t, 'extract.failed');
    assert.deepEqual(r.corrections, [LATE_CORRECTION]);
    assert.ok(next.context.text.includes(LATE_CORRECTION), 'the next engine block says what was not recorded');
    const late = applyExtraction(g.chat, id, content, { valid: true, complete: true, value: fill(t.recovery), missing: [], errors: [] }, { hash: req.hash });
    assert.equal(late.changed, false, 'a late answer never lands behind a later turn');
    assert.deepEqual(validateState(g.state(), content), []);
});

// Arch-Paket 4 (§13.7.4): adapted expectation – no repair round and no fail-closed block any more: one emergency retry,
// then the turn's standard results stand (the default arrival of Paket 3) and the next action goes on
test('an extractor that answers nothing usable gets one primary call plus one emergency retry; the standard results stand and the turn goes on', async () => {
    const g = await created();
    const t = T('t1');
    await g.player(t.player, t.commands);
    const r = await g.reply('He walks up to the Guild hall.', 'Sure! He arrived at the hall and met a clerk.');
    assert.equal(r.record.extraction.status, 'failed');
    assert.equal(r.record.extraction.incomplete, true);
    assert.equal(r.record.events.at(-1).t, 'extract.failed');
    assert.equal(r.record.continuation, undefined, 'world_not_applied ends nothing');
    assert.deepEqual(g.calls.filter((c) => c.purpose.startsWith('extract')).map((c) => c.purpose), ['extract', 'extract_emergency'], 'one primary extraction plus one emergency retry only');
    assert.equal(g.state().scene.at, 'loc.redmarch.guild_hall', 'his way arrives by default: the standard result stands');
    assert.match(g.chat[r.id].extra.display_text, /WORLD TAKEOVER INCOMPLETE/);
    const next = await g.player(T('t2').player, []);
    assert.equal(next.action, 'context', 'the next action is not blocked');
    assert.doesNotMatch(next.context.text, /could not read what your last reply established/);
});

test('a planner answer that stays invalid books nothing and is asked again on Regenerate (no cache)', async () => {
    const g = await created();
    const base = g.llm;
    let fail = true;
    g.llm = async (req) => (req.purpose.startsWith('plan') && fail ? 'I think he wants to go to the guild.' : base(req));
    const p = await g.player(T('t1').player, T('t1').commands);
    const r = rec(g.chat.at(-1));
    assert.equal(p.action, 'not_executed');
    assert.match(p.notice, /planner failed/i);
    assert.equal(r.interp.failed, true);
    assert.deepEqual(r.events, [], 'a failed planner does not create a story turn or world events');
    const continued = await prepareGenerationAsync(g.chat, content, { type: 'continue', llm: g.llm });
    assert.equal(continued.action, 'abort', 'Continue cannot bypass a failed interpretation');
    fail = false;
    const again = await prepareGenerationAsync(g.chat, content, { type: 'regenerate', llm: g.llm });
    assert.equal(again.action, 'context');
    assert.deepEqual(g.state().last.outcome.resolutions.map((x) => x.status), ['authorized']);
});

test('a swipe is a new reply: its own extraction; the player\'s commands, their resolution and the dice stay as they were', async () => {
    const g = await created();
    const t = T('t1');
    await g.player(t.player, t.commands);
    const die = g.state().last.outcome.check_die;
    const first = await g.reply('He walks up to the Guild hall.', fill(t.recovery));
    assert.equal(g.state().scene.at, 'loc.redmarch.guild_hall');
    const interprets = g.calls.filter((c) => c.purpose === 'interpret').length;
    // the swipe: SillyTavern copies extra into the new swipe, the text changes
    const msg = g.chat[first.id];
    msg.mes = 'He stays on the verge a while, watching the gate.';
    const again = await prepareGenerationAsync(g.chat.slice(0, first.id), content, { type: 'swipe', llm: g.llm });
    assert.equal(again.action, 'context');
    assert.equal(g.calls.filter((c) => c.purpose === 'interpret').length, interprets, 'no second interpretation');
    assert.equal(processReplyAny(g.chat, first.id, content, {}).extract, true);
    g.answer = fill({ expected: { 1: { arrived: false, at: null } }, deltas: [{ seq: 1, type: 'time', minutes: 15 }] });
    await runExtraction(g.chat, first.id, content, g.llm);
    const s = g.state();
    assert.equal(s.scene.at, 'loc.redmarch.verge', 'this swipe did not arrive');
    assert.equal(s.last.outcome.check_die, die);
});

test('an edited reply needs its own extraction; a reload resumes pending work', async () => {
    const g = await created();
    const t = T('t1');
    await g.player(t.player, t.commands);
    const r = await g.reply('He walks up to the Guild hall.', fill(t.recovery));
    g.chat[r.id].mes = 'He walks up to the Guild hall, tired.';
    assert.equal(onEditedV4(g.chat, r.id, content).changed, true);
    assert.equal(g.state().scene.at, 'loc.redmarch.verge');
    assert.equal(pendingExtraction(g.chat), r.id);
    await runExtraction(g.chat,r.id,content,g.llm);
    assert.equal(g.state().scene.at, 'loc.redmarch.guild_hall');
    await g.player(T('t2').player, T('t2').commands);
    g.chat.push({ mes: 'The clerk names the fee.', is_user: false, is_system: false, extra: {} });
    const id = g.chat.length - 1;
    processReplyAny(g.chat, id, content, {});
    assert.equal(pendingExtraction(g.chat), id, 'index.js restarts it after a reload');
});

test('a fight in a V4 campaign: his attack opens it, his next attack goes to the combat engine with no model call', async () => {
    const g = await created();
    await g.player('*i walk down into the cellar*', [{ seq: 1, type: 'go', to: { new: 'cellar' }, quote: 'i walk down into the cellar' }]);
    const r1 = await g.reply('Two rats squeak in the dark.', fill({ expected: { 1: { arrived: true, at: { new: { name: 'cellar', kind: 'site', parent: 'loc.redmarch' } } } }, deltas: [
        { seq: 1, type: 'arrive', at: { new: { name: 'cellar', kind: 'site', parent: 'loc.redmarch' } } },
        { seq: 2, type: 'creature.new', life:'alive', ref: 'cellar rat', species: 'rat', anchor: 'rat', desc: ['grey'], count: 2, present: true, band: 'ENGAGED' },
    ] }));
    assert.equal(r1.record.extraction.status, 'applied');
    // .305: Ruleset 2 opens a fight by an authorized attacker (PULSE) or by his own attack, never by the story's word alone
    const rat = Object.values(g.state().entities).find((e) => e.kind === 'creature' && g.state().scene.present.includes(e.id));
    const w0 = content.classes.get('warrior');
    await g.player('*i strike at the nearest rat*', [{ seq: 1, type: 'use_skill', skill: w0.basic_attack, target: rat.id, quote: 'i strike at the nearest rat' }]);
    let s = g.state();
    assert.ok(s.encounter, 'the fight is open');
    assert.equal(Object.values(s.encounter.combatants).filter((c) => c.id !== 'pc').length, 2, 'two individual rats, no group creature');
    await g.reply('He strikes; the rats squeal and turn on him.', fill({ expected: {}, deltas: [] }));
    s = g.state();
    assert.ok(s.encounter, 'the fight goes on');
    // the player's attack is resolved by the V3 engine: no interpreter call
    const interprets = g.calls.filter((c) => c.purpose === 'interpret').length;
    const target = s.encounter.combatants[s.encounter.order.find((id) => id !== 'pc')].label;
    const w = content.classes.get('warrior');
    const skill = content.skills.get(w.basic_attack).name;
    const p = await g.player(`${skill} on ${target}`, []);
    assert.equal(g.calls.filter((c) => c.purpose === 'interpret').length, interprets);
    assert.equal(g.state().last.outcome.kind, 'combat');
    assert.match(p.context.text, /RESOLVED THIS TURN/);
    assert.doesNotMatch(p.context.text, /FACT REPORT:|write the fact report|report is still due/i);
    assert.ok(p.context.text.includes('No <avereth> block'), 'prose only, in combat too');
    // the combat reply is read too: no travel while the fight runs
    const r2 = await g.reply('He strikes; the rat squeals.', fill({ expected: {}, deltas: [{ seq: 1, type: 'arrive', at: 'loc.redmarch.guild_hall' }] }));
    // Arch-P3/4 (§13.4.1, §13.7.2, §13.8): the arrive at the hall refused (no_go/combat) → arrive is no line any more and
    // nothing is refused for it; without a step of his he is not moved: still in the cellar, the fight goes on
    assert.equal(r2.record.extraction.status, 'applied');
    assert.ok(!(r2.record.rejected || []).some((x) => x.rule === 'no_go'));
    s = g.state();
    assert.notEqual(s.scene.at, 'loc.redmarch.guild_hall');
    assert.ok(s.encounter, 'the fight goes on');
    assert.deepEqual(validateState(s, content), []);
});

test('D2 Pike M27: empty or length-limited plans get one larger retry, never a partial turn', async () => {
    const g = await created();
    const before = structuredClone(g.state());
    // Original words. The archive has two empty "length" answers.
    const msg = { is_user: true, extra: {}, mes: '"Orvald, get behind the frames. Coin, Theobald. You owe Fergal two paddles." I plant my feet between the boars and the boy, sword out behind my shield.' };
    g.chat.push(msg);
    const calls = [];
    const llm = async q => { calls.push(q); return { content: '', finish_reason: 'length' }; };
    const refusal = await prepareGenerationAsync(g.chat, content, { llm });
    assert.equal(refusal.action, 'not_executed');
    assert.match(refusal.notice, /no complete action list/);
    assert.deepEqual(calls.map(q => [q.purpose,q.maxTokens]), [['plan',2000],['plan_repair',4000]]);
    assert.deepEqual(calls[1].messages.slice(0,-1), calls[0].messages);
    assert.equal(rec(msg).plan.recovery, 'empty');
    assert.deepEqual(rec(msg).events, []);
    assert.deepEqual(foldChat(JSON.parse(JSON.stringify(g.chat))).state, before);

    // Even a parseable prefix at the length cap cannot commit an action.
    const turn = T('t1');
    const retry = await created();
    const prior = structuredClone(retry.state());
    retry.chat.push({ is_user: true, extra: {}, mes: turn.player });
    const answer = JSON.stringify({ commands: turn.commands });
    const partial = await prepareGenerationAsync(retry.chat, content, { llm: async () => ({content:answer, finish_reason:'length'}) });
    assert.equal(partial.action, 'not_executed');
    assert.deepEqual(retry.state(), prior);
    const complete = await prepareGenerationAsync(retry.chat, content, { type:'regenerate', llm:async q =>
        q.purpose === 'plan' ? { content:'', finish_reason:'length' } : answer });
    assert.equal(complete.action, 'context');
    assert.deepEqual(retry.state().last.outcome.resolutions.map(r => r.status), ['authorized']);
});

test('Planner transport retry reuses the request, stale or cancelled input spends nothing', async () => {
    for (const kind of ['transport','stale','cancelled']) {
        const g = await created();
        const msg = { is_user:true, extra:{}, mes:'I watch the road.' };
        g.chat.push(msg);
        const before = structuredClone(g.state());
        const calls = [];
        const llm = async q => {
            calls.push(q);
            if (kind === 'stale') { msg.mes = 'I change my mind.'; return '{bad'; }
            if (kind === 'cancelled') throw Object.assign(new Error(kind), { code:'LLM_CANCELLED' });
            return calls.length === 1 ? null : '{"commands":[]}';
        };
        const out = await prepareGenerationAsync(g.chat, content, { llm });
        if (kind === 'transport') {
            assert.deepEqual(calls.map(q=>q.purpose), ['plan','plan_recovery']);
            assert.deepEqual(calls[0].messages, calls[1].messages);
            assert.equal(out.action, 'context');
            assert.equal(rec(msg).plan.recovery, 'transport');
        } else {
            assert.equal(calls.length, 1);
            assert.equal(out.action, 'abort');
            if (kind === 'stale') assert.equal(rec(msg), undefined);
            assert.deepEqual(g.state(), before);
        }
    }
});

test('WE-01 Linn M129: a stopping point does not authorize entering the hazard', async () => {
    const g = await created();
    const id = 'feat.2';
    const f = { id, at:g.state().scene.at, name:'sunken flags past six sound paces', kind:'hazard', hidden:false,
        status:'active', trigger:'cross', stat:'AGI', difficulty:'moderate', harm:'hp', history:[] };
    rec(g.chat.findLast(m => rec(m)?.events)).events.push({t:'feature.set', d:{feature:f}});
    const original = {seq:1,type:'attempt',feature:id,aim:'pass',approach:'on the line as far as the sixth flag',
        stat:'AGI',tool:null,possible:null,quote:'i enter on the line as far as the sixth flag'};
    async function trial(change) {
        const chat = structuredClone(g.chat);
        const command = {...original,...change};
        chat.push({is_user:true,is_system:false,mes:command.quote,extra:{}});
        const llm = async () => JSON.stringify({commands:[command]});
        const result = await prepareGenerationAsync(chat,content,{llm});
        const events = rec(chat.at(-1)).events;
        return {action:result.action,events,state:foldChat(JSON.parse(JSON.stringify(chat))).state};
    }
    for (const change of [{},{crossing:original.approach},{crossing:'I cross the flags'}]) {
        const blocked = await trial(change);
        assert.equal(blocked.action,'not_executed');
        assert.deepEqual(blocked.events,[]);
    }
    const stop = await trial({aim:'approach'});
    assert.equal(stop.action,'context');
    assert.equal(stop.state.features[id].status,'active');
    assert.ok(!stop.events.some(e => ['feature.set','resource.changed','check.recorded'].includes(e.t)));
    const cross = await trial({quote:'I cross the sunken flags on the line.',approach:'on the line',crossing:'cross the sunken flags'});
    assert.equal(cross.action,'context');
    assert.equal(cross.events.find(e => e.t === 'check.recorded')?.d.feature,id);
});
