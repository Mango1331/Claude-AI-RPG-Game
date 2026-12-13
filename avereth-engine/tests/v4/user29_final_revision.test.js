// User29 final acceptance (Fachplan §9.3 item 3): inside the new build, a new campaign's rest (P14 STA 50 %/h) and the
// passive command (P16) survive save, reload and continuation, and Regenerate, Swipe and Edit read the record as before
// (no second booking, an edit planned anew takes it back). Helper (P06), absent companion (P12), treatment (P11) and the
// reasoning list (P35) have their own revision tests in the AP files (user29_ap1_helpers, user29_ap2_guild_custody,
// user29_ap2_paid_treatment, user29_ap7_think).
import test from 'node:test';
import assert from 'node:assert/strict';
import { campaign, say, inject, lastUser } from './patch8_lib.js';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { deriveCharacter } from '../../src/derived.js';
import { engineEvidence, passiveOffers } from '../../src/v4/passive_growth.js';
import { validateState } from '../../src/validate.js';

const content = await loadProductContent();
const ACT = (kind, more = {}) => ({ type: 'activity', kind, what: null, minutes: null, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, ...more });
const sta = (s) => s.entities.pc.sheet.sta;

test('U29 final: a new campaign\'s narrated rest books STA 50 %/h once; regenerate and swipe reuse it, a reload folds it, an edit planned anew takes it back', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    const max = deriveCharacter(g.state().entities.pc.sheet, content).maxSta;
    inject(g, [{ t: 'resource.changed', d: { id: 'pc', resource: 'sta', value: 0 } }]);
    assert.equal(sta(g.state()), 0);
    await say(g, '*i rest for an hour*', ACT('rest', { minutes: 60, quote: 'i rest for an hour' }));
    const u = g.chat.findLastIndex((m) => m.is_user);
    const booked = Math.floor(max * 50 / 100);
    assert.equal(sta(g.state()), booked, 'P14: one hour of rest gives half of the STA maximum');
    const events = JSON.stringify(lastUser(g).events);
    await g.reply('He rests by the verge for an hour.', { expected: {}, deltas: [] });
    const asked = [];
    const llm = g.llm;
    g.llm = async (q) => { if (q.purpose.startsWith('plan')) asked.push(q.purpose); return llm(q); };
    // regenerate: the record of his message is reused, nothing planned or booked again
    g.chat.pop();
    const again = await prepareGenerationAsync(g.chat, content, { type: 'regenerate', settings: { planner: true }, llm: g.llm });
    assert.equal(again.action, 'context');
    assert.deepEqual([asked.length, JSON.stringify(lastUser(g).events), sta(g.state())], [0, events, booked]);
    await g.reply('He rests a while longer under the hedge.', { expected: {}, deltas: [] });
    // swipe of the reply: the same
    g.chat.pop();
    await prepareGenerationAsync(g.chat, content, { type: 'swipe', settings: { planner: true }, llm: g.llm });
    assert.deepEqual([asked.length, JSON.stringify(lastUser(g).events), sta(g.state())], [0, events, booked]);
    await g.reply('He rests.', { expected: {}, deltas: [] });
    // save and reload: the fold of the saved chat is the same state; validation clean
    const saved = JSON.parse(JSON.stringify(g.chat));
    assert.deepEqual(foldChat(saved).state, g.state());
    assert.deepEqual(validateState(foldChat(saved).state, content), []);
    // continuation on the reloaded chat: a second hour adds the next half, capped at the maximum
    await say(g, '*i rest for another hour*', ACT('rest', { minutes: 60, quote: 'i rest for another hour' }));
    assert.equal(sta(g.state()), Math.min(max, booked + Math.floor(max * 50 / 100)));
    await g.reply('He rests on.', { expected: {}, deltas: [] });
    // edit of the first rest message, planned anew without a rest: its STA is gone, the later hour stays its own
    const before = asked.length;
    g.chat.length = u + 1;
    g.chat[u].mes = '*i look down the road*';
    g.plans = [JSON.stringify({ commands: [] })];
    await prepareGenerationAsync(g.chat, content, { type: 'normal', settings: { planner: true }, llm: g.llm });
    assert.equal(asked.length, before + 1, 'planned anew');
    assert.ok(!lastUser(g).events.some((e) => e.t === 'resource.changed' && e.d.resource === 'sta'));
    assert.equal(sta(g.state()), 0, 'the edited message books no rest');
});

test('U29 final: the passive command (P16) survives save, reload and continuation; deleting it takes the acceptance back', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    const base = g.llm;
    g.llm = async (q) => (q.purpose.startsWith('forge') ? 'not json' : base(q));
    const r0 = engineEvidence(g.state(), content, { key: 'u29.final', quality: 'legendary', why: 'an engine fixture of the User29 final acceptance', effects: [{ kind: 'stat_bonus', stat: 'DEF', value: 4 }] });
    assert.deepEqual(r0.errors, []);
    inject(g, r0.events);
    await say(g, '*i rest for ten minutes*', ACT('rest', { minutes: 10, quote: 'i rest for ten minutes' }));
    await g.reply('He rests.', { expected: {}, deltas: [] });
    const offer = passiveOffers(g.state()).find((d) => d.evidence === 'engine:u29.final');
    assert.ok(offer);
    const r = await say(g, `#passives accept ${offer.id}`);
    assert.equal(r.action, 'panels');
    const gained = structuredClone(g.state().entities.pc.sheet.passives);
    assert.equal(Object.keys(gained).length, 1);
    // save and reload
    const saved = JSON.parse(JSON.stringify(g.chat));
    assert.deepEqual(foldChat(saved).state, g.state());
    assert.deepEqual(validateState(foldChat(saved).state, content), []);
    // continuation: a narrated turn after the panel keeps the Passive and offers nothing again
    await say(g, '*i walk on*');
    await g.reply('He walks on.', { expected: {}, deltas: [] });
    assert.deepEqual(g.state().entities.pc.sheet.passives, gained);
    assert.deepEqual(passiveOffers(g.state()), []);
    // revision: without the command and its panel the offer is open again
    const i = g.chat.findIndex((m) => m.is_user && m.mes.startsWith('#passives accept'));
    const withoutIt = structuredClone(g.chat).slice(0, i);
    assert.equal(passiveOffers(foldChat(withoutIt).state).length, 1);
});
