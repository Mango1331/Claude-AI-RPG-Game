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
import { teachDraft } from '../../src/ui/model/people.js';
import { sceneHandle } from '../../src/v4/scene_handles.js';
import { sheetHtml, paymentsHtml, presentHtml } from '../../src/ui/view/hub.js';
import { itemTraits } from '../../src/v4/items.js';
import { humanSheet } from '../../src/npcgen.js';
import { npcTemplate } from '../../src/content.js';
import { teachingCommitment } from '../../src/v4/growth.js';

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

/** A typed selection in the mixed mode ("Auch Handlungen im Text berücksichtigen"): the planner reads the text and binds. */
async function mixed(chat, selection, plan, text = 'I train by the fire.') {
    const calls = [];
    chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: actionPrefix(chat), encounter: null, mode: 'hud_free', selection: { id: 'sel', ...selection }, text, label: text } } });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify(plan) }], calls) });
    return calls;
}

test('E8 mixed mode (review of .275): the bound training runs as the host checked it; a teacher, a rank, tags or aspects the planner adds do not', async () => {
    const sel = { kind: 'train', learn: 'STR', minutes: 60 };
    const host = { seq: 1, type: 'activity', kind: 'train', what: null, minutes: 60, until: null, learn: 'STR', learn_rank: null, teacher: null, tags: null, aspects: null, material: null, quote: 'I train by the fire.' };
    const a = base(), b = base();
    await typed(a, sel, 'I train by the fire.');
    // the planner's bound command brings a rank, tags and aspects of its own (fields the binding does not compare)
    const calls = await mixed(b, sel, { commands: [{ ...host, learn_rank: 'E', tags: ['Fire'], aspects: ['Fire'] }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } });
    assert.deepEqual(calls, ['plan']);
    assert.ok(!rec(b.at(-1)).action_error, rec(b.at(-1)).action_error);
    const run = rec(b.at(-1)).events.find((e) => e.t === 'cmd.interpreted').d.commands.find((c) => c.seq === 1);
    assert.deepEqual([run.learn, run.minutes, run.learn_rank, run.tags, run.aspects, run.teacher, run.material], ['STR', 60, null, null, null, null, null], 'the host\'s command ran');
    assert.ok(booked(b).some((e) => e.t === 'time.advanced'));
    assert.deepEqual(booked(b), booked(a), 'the same booking as the typed turn without a planner');
});

/** s10_charakter at 83 with engine events: a primer of the bolt in his pack, a hedge mage here who sold him lessons. */
function withPrimerAndTeacher() {
    const chat = base(), s = foldChat(chat).state, r = rec(chat.findLast((m) => m.extra?.avereth?.events?.length));
    const name = 'Primer of the Bolt', teaches = { source: 'manual', fn: 'bolt', tags: ['Arcane'], aspects: null };
    r.events.splice(-1, 0,
        { t: 'object.created', d: { object: { id: 'obj.primer', name, kind: 'document', stack: false, qty: 1, unit: null, ...itemTraits(content, { name, kind: 'document', teaches }, 0), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } } } },
        { t: 'entity.created', d: { entity: { id: 'npc.mira', kind: 'npc', name: 'Mira', descriptors: ['hedge mage'], status: 'alive', location: s.scene.location, at: s.scene.at, template: 'hedge_mage', sheet: humanSheet(npcTemplate(content, 2, 'hedge_mage'), { class: 'mage' }, content) } } },
        { t: 'scene.entered', d: { id: 'npc.mira', band: 'SHORT', cover: 'none' } },
        { t: 'service.granted', d: { service: 'training', what: 'lessons', by: 'npc.mira', at: s.scene.at, turn: s.turn } });
    return chat;
}

test('E8 mixed mode (second review of .275): a bound study runs as the host checked it; a teacher the planner adds decides nothing', async () => {
    const sel = { kind: 'study', material: 'obj.primer', minutes: 60 }, text = 'Mira looks over my shoulder while I work through the primer.';
    const s0 = foldChat(withPrimerAndTeacher()).state;
    assert.ok(validateActionSelection({ id: 'x', ...sel }, s0, content).ok, 'the typed study is valid');
    assert.ok(teachingCommitment(s0, 'npc.mira'), 'Mira has sold him lessons');
    const a = withPrimerAndTeacher(), b = withPrimerAndTeacher();
    await typed(a, sel, text);
    const cmd = { seq: 1, type: 'activity', kind: 'study', what: 'the Primer of the Bolt', minutes: 60, until: null, learn: null, learn_rank: null, teacher: 'npc.mira', tags: null, aspects: null, material: 'obj.primer', quote: text };
    await mixed(b, sel, { commands: [cmd], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } }, text);
    assert.ok(!rec(b.at(-1)).action_error, rec(b.at(-1)).action_error);
    assert.deepEqual(booked(b), booked(a), 'the same booking as the typed study without a planner');
    const opened = booked(b).find((e) => e.t === 'growth.opened')?.d.goal;
    assert.equal(opened?.source?.kind, 'material', 'learned from the primer, not from Mira');
    assert.ok(teachingCommitment(foldChat(b).state, 'npc.mira'), 'the lessons he paid for are still his');
});

test('E8 mixed mode (review of .275): the chosen training restated, or the same answer to the same offer a second time, is refused, nothing booked; another goal stays an extra action', async () => {
    const host = { seq: 1, type: 'activity', kind: 'train', what: null, minutes: 60, until: null, learn: 'STR', learn_rank: null, teacher: null, tags: null, aspects: null, material: null, quote: 'I train by the fire.' };
    const twice = base();
    await mixed(twice, { kind: 'train', learn: 'STR', minutes: 60 }, { commands: [host, { ...host, seq: 2, quote: 'and again' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } });
    assert.match(rec(twice.at(-1)).plan?.hud_conflict || '', /steht nochmals im Plan/); // Nutzertest D6: internal reason in the plan record
    assert.match(rec(twice.at(-1)).action_error || '', /ein zweites Mal/);
    assert.deepEqual(booked(twice), [], 'no booking');
    // the chosen lesson restated without its teacher is still the chosen lesson (a field it leaves out is the chosen one)
    const lesson = withPrimerAndTeacher(), text = 'Mira shows me the bolt. Then I go over the bolt once more.';
    const bound = { ...host, learn: 'bolt', teacher: 'npc.mira', quote: 'Mira shows me the bolt' };
    await mixed(lesson, { kind: 'train', learn: 'bolt', teacher: 'npc.mira', minutes: 60 }, { commands: [bound, { ...bound, seq: 2, teacher: null, quote: 'Then I go over the bolt once more' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } }, text);
    assert.match(rec(lesson.at(-1)).plan?.hud_conflict || '', /steht nochmals im Plan/); // Nutzertest D6: internal reason in the plan record
    assert.match(rec(lesson.at(-1)).action_error || '', /ein zweites Mal/);
    assert.deepEqual(booked(lesson), []);
    // a further training that names no goal is no duplicate (second review of .275: the turn was refused as a whole).
    // .281 Etappe 7 (Wirtschaftsreview B11, ENT-356; expected behaviour changed by the confirmed decision): with the one
    // goal the chosen training opened, "I train some more" goes on with that goal, within the day's claim (until .280 the
    // further hour was spent and learned nothing)
    const unnamed = base();
    await mixed(unnamed, { kind: 'train', learn: 'STR', minutes: 60 }, { commands: [host, { ...host, seq: 2, learn: null, quote: 'Then I train some more' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } }, 'I train by the fire. Then I train some more.');
    assert.ok(!/steht nochmals im Plan/.test(rec(unnamed.at(-1)).plan?.hud_conflict || ''), rec(unnamed.at(-1)).action_error); // Nutzertest D6: internal reason in the plan record
    assert.equal(booked(unnamed).filter((e) => e.t === 'growth.opened').length, 1, 'the chosen training opens its goal once');
    assert.deepEqual(booked(unnamed).filter((e) => e.t === 'growth.progress').map((e) => [e.d.goal, e.d.lp, e.d.total]), [['learn.2', 10, 10], ['learn.2', 10, 20]], 'the chosen training, then the further hour on the same goal');
    assert.deepEqual(booked(unnamed).filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes), [60, 60], 'and the further hour is spent');
    const answers = base();
    await mixed(answers, { kind: 'development.accept', offer: EVO }, { commands: [{ seq: 1, type: 'development.accept', offer: EVO, replace: null, quote: 'I accept' }, { seq: 2, type: 'development.accept', offer: EVO, replace: null, quote: 'yes, I accept' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } }, 'I accept. Yes, I accept.');
    assert.match(rec(answers.at(-1)).plan?.hud_conflict || '', /steht nochmals im Plan/); // Nutzertest D6: internal reason in the plan record
    assert.match(rec(answers.at(-1)).action_error || '', /ein zweites Mal/);
    assert.deepEqual(booked(answers), []);
    // another goal in his words is an extra action of the mixed mode: both are booked
    const other = base();
    await mixed(other, { kind: 'train', learn: 'STR', minutes: 60 }, { commands: [host, { ...host, seq: 2, learn: 'AGI', quote: 'Then some footwork' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } }, 'I train by the fire. Then some footwork.');
    assert.ok(!rec(other.at(-1)).action_error, rec(other.at(-1)).action_error);
    assert.equal(booked(other).filter((e) => e.t === 'time.advanced').length, 2);
});

test('E8 (review of .275): a teacher here is asked in his own words; no typed lesson without what to learn (catalog §3.7)', () => {
    // s10_charakter at 89: the chapel warden is here; he has been paid for a lesson (a fresh commitment, no goal yet)
    const chat = structuredClone(CHAR.slice(0, 89)), s0 = foldChat(chat).state, T = 'npc.npcchapel_warden', label = sceneHandle(s0, content, T);
    chat.at(-1).extra.avereth.events.splice(-1, 0, { t: 'service.granted', d: { service: 'training', what: 'a lesson', by: T, at: s0.scene.at, turn: s0.turn } });
    const s = foldChat(chat).state, g = growthModel(s, content);
    assert.deepEqual(g.learning.teachers.map((t) => t.id), [T]);
    assert.equal(g.learning.goals.length, 0);
    assert.ok(label);
    // without what to learn the typed lesson can only be refused: the pane does not offer it
    assert.match(validateActionSelection({ id: 'x', kind: 'train', teacher: T, minutes: 60 }, s, content).reason || '', /^Nicht möglich/);
    const html = sheetHtml(sheetModel(s, content), g, { learnOpen: true });
    assert.ok(html.includes(`data-av-teach="${T}"`));
    assert.ok(!html.includes('train|teacher|'));
    assert.equal(teachDraft('Ossen', 'npc.ossen'), 'I ask Ossen to teach me. (Target: Ossen, npc.ossen.)');
    assert.equal(teachDraft('Ossen', 'npc.ossen', 'Flame Lance, please.'), 'Flame Lance, please. (Target: Ossen, npc.ossen.)');
});

test('E8/.277: the Stat Points are spent by #assign; the pane names them and has no distribution area (ENT-40)', async () => {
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
    // .277 (User21 UI-10, ENT-40): no point distribution area; the free points and the command stay
    assert.doesNotMatch(sheetHtml(m, g), /data-av-assign|data-av-pt-plus|Endgültig verteilen/);
    assert.match(sheetHtml(m, g), /10 freie Attributpunkte – verteilen mit #assign \(z\. B\. #assign INT 2 WIL 1\)\./);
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
    // Handel Stufe 3 (cmd-2.0): ein Geschenk mit genau einem Betrag zahlt sofort (HF4-A); die Karte entsteht aus einem Zweck
    const name = s.entities[seller].name, m = `I leave 5 gold on the counter for ${name} for the stew.`;
    await planned(chat, { type: 'pay', to: seller, gold: 5, for: 'the stew' }, m);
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
    const coin = st.entities.pc.sheet.gold;
    chat.push({ mes: `#pay ${id}`, is_user: true, is_system: false, extra: {} });
    const calls = [];
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls) });
    assert.deepEqual(calls, []);
    assert.equal(foldChat(chat).state.entities.pc.sheet.gold, coin - 5);
    assert.equal(paymentsModel(foldChat(chat).state, content).length, 0, 'the card is closed');
});

test('E8: a known feature here offers drafts of his own words; nothing hidden is listed', () => {
    // U20 at 31: the trap of l1_s2 is where he stands and not yet found; at 53 it is known (review of .275: the states
    // checked before held no hidden feature, so the secrecy loop never ran)
    let hiddenSeen = 0, knownSeen = 0;
    for (const n of [31, 35, 53]) {
        const s = foldChat(U20, n).state, m = presentModel(s, content);
        const html = presentHtml(m);
        for (const f of m.features) assert.match(html, new RegExp(`I examine the ${f.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\.`));
        const hidden = Object.values(s.features || {}).filter((f) => f.hidden && f.at === s.scene.at);
        for (const f of hidden) assert.doesNotMatch(html, new RegExp(f.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
        hiddenSeen += hidden.length; knownSeen += m.features.length;
    }
    assert.ok(hiddenSeen > 0 && knownSeen > 0, 'a hidden and a known feature were checked');
});
