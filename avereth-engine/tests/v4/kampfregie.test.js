// Kampfregie (Forschung "Hybride Kampfarchitektur", experiment/hybrid-combat-architecture; src/v4/combat_director.js):
// a HUD round of a fight without own words may stay local (System panel + stage, no narrator, no extractor); beats read
// from booked data alone open the story; the untold rounds reach the next told turn as one registered block.
//   - without the setting every round is told as on the product path (the engine default 'narrated')
//   - a local round books exactly the events a told round books (same dice, same records), and no model is asked
//   - regenerate/swipe on a local round's panel changes nothing
//   - beats: talkers at the opening, a talker wavering or losing a comrade, an ally down, Alaric in peril, a champion
//     badly hurt, the last foe, someone joining/escaping/surrendering, the end, a development
//   - own words (typed text, HUD + own text, "Runde erzählen") always open the story
// No model is called (a model call in a local round fails the test).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec, turnBlock } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { actionPrefix, availableActions } from '../../src/action_input.js';
import { naturalText } from '../../src/action_text.js';
import { combatNarration, combatBeats, combatCue, ownWords, combatSinceBlock } from '../../src/v4/combat_director.js';
import { REGISTER } from '../../src/context_sources.js';

const content = await loadProductContent();
const scenarios = JSON.parse(gunzipSync(readFileSync(new URL('../ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const noModel = async ({ purpose }) => { throw new Error(`no model in a local round (${purpose})`); };

/** One HUD attack on the first hostile target, with the composer's generated sentence (or `text`), as the player sends it. */
function hudRound(chat, { skill = 'mage.flame_lance', text = null, narrate = false } = {}) {
    const s = foldChat(chat).state;
    const target = availableActions(s, content).targets.find((t) => t.hostile).id;
    const selection = { id: `h${chat.length}`, kind: 'attack', skill, target, approach: true };
    const said = naturalText(selection, s, content);
    const mes = text ?? said;
    const input = { v: 1, id: `i${chat.length}`, revision: 1, selection, mode: 'hud_roleplay', base_revision: actionPrefix(chat), text: mes, label: 'Angriff', ...(text == null ? { generated: true } : {}), ...(narrate ? { narrate: true } : {}) };
    chat.push({ is_user: true, mes, extra: { avereth_action_input: input } });
    return chat.length - 1;
}
const settle = (chat, result) => {
    if (result.action !== 'panels') return;
    chat[result.index].is_system = true;
    chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: '```\n' + result.panels.join('\n\n') + '\n```', extra: { type: 'comment', avereth_panel: true } });
};
const events = (chat, i) => rec(chat[i]).events.map(({ t, d }) => ({ t, d }));

test('Kampfregie: the engine default is the told round; a missing setting changes nothing on the product path', async () => {
    assert.equal(combatNarration({}), 'narrated');
    assert.equal(combatNarration({ combatNarration: 'odd' }), 'narrated');
    assert.equal(combatNarration({ combatNarration: 'hybrid' }), 'hybrid');
    const chat = structuredClone(scenarios.s07_kampf.chat.slice(0, 75));
    const u = hudRound(chat);
    const r = await prepareGenerationAsync(chat, content, { settings: { planner: true }, llm: noModel });
    assert.equal(r.action, 'context');
    assert.equal(rec(chat[u]).combat_local, undefined);
    assert.doesNotMatch(r.context.text, /COMBAT SINCE THE LAST REPLY/);
});

test('Kampfregie hybrid: an opening against a speechless boss stays local, books what a told round books, asks no model; a regenerate changes nothing', async () => {
    const told = structuredClone(scenarios.s07_kampf.chat.slice(0, 75));
    const t = hudRound(told);
    await prepareGenerationAsync(told, content, { settings: { planner: true, combatNarration: 'narrated' }, llm: noModel });
    const chat = structuredClone(scenarios.s07_kampf.chat.slice(0, 75));
    const u = hudRound(chat);
    const r = await prepareGenerationAsync(chat, content, { settings: { planner: true, combatNarration: 'hybrid' }, llm: noModel });
    assert.equal(r.action, 'panels');
    assert.match(r.panels[0], /^\[SYSTEM \/\/ KAMPF — Runde ohne Erzählung\]\nCOMBAT START/);
    assert.match(r.panels[0], /Next: Alaric's Turn/);
    assert.ok(r.hud, 'the HUD follows the local round');
    assert.deepEqual(events(chat, u), events(told, t), 'the same booking as the told round');
    assert.equal(rec(chat[u]).combat_local.reason, 'local');
    settle(chat, r);
    assert.deepEqual(foldChat(chat).errors, []);
    const before = structuredClone(chat);
    const again = await prepareGenerationAsync(chat, content, { type: 'regenerate', settings: { planner: true, combatNarration: 'hybrid' }, llm: noModel });
    assert.equal(again.action, 'abort');
    assert.deepEqual(chat, before);
});

test('Kampfregie hybrid: the boss badly hurt is a beat; the told turn carries the untold round and why it is told', async () => {
    const chat = structuredClone(scenarios.s07_kampf.chat.slice(0, 75));
    hudRound(chat);
    settle(chat, await prepareGenerationAsync(chat, content, { settings: { planner: true, combatNarration: 'hybrid' }, llm: noModel }));
    const u = hudRound(chat);
    const r = await prepareGenerationAsync(chat, content, { settings: { planner: true, combatNarration: 'hybrid' }, llm: noModel });
    assert.equal(r.action, 'context');
    assert.deepEqual(rec(chat[u]).combat_cue.beats.map((b) => b.beat), ['champion']);
    const text = r.context.text;
    assert.match(text, /COMBAT SINCE THE LAST REPLY — one turn of his \(rounds 1–2\)/);
    assert.match(text, /- R1: Ossuary Lord sprints .* · Alaric Flame Lance -> Ossuary Lord 161 \(MP 451->437\) · Ossen Flame Lance -> Ossuary Lord 107/);
    assert.match(text, /COMBAT BEAT \(why this round is told; no order\): Ossuary Lord \(boss\) is badly hurt\./);
    assert.ok(text.indexOf('COMBAT SINCE') < text.indexOf('RESOLVED THIS TURN'), 'before this turn\'s own steps');
    assert.ok(REGISTER.has('combat_since'));
    const sec = r.context.sections.find((x) => x.name === 'combat_since');
    assert.ok(sec && sec.tokens <= REGISTER.get('combat_since').kappe.tokens, JSON.stringify(sec));
});

test('Kampfregie mechanical: a party fight runs to its end without a model; its end, XP and fight memory are booked; the next turn is told with the untold fight', async () => {
    const chat = structuredClone(scenarios.s09_party.chat.slice(0, 31));
    for (let n = 0; n < 6 && (n === 0 || foldChat(chat).state.encounter); n++) {
        hudRound(chat, { skill: 'mage.arcane_wave' });
        const r = await prepareGenerationAsync(chat, content, { settings: { planner: true, combatNarration: 'mechanical' }, llm: noModel });
        assert.equal(r.action, 'panels', `round ${n}`);
        settle(chat, r);
    }
    const { state, errors } = foldChat(chat);
    assert.deepEqual(errors, []);
    assert.equal(state.encounter, null);
    const all = chat.flatMap((m) => (m.is_user && rec(m)?.combat_local ? rec(m).events : []));
    assert.ok(all.some((e) => e.t === 'encounter.ended'));
    assert.ok(all.some((e) => e.t === 'memory.recorded' && e.d.memory?.kind === 'combat'), 'the engine\'s fight memory');
    assert.match(chat.at(-1).mes, /COMBAT END/);
    // the next story input: told, with the fight no reply has told
    chat.push({ is_user: true, mes: 'Is everyone all right?', extra: {} });
    const { context } = turnBlock(chat, chat.length - 1, content, { contextPlan: true });
    assert.match(context.text, /COMBAT SINCE THE LAST REPLY — \d+ turns? of his/);
    assert.match(context.text, /The fight ENDED in these rounds \(no reply has told its end\): .*defeated/);
});

test('Kampfregie: own words always open the story, also in the mechanical mode', async () => {
    for (const change of [{ text: 'I shout a warning to Ossen and strike.' }, { narrate: true }]) {
        const chat = structuredClone(scenarios.s07_kampf.chat.slice(0, 75));
        const u = hudRound(chat, change);
        const r = await prepareGenerationAsync(chat, content, { settings: { planner: true, combatNarration: 'mechanical' }, llm: noModel });
        assert.equal(r.action, 'context', JSON.stringify(change));
        assert.equal(rec(chat[u]).combat_local, undefined);
    }
    assert.equal(ownWords({ mode: 'hud_roleplay', text: 'a', label: 'b', generated: true }), false);
    assert.equal(ownWords({ mode: 'hud_roleplay', text: 'Angriff', label: 'Angriff' }), false);
    assert.equal(ownWords({ mode: 'hud_roleplay', text: 'my words', label: 'Angriff' }), true);
    assert.equal(ownWords({ mode: 'hud_free', text: 'a', label: 'b', generated: true }), true);
    assert.equal(ownWords({ mode: 'hud_roleplay', text: 'a', label: 'b', generated: true, narrate: true }), true);
    assert.equal(ownWords(null), true);
});

// ------------------------------------------------------------------------------------------------ the beat register
const fighter = (id, side, hp, max, more = {}) => ({ id, side, label: more.label || id, fixed: { max_hp: max, sapient: !!more.sapient, type: more.type || 'normal' },
    current: { hp, defeated: hp <= 0, escaped: !!more.escaped, surrendered: !!more.surrendered } });
const world = (list, npcs = []) => list == null ? { meta: { runtime: 'v4' }, scene: { present: [] }, entities: {}, encounter: null } : {
    meta: { runtime: 'v4' }, scene: { present: list.map((c) => c.id) },
    entities: Object.fromEntries(npcs.map((id) => [id, { kind: 'npc', name: id }])),
    encounter: { combatants: Object.fromEntries(list.map((c) => [c.id, c])) } };
const beats = (b, a, outcome = {}) => combatBeats(b, a, { kind: 'combat', records: [{}], ...outcome }).map((x) => x.id);
const PC = (hp) => fighter('pc', 'pc', hp, 100);

test('Kampfregie beats: thresholds and cast changes from booked data, each crossing once', () => {
    const bandit = (hp, more) => fighter('npc.bandit', 'hostile', hp, 40, { sapient: true, ...more });
    const thug = (hp) => fighter('npc.thug', 'hostile', hp, 40, { sapient: true });
    const npcs = ['npc.bandit', 'npc.thug'];
    // the opening: people who can be talked to; beasts are not
    assert.deepEqual(beats(world(null), world([PC(100), bandit(40)], npcs)), ['opening']);
    assert.deepEqual(beats(world(null), world([PC(100), fighter('mon.wolf', 'hostile', 30, 30)])), []);
    // a talker wavers once (crossing half), not again below it
    assert.deepEqual(beats(world([PC(100), bandit(30)], npcs), world([PC(100), bandit(18)], npcs)), ['wavering:npc.bandit']);
    assert.deepEqual(beats(world([PC(100), bandit(18)], npcs), world([PC(100), bandit(10)], npcs)), []);
    // a comrade falls while a talker stands: a turning point
    assert.deepEqual(beats(world([PC(100), bandit(40), thug(10)], npcs), world([PC(100), bandit(40), thug(0)], npcs)), ['turning:npc.thug', 'last:npc.bandit']);
    // an ally down or near the end, Alaric in peril
    const ally = (hp) => fighter('npc.ossen', 'ally', hp, 100);
    assert.deepEqual(beats(world([PC(100), ally(30)]), world([PC(100), ally(0)])), ['ally_down:npc.ossen']);
    assert.deepEqual(beats(world([PC(100), ally(60)]), world([PC(100), ally(20)])), ['ally_peril:npc.ossen']);
    assert.deepEqual(beats(world([PC(40)]), world([PC(20)])), ['peril']);
    // a champion badly hurt; the last foe of a pack; joiners, escapes, surrender
    const boss = (hp) => fighter('mon.boss', 'hostile', hp, 200, { type: 'boss' });
    assert.deepEqual(beats(world([PC(100), boss(120)]), world([PC(100), boss(90)])), ['champion:mon.boss']);
    const wolf = (id, hp, more) => fighter(id, 'hostile', hp, 30, more);
    assert.deepEqual(beats(world([PC(100), wolf('w1', 30), wolf('w2', 5)]), world([PC(100), wolf('w1', 30), wolf('w2', 0)])), ['last:w1']);
    assert.deepEqual(beats(world([PC(100), wolf('w1', 30)]), world([PC(100), wolf('w1', 30), wolf('w2', 30)])), ['joined:w2']);
    assert.deepEqual(beats(world([PC(100), wolf('w1', 30), wolf('w2', 30)]), world([PC(100), wolf('w1', 30), wolf('w2', 30, { escaped: true })])), ['escaped:w2', 'last:w1']);
    // the end and a development
    assert.deepEqual(beats(world([PC(100), wolf('w1', 3)]), world(null), { ended: { defeated: ['w1'] } }), ['closing']);
    assert.deepEqual(beats(world([PC(100), wolf('w1', 30)]), world([PC(100), wolf('w1', 20)]), { skill_offers: [{}] }), ['growth']);
    // a quiet round: nothing
    assert.deepEqual(beats(world([PC(100), wolf('w1', 30)]), world([PC(90), wolf('w1', 20)])), []);
});

test('Kampfregie cue: the mode decides what a beat does; a development, a negotiation and system turns are always told', () => {
    const quiet = { before: world([PC(100), fighter('w1', 'hostile', 30, 30)]), after: world([PC(90), fighter('w1', 'hostile', 20, 30)]) };
    const record = (outcome = {}) => ({ events: [{ t: 'outcome.recorded', d: { outcome: { kind: 'combat', records: [{ round: 1 }], ...outcome } } }] });
    const input = { mode: 'hud_roleplay', text: 'x', label: 'y', generated: true };
    const cue = (mode, more = {}) => combatCue({ ...quiet, record: record(), input, mode, ...more });
    assert.equal(cue('narrated').local, false);
    assert.equal(cue('hybrid').local, true);
    assert.equal(cue('mechanical').local, true);
    const peril = { before: world([PC(40), fighter('w1', 'hostile', 30, 30)]), after: world([PC(20), fighter('w1', 'hostile', 30, 30)]) };
    assert.deepEqual([cue('hybrid', peril).local, cue('mechanical', peril).local], [false, true]);
    assert.equal(cue('mechanical', { record: record({ skill_offers: [{}] }) }).local, false);
    const fallen = { before: world([PC(5), fighter('w1', 'hostile', 30, 30)]), after: world(null) };
    assert.equal(cue('mechanical', { ...fallen, record: record({ ended: { pc_dead: true, defeated: [] } }) }).reason, 'always', 'his death is told in every mode');
    assert.equal(cue('mechanical', { ...fallen, record: record({ ended: { defeated: ['w1'] } }) }).local, true);
    assert.equal(cue('mechanical', { record: record({ negotiation_result: 'accepted' }) }).local, false);
    assert.equal(cue('mechanical', { record: { ...record(), party_call: {} } }).local, false);
    assert.equal(cue('mechanical', { record: { ...record(), target_question: ['a', 'b'] } }).local, false);
    assert.equal(cue('mechanical', { record: record({ illegal: 'out of reach' }) }).local, false);
    assert.equal(cue('mechanical', { input: { ...input, generated: false } }).local, false);
});

test('Kampfregie digest: older rounds folded, the last four step by step, the end with its bookings', () => {
    const labels = { w1: 'Wolf A', w2: 'Wolf B' };
    const round = (n, more = {}) => ({ outcome: { kind: 'combat', board: { labels, hp: [{ id: 'pc', hp: 70, max: 100 }] }, records: [
        { round: n, actor: 'pc', kind: 'attack', skill_name: 'Strike', strikes: [{ target: 'w1', final: 5 }] },
        { round: n, actor: 'w1', kind: 'attack', skill_name: 'Bite', strikes: [{ target: 'pc', final: 3 }] }], ...more } });
    const text = combatSinceBlock([1, 2, 3, 4, 5, 6].map((n) => round(n)).concat([round(7, { ended: { defeated: ['w1'], escaped: ['w2'], xp_awarded: 40 }, loot: ['Wolf Pelt ×1'] })]));
    assert.match(text, /^COMBAT SINCE THE LAST REPLY — 7 turns of his \(rounds 1–7\)/);
    assert.match(text, /- R1–3 in short: Alaric -> Wolf A 15, Wolf A -> Alaric 9/);
    assert.match(text, /- R4: Alaric Strike -> Wolf A 5 · Wolf A Bite -> Alaric 3/);
    assert.doesNotMatch(text, /- R3:/);
    assert.match(text, /The fight ENDED .*: Wolf A defeated, Wolf B escaped; Alaric 70\/100 HP \(lightly wounded\); \+40 XP\./);
    assert.match(text, /LOOT .*: Wolf Pelt ×1\./);
    assert.equal(combatSinceBlock([]), '');
});
