// E8 (UI masterplan §6.6, action catalog §3.4–§3.7): developments, learning, Stat Points, the payment card and the
// environment. Equality probes on archived states (tests/ui/fixtures/scenarios.json.gz, s10_charakter at 83: an E Mage
// with a Skill evolution and the E class choice offered and 10 free points): the typed answer in "Text ist nur
// Rollenspiel" books what the planned command books, without a planner call; counter-probes: a fight, an offer that is
// gone, a missing source, no duration. The Stat Points are one atomic #assign; a payment card is exactly #pay <id>.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { rec, foldChat } from '../../src/host.js';
import { validateActionSelection, actionPrefix, reconcileHudPlan } from '../../src/action_input.js';
import { growthModel, durationFields } from '../../src/ui/model/growth.js';
import { sheetModel, paymentsModel, presentModel } from '../../src/ui/model/panes.js';
import { sheetHtml, paymentsHtml, presentHtml } from '../../src/ui/view/hub.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const U20 = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url)))).chat;
const CHAR = SC.s10_charakter.chat;
const base = () => structuredClone(CHAR.slice(0, 83));
const EVO = 'dec.skill.evo_mage_flame_lance_rank_enc_t33_enc_t36';

function scripted(queue, calls = []) {
    return async ({ purpose }) => {
        calls.push(purpose);
        const next = queue.shift();
        assert.equal(next?.purpose, purpose, `unexpected ${purpose} call`);
        return next.content;
    };
}
async function typed(chat, selection, text = 'Aktion') {
    const calls = [];
    chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: actionPrefix(chat), encounter: null, mode: 'hud_roleplay', selection: { id: 'sel', ...selection }, text, label: text } } });
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls) });
    assert.deepEqual(calls, [], 'no planner call');
    return r;
}
async function planned(chat, command, quote) {
    chat.push({ mes: quote, is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, ...command, quote }] }) }]) });
}
const IGNORE = ['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded', 'intent.set'];
const booked = (chat) => (rec(chat.at(-1))?.events || []).filter((e) => !IGNORE.includes(e.t)).map((e) => ({ ...e, d: { ...e.d, quote: undefined, input: undefined } }));

test('E8 equality: accepting the Skill evolution, declining it and choosing the E class book the planned answers', async () => {
    for (const [sel, cmd, quote] of [
        [{ kind: 'development.accept', offer: EVO }, { type: 'development.accept', offer: EVO, replace: null }, 'I accept the new technique.'],
        [{ kind: 'development.decline', offer: EVO }, { type: 'development.decline', offer: EVO }, 'No, I keep my old way.'],
        [{ kind: 'development.accept', offer: 'class.e.arcane' }, { type: 'development.accept', offer: 'class.e.arcane', replace: null }, 'I take the Spellweaver path.'],
    ]) {
        const a = base(), b = base();
        assert.ok(validateActionSelection({ id: 'x', ...sel }, foldChat(a).state, content).ok);
        await typed(a, sel);
        await planned(b, cmd, quote);
        assert.ok(booked(a).length > 0, `${sel.kind} ${sel.offer} books something`);
        assert.deepEqual(booked(a), booked(b), `${sel.kind} ${sel.offer}`);
    }
    const a = base();
    await typed(a, { kind: 'development.accept', offer: 'class.e.arcane' });
    assert.equal(foldChat(a).state.entities.pc.sheet.evolution?.id, 'class.e.arcane');
});

test('E8 counter-probes: an offer that is gone, a fight, a missing source, no duration; the preview changes nothing', () => {
    const s = foldChat(base()).state, copy = JSON.stringify(s);
    assert.match(validateActionSelection({ id: 'x', kind: 'development.accept', offer: 'dec.none' }, s, content).reason, /^Nicht möglich: /);
    assert.equal(validateActionSelection({ id: 'x', kind: 'train', learn: 'STR' }, s, content).reason, 'Eine Dauer wählen.');
    assert.equal(validateActionSelection({ id: 'x', kind: 'train', learn: 'STR', minutes: 60, until: 'noon' }, s, content).reason, 'Eine Dauer wählen.');
    assert.match(validateActionSelection({ id: 'x', kind: 'study', material: 'obj.no_such_manual', minutes: 60 }, s, content).reason, /^Nicht möglich: /);
    assert.equal(JSON.stringify(s), copy, 'nothing of the state changed');
    const fight = foldChat(SC.s07_kampf.chat, 81).state;
    assert.ok(fight.encounter && fight.decisions.some((d) => d.kind === 'class'));
    assert.equal(validateActionSelection({ id: 'x', kind: 'development.accept', offer: 'class.e.arcane' }, fight, content).reason, 'Nicht während eines Kampfes.');
    assert.equal(validateActionSelection({ id: 'x', kind: 'train', learn: 'STR', minutes: 60 }, fight, content).reason, 'Nicht während eines Kampfes.');
});

test('E8 equality: practising a Skill and training a stat as a typed turn book the planned activity (time and progress)', async () => {
    for (const [sel, quote] of [[{ kind: 'train', learn: 'mage.flame_lance', ...durationFields('60') }, 'I practise Flame Lance for an hour.'],
        [{ kind: 'train', learn: 'STR', ...durationFields('until:evening') }, 'I train my strength until evening.']]) {
        const a = base(), b = base();
        await typed(a, sel);
        await planned(b, { type: 'activity', kind: 'train', what: null, minutes: sel.minutes ?? null, until: sel.until ?? null, learn: sel.learn, learn_rank: null, teacher: null, tags: null, aspects: null, material: null }, quote);
        assert.ok(booked(a).some((e) => e.t === 'time.advanced'), 'time passes');
        assert.deepEqual(booked(a), booked(b), sel.learn);
    }
    // the mixed mode binds kind, learn and duration
    const input = { selection: { id: 'sel', kind: 'train', learn: 'STR', minutes: 60 }, text: 'x' };
    assert.equal(reconcileHudPlan(input, [{ seq: 1, type: 'activity', kind: 'train', what: null, minutes: 60, until: null, learn: 'STR', learn_rank: null, teacher: null, tags: null, aspects: null, material: null, quote: 'x' }], { id: 'sel', decision: 'use', seqs: [1] }).ok, true);
    assert.equal(reconcileHudPlan(input, [{ seq: 1, type: 'activity', kind: 'train', minutes: 120, until: null, learn: 'STR', quote: 'x' }], { id: 'sel', decision: 'use', seqs: [1] }).ok, false);
});

test('E8: the Stat Points are one atomic #assign; the pane asks again before it', async () => {
    const chat = base(), before = foldChat(chat).state.entities.pc.sheet;
    chat.push({ mes: '#assign INT 2 WIL 1', is_user: true, is_system: false, extra: {} });
    const calls = [];
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls) });
    assert.deepEqual(calls, []);
    assert.equal(r.action, 'panels');
    const after = foldChat(chat).state.entities.pc.sheet;
    assert.equal(after.stats.INT, before.stats.INT + 2);
    assert.equal(after.stats.WIL, before.stats.WIL + 1);
    assert.equal(after.free_points, before.free_points - 3);
    const s = foldChat(base()).state, g = growthModel(s, content), m = sheetModel(s, content);
    assert.equal(g.free, 10);
    assert.match(sheetHtml(m, g, { alloc: { INT: 2 } }), /data-av-assign="points"/);
    assert.match(sheetHtml(m, g, { alloc: { INT: 2, WIL: 1 }, confirm: { kind: 'assign', id: 'points' } }), /Endgültig verteilen: INT \+2, WIL \+1\?/);
    // the offers: final answers asked again; the class choice can be postponed
    const html = sheetHtml(m, g, { confirm: { kind: 'accept', id: EVO } });
    assert.match(html, /Ascendant Flame Lance endgültig annehmen\?/);
    assert.match(sheetHtml(m, g), /data-av-accept="class\.e\.arcane"/);
    assert.match(sheetHtml(m, g), /data-av-decline="dec\.class\.e"/);
    assert.match(sheetHtml(m, g, { learnOpen: true }), /data-av-learn="train\|learn\|STR"/);
});

test('E8: a payment card of this turn and place is paid by exactly #pay <id> (asked again in the status bar)', async () => {
    // the card as the engine opens it: his own words of a payment without a fixed sale (tests/v4/fix143_host.test.js)
    const chat = structuredClone(SC.s07_kampf.chat.slice(0, 25)), s = foldChat(chat).state;
    const seller = s.scene.present.find((id) => id !== 'pc' && s.entities[id]?.kind === 'npc' && s.entities[id]?.name);
    const name = s.entities[seller].name, m = `I leave five copper on the counter for ${name}.`;
    await planned(chat, { type: 'pay', to: seller, amount_cp: 5, for: null, money: { quote: 'five copper', currency_quote: null }, recipient_quote: name }, m);
    chat.push({ mes: `${name} looks at the coins.`, is_user: false, is_system: false, extra: {} });
    const i = chat.length - 1;
    if (processReplyAny(chat, i, content, {})?.extract) await runExtraction(chat, i, content, scripted([{ purpose: 'extract', content: JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null }) }]));
    const st = foldChat(chat).state;
    const list = paymentsModel(st, content);
    assert.equal(list.length, 1, 'one open card');
    const id = list[0].id;
    assert.equal(list[0].amount, 5);
    assert.match(paymentsHtml(list), new RegExp(`data-av-pay="${id.replace(/\./g, '\\.')}"`));
    assert.match(paymentsHtml(list, { confirm: id }), /Wirklich zahlen\?.*data-av-pay-yes/s);
    const coin = st.entities.pc.sheet.coin_cp;
    chat.push({ mes: `#pay ${id}`, is_user: true, is_system: false, extra: {} });
    const calls = [];
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls) });
    assert.deepEqual(calls, []);
    assert.equal(foldChat(chat).state.entities.pc.sheet.coin_cp, coin - 5);
    assert.equal(paymentsModel(foldChat(chat).state, content).length, 0, 'the card is closed');
});

test('E8: a known feature here offers drafts of his own words; nothing hidden is listed', () => {
    for (const n of [35, 53]) {
        const s = foldChat(U20, n).state, m = presentModel(s, content);
        const html = presentHtml(m);
        for (const f of m.features) assert.match(html, new RegExp(`I examine the ${f.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\.`));
        const hidden = Object.values(s.features || {}).filter((f) => f.hidden && f.at === s.scene.at);
        for (const f of hidden) assert.doesNotMatch(html, new RegExp(f.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    }
});
