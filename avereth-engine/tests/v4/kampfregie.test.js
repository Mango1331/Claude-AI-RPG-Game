// Kampfregie (.303, research "Hybride Kampfarchitektur"; src/v4/combat_director.js):
// a HUD round of a fight without own words may stay local (System panel + stage, no narrator, no extractor); beats read
// from booked data alone open the story; the untold rounds reach the next told turn as one registered block.
//   - without the setting every round is told as on the product path (the engine default 'narrated')
//   - a local round books exactly the events a told round books (same dice, same records), and no model is asked
//     (the stub counts every call; ask() turns a throwing stub into an error record, so a throw would prove nothing)
//   - ST's Regenerate deletes a local round's panel: it is posted again; a swipe or continue keeps it and changes nothing
//   - the untold window starts at the last reply that told the story (past a #system answer), never inside a System
//     answer's context; two fights between two replies keep their own end; the block keeps its registered cap
//   - beats: talkers at the opening, a talker badly hurt or losing a comrade, an ally down, Alaric in peril, a champion
//     badly hurt, the last foe, someone joining/escaping/surrendering/turning, the end, a development; in a fight's first
//     round against a full-strength baseline; escaped or surrendered is never 'down'
//   - hybrid_strict (N3 scope): companions, foes with a mind of their own and flights are told; without the stage the
//     hybrid modes tell every round
//   - own words (typed text, HUD + own text, "Runde erzählen") always open the story
// No model is called in a local round (the counted calls must stay empty).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { scaleCreature } from '../../src/npcgen.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { actionPrefix, availableActions } from '../../src/action_input.js';
import { naturalText } from '../../src/action_text.js';
import { combatNarration, combatBeats, combatCue, ownWords, combatSinceBlock, SINCE_CAP } from '../../src/v4/combat_director.js';
import { estimateTokens } from '../../src/util.js';
import { REGISTER } from '../../src/context_sources.js';

const content = await loadProductContent();
const scenarios = JSON.parse(gunzipSync(readFileSync(new URL('../ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const calls = [];
const noModel = async ({ purpose }) => { calls.push(purpose); return null; };

/** One HUD attack on the first hostile target, with the composer's generated sentence (or `text`), as the player sends it. */
function hudRound(chat, { skill = 'mage.flame_lance', text = null, narrate = false } = {}) {
    const s = foldChat(chat).state;
    const target = availableActions(s, content).targets.find((t) => t.hostile).id;
    const selection = { id: `h${chat.length}`, kind: 'attack', skill, target, approach: true };
    const said = naturalText(selection, s, content);
    const mes = text ?? said;
    const input = { v: 1, id: `i${chat.length}`, revision: 1, selection, mode: 'hud_roleplay', base_revision: actionPrefix(chat), text: mes, label: 'Attack', ...(text == null ? { generated: true } : {}), ...(narrate ? { narrate: true } : {}) };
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

test('Kampfregie hybrid: an opening against a speechless boss stays local, books what a told round books, asks no model; ST\'s Regenerate gets its panel back', async () => {
    const told = structuredClone(scenarios.s07_kampf.chat.slice(0, 75));
    const t = hudRound(told);
    await prepareGenerationAsync(told, content, { settings: { planner: true, combatNarration: 'narrated' }, llm: noModel });
    const chat = structuredClone(scenarios.s07_kampf.chat.slice(0, 75));
    const u = hudRound(chat);
    calls.length = 0;
    const r = await prepareGenerationAsync(chat, content, { settings: { planner: true, combatNarration: 'hybrid', combatStage: true }, llm: noModel });
    assert.deepEqual(calls, [], 'no model call in a local round');
    assert.equal(r.action, 'panels');
    // second stage: with the stage the receipt is compact (every step stays in the stage's Zugbilanz)
    assert.equal(r.panels[0], [
        '[SYSTEM // COMBAT — local round, no narration]',
        'COMBAT START',
        'R1: Alaric Flame Lance -> Ossuary Lord 151 (MP 451->437)',
        'Alaric 224/275 HP · MP 437/472 · STA 100/100 — his side: Ossen 51/155 — foes: Ossuary Lord 298/540',
        'See the turn summary for each action.',
    ].join('\n'));
    assert.ok(r.hud, 'the HUD follows the local round');
    // the same player-turn events as the told round, then what the turn end a reply would run booked (perception)
    const own = events(chat, u);
    assert.deepEqual(own.slice(0, events(told, t).length), events(told, t), 'the same player-turn events as the told round');
    assert.ok(own.slice(events(told, t).length).every((e) => !['outcome.recorded', 'extract.applied'].includes(e.t)), 'the turn end adds no outcome and no extraction summary');
    assert.equal(rec(chat[u]).combat_local.reason, 'local');
    settle(chat, r);
    assert.deepEqual(foldChat(chat).errors, []);
    const before = structuredClone(chat);
    // a swipe or continue on the panel: it stays, nothing changes
    for (const type of ['swipe', 'continue']) {
        const again = await prepareGenerationAsync(chat, content, { type, settings: { planner: true, combatNarration: 'hybrid', combatStage: true }, llm: noModel });
        assert.equal(again.action, 'abort', type);
        assert.deepEqual(chat, before, type);
    }
    // ST's Regenerate removes the last non-user message (the panel) before the interceptor runs (script.js Generate)
    chat.pop();
    const back = await prepareGenerationAsync(chat, content, { type: 'regenerate', settings: { planner: true, combatNarration: 'hybrid', combatStage: true }, llm: noModel });
    assert.equal(back.action, 'panels', 'the panel is posted again');
    assert.deepEqual(back.panels, r.panels);
    settle(chat, back);
    assert.deepEqual(chat.map((m) => m.mes), before.map((m) => m.mes));
    assert.deepEqual(events(chat, u), events(before, u), 'the booking is unchanged');
    assert.deepEqual(calls, []);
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
    assert.match(text, /- R1: Ossuary Lord sprints closer · Alaric Flame Lance -> Ossuary Lord 151 \(MP 451->437\) · Ossen Flame Lance -> Ossuary Lord 91/);
    assert.match(text, /COMBAT BEAT \(why this round is told; no order\): Ossuary Lord \(boss\) is badly hurt\./);
    assert.ok(text.indexOf('COMBAT SINCE') < text.indexOf('RESOLVED THIS TURN'), 'before this turn\'s own steps');
    assert.ok(REGISTER.has('combat_since'));
    const sec = r.context.sections.find((x) => x.name === 'combat_since');
    assert.ok(sec && sec.tokens <= REGISTER.get('combat_since').kappe.tokens, JSON.stringify(sec));
    assert.equal(REGISTER.get('combat_since').kappe.tokens, SINCE_CAP, 'the block keeps the registered cap');
});

test('Kampfregie mechanical: a party fight runs to its end without a model; its end, XP and fight memory are booked; the next turn is told with the untold fight', async () => {
    const chat = structuredClone(scenarios.s09_party.chat.slice(0, 31));
    calls.length = 0;
    for (let n = 0; n < 6 && (n === 0 || foldChat(chat).state.encounter); n++) {
        hudRound(chat, { skill: 'mage.arcane_wave' });
        const r = await prepareGenerationAsync(chat, content, { settings: { planner: true, combatNarration: 'mechanical' }, llm: noModel });
        assert.equal(r.action, 'panels', `round ${n}`);
        settle(chat, r);
    }
    assert.deepEqual(calls, [], 'no model call in the local rounds');
    const { state, errors } = foldChat(chat);
    assert.deepEqual(errors, []);
    assert.equal(state.encounter, null);
    const all = chat.flatMap((m) => (m.is_user && rec(m)?.combat_local ? rec(m).events : []));
    assert.ok(all.some((e) => e.t === 'encounter.ended'));
    assert.ok(all.some((e) => e.t === 'memory.recorded' && e.d.memory?.kind === 'combat'), 'the engine\'s fight memory');
    assert.match(chat.at(-1).mes, /COMBAT END/);
    // the next story input, through the real path (a stub planner that plans nothing): told, with the fight no reply has
    // told, its end once (not a second time as this turn's own outcome)
    chat.push({ is_user: true, mes: 'Is everyone all right?', extra: {} });
    const planner = async ({ purpose }) => { calls.push(purpose); return /^plan/.test(purpose) ? JSON.stringify({ commands: [] }) : null; };
    const r = await prepareGenerationAsync(chat, content, { settings: { planner: true, combatNarration: 'mechanical' }, llm: planner });
    assert.equal(r.action, 'context');
    const text = r.context.text;
    assert.match(text, /COMBAT SINCE THE LAST REPLY — \d+ turns? of his/);
    assert.match(text, /The fight ENDED in these rounds \(no reply has told its end\): .*dead.*\+\d+ XP \(encounter pool \d+ XP: Alaric \d+, /);
    assert.match(text, /LEVEL UP -> Level 2 \(\+5 free Stat Points each; resources are not refilled\)/);
    assert.equal((text.match(/LEVEL UP/g) || []).length, 1, 'the end is told once');
    assert.doesNotMatch(text, /Combat is over\./);
});

test('Kampfregie mechanical: an earned Rare Passive opens the story and waits for his decision', async () => {
    const chat = structuredClone(scenarios.s09_party.chat.slice(0, 31));
    // The local control above has a Level 2 lizard (+1). Use a full Level 3 profile here (+2).
    const lizard = rec(chat[28]).events.find(e => e.t === 'entity.updated' && e.d.id === 'mon.creaturegnashers_small_2' && e.d.set.profile);
    assert.equal(lizard.d.set.profile.level, 2);
    lizard.d.set.profile = scaleCreature(content.anchors.get('aquatic'), 3, 'normal', content);
    const settings = { planner: true, combatNarration: 'mechanical' };
    const prepare = () => prepareGenerationAsync(chat, content, { settings, llm: noModel });
    calls.length = 0;
    hudRound(chat, { skill: 'mage.arcane_wave' });
    const first = await prepare();
    assert.equal(first.action, 'panels');
    assert.deepEqual(calls, []);
    settle(chat, first);

    const u = hudRound(chat, { skill: 'mage.arcane_wave' });
    const end = await prepare();
    assert.equal(end.action, 'context');
    assert.equal(rec(chat[u]).combat_local, undefined);
    assert.equal(rec(chat[u]).combat_cue.reason, 'growth');
    assert.deepEqual(calls, ['forge', 'forge_repair'], 'only the naming attempts, on the told turn');
    assert.match(end.context.text, /COMBAT SINCE THE LAST REPLY — one turn of his/);
    assert.match(end.context.text, /POSSIBLE PASSIVE .*NOT his yet: Reaping Tide \[Rare\]/);
    const { state, errors } = foldChat(chat);
    assert.deepEqual(errors, []);
    const evidence = state.growth.evidence['insight:pack'];
    assert.deepEqual([evidence.status, evidence.facts.level, evidence.facts.peers, evidence.facts.gap], ['offered', 1, 3, 2]);
    const decision = state.decisions.find(d => d.id === evidence.decision);
    assert.equal(state.entities.pc.sheet.passives?.[decision.passive.id], undefined);
    assert.equal(events(chat, u).filter(e => e.t === 'growth.offered').length, 1);

    chat.push({ is_user: false, mes: 'The last gnasher falls still.', extra: {} });
    const id = chat.length - 1;
    assert.equal(processReplyAny(chat, id, content, {}).extract, true);
    await runExtraction(chat, id, content, async () => '{"type":"answer","step":"1"}');
    assert.equal(foldChat(chat).state.growth.evidence['insight:pack'].status, 'offered');
    chat.push({ is_user: true, mes: '#passives accept ' + decision.id, extra: {} });
    calls.length = 0;
    const accept = await prepare();
    assert.equal(accept.action, 'panels');
    assert.deepEqual(calls, []);
    const accepted = foldChat(chat);
    assert.deepEqual(accepted.errors, []);
    assert.equal(accepted.state.growth.evidence['insight:pack'].status, 'accepted');
    assert.ok(accepted.state.entities.pc.sheet.passives[decision.passive.id]);
    assert.equal(events(chat, accept.index).filter(e => e.t === 'passive.gained').length, 1);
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
    assert.equal(ownWords({ mode: 'hud_roleplay', text: 'Attack', label: 'Attack' }), false);
    assert.equal(ownWords({ mode: 'hud_roleplay', text: 'my words', label: 'Attack' }), true);
    assert.equal(ownWords({ mode: 'hud_free', text: 'a', label: 'b', generated: true }), true);
    assert.equal(ownWords({ mode: 'hud_roleplay', text: 'a', label: 'b', generated: true, narrate: true }), true);
    assert.equal(ownWords(null), true);
});

// ------------------------------------------------------------------------------------------------ the beat register
const fighter = (id, side, hp, max, more = {}) => ({ id, side, label: more.label || id, model: more.model || 'creature', fixed: { max_hp: max, sapient: !!more.sapient, type: more.type || 'normal' },
    current: { hp, defeated: hp <= 0, escaped: !!more.escaped, surrendered: !!more.surrendered } });
const world = (list, npcs = []) => list == null ? { meta: { runtime: 'v4' }, scene: { present: [] }, entities: {}, encounter: null } : {
    meta: { runtime: 'v4' }, scene: { present: list.map((c) => c.id) },
    entities: Object.fromEntries(npcs.map((id) => [id, { kind: 'npc', name: id }])),
    encounter: { combatants: Object.fromEntries(list.map((c) => [c.id, c])) } };
const beats = (b, a, outcome = {}) => combatBeats(b, a, { kind: 'combat', records: [{}], ...outcome }).filter((x) => x.weight !== 'scope').map((x) => x.id);
const PC = (hp) => fighter('pc', 'pc', hp, 100);

test('Kampfregie beats: thresholds and cast changes from booked data, each crossing once', () => {
    const bandit = (hp, more) => fighter('npc.bandit', 'hostile', hp, 40, { sapient: true, model: 'character', ...more });
    const thug = (hp, more) => fighter('npc.thug', 'hostile', hp, 40, { sapient: true, model: 'character', ...more });
    const npcs = ['npc.bandit', 'npc.thug'];
    // the opening: people who can be talked to; beasts are not
    assert.deepEqual(beats(world(null), world([PC(100), bandit(40)], npcs)), ['opening']);
    assert.deepEqual(beats(world(null), world([PC(100), fighter('mon.wolf', 'hostile', 30, 30)])), []);
    // a talker is badly hurt at half and again at a quarter, once each
    assert.deepEqual(beats(world([PC(100), bandit(30)], npcs), world([PC(100), bandit(18)], npcs)), ['hurt:npc.bandit']);
    assert.deepEqual(beats(world([PC(100), bandit(18)], npcs), world([PC(100), bandit(12)], npcs)), []);
    assert.deepEqual(beats(world([PC(100), bandit(12)], npcs), world([PC(100), bandit(8)], npcs)), ['hurt:npc.bandit']);
    // a comrade leaves the fight while a talker stands: a turning point, with how he left
    assert.deepEqual(beats(world([PC(100), bandit(40), thug(10)], npcs), world([PC(100), bandit(40), thug(0)], npcs)), ['turning:npc.thug', 'last:npc.bandit']);
    const fled = combatBeats(world([PC(100), bandit(40), thug(10)], npcs), world([PC(100), bandit(40), thug(10, { escaped: true })], npcs), { kind: 'combat', records: [{}] });
    assert.deepEqual(fled.filter((x) => x.weight !== 'scope').map((x) => x.text), ['npc.thug escaped', 'npc.thug escaped; npc.bandit still stands', 'npc.bandit is the last foe standing']);
    // an ally down or near the end, Alaric in peril; an ally who escaped or surrendered is not 'down'
    const ally = (hp, more) => fighter('npc.ossen', 'ally', hp, 100, more);
    assert.deepEqual(beats(world([PC(100), ally(30)]), world([PC(100), ally(0)])), ['ally_down:npc.ossen']);
    assert.deepEqual(beats(world([PC(100), ally(60)]), world([PC(100), ally(20)])), ['ally_peril:npc.ossen']);
    assert.deepEqual(beats(world([PC(100), ally(30)]), world([PC(100), ally(14, { escaped: true })])), ['escaped:npc.ossen']);
    assert.deepEqual(beats(world([PC(40)]), world([PC(20)])), ['peril']);
    // a champion badly hurt or down; one that escaped is not 'down'
    const boss = (hp, more) => fighter('mon.boss', 'hostile', hp, 200, { type: 'boss', ...more });
    assert.deepEqual(beats(world([PC(100), boss(120)]), world([PC(100), boss(90)])), ['champion:mon.boss']);
    assert.deepEqual(beats(world([PC(100), boss(90)]), world([PC(100), boss(0)])), ['champion_down:mon.boss']);
    assert.deepEqual(beats(world([PC(100), boss(90)]), world([PC(100), boss(80, { escaped: true })])), ['escaped:mon.boss']);
    // the last foe of a pack; joiners, escapes, surrender; a side change
    const wolf = (id, hp, more) => fighter(id, 'hostile', hp, 30, more);
    assert.deepEqual(beats(world([PC(100), wolf('w1', 30), wolf('w2', 5)]), world([PC(100), wolf('w1', 30), wolf('w2', 0)])), ['last:w1']);
    assert.deepEqual(beats(world([PC(100), wolf('w1', 30)]), world([PC(100), wolf('w1', 30), wolf('w2', 30)])), ['joined:w2']);
    assert.deepEqual(beats(world([PC(100), wolf('w1', 30), wolf('w2', 30)]), world([PC(100), wolf('w1', 30), wolf('w2', 30, { escaped: true })])), ['escaped:w2', 'last:w1']);
    assert.deepEqual(beats(world([PC(100), wolf('w1', 30), fighter('npc.smith', 'neutral', 40, 40)]), world([PC(100), wolf('w1', 30), fighter('npc.smith', 'hostile', 35, 40)])), ['turned:npc.smith']);
    // the end and a development
    assert.deepEqual(beats(world([PC(100), wolf('w1', 3)]), world(null), { ended: { defeated: ['w1'] } }), ['closing']);
    assert.deepEqual(beats(world([PC(100), wolf('w1', 30)]), world([PC(100), wolf('w1', 20)]), { skill_offers: [{}] }), ['growth']);
    // a quiet round: nothing
    assert.deepEqual(beats(world([PC(100), wolf('w1', 30)]), world([PC(90), wolf('w1', 20)])), []);
});

test('Kampfregie beats: a fight\'s first round counts from full strength (no encounter before it)', () => {
    const ally = (hp) => fighter('npc.ossen', 'ally', hp, 100);
    const boss = (hp) => fighter('mon.boss', 'hostile', hp, 200, { type: 'boss' });
    const wolf = (id, hp) => fighter(id, 'hostile', hp, 30);
    assert.deepEqual(beats(world(null), world([PC(20), ally(0), boss(90)])), ['ally_down:npc.ossen', 'peril', 'champion:mon.boss']);
    assert.deepEqual(beats(world(null), world([PC(90), wolf('w1', 0), wolf('w2', 0), wolf('w3', 12)])), ['last:w3']);
    assert.deepEqual(beats(world(null), world([PC(90), wolf('w1', 20), wolf('w2', 30)])), [], 'a quiet opening against beasts stays quiet');
});

test('Kampfregie cue: the mode decides what a beat does; a development, a negotiation and system turns are always told', () => {
    const quiet = { before: world([PC(100), fighter('w1', 'hostile', 30, 30)]), after: world([PC(90), fighter('w1', 'hostile', 20, 30)]) };
    const record = (outcome = {}) => ({ events: [{ t: 'outcome.recorded', d: { outcome: { kind: 'combat', records: [{ round: 1 }], ...outcome } } }] });
    const input = { mode: 'hud_roleplay', text: 'x', label: 'y', generated: true };
    const cue = (mode, more = {}) => combatCue({ ...quiet, record: record(), input, mode, ...more });
    assert.equal(cue('narrated').local, false);
    assert.equal(cue('hybrid').local, true);
    assert.equal(cue('hybrid_strict').local, true, 'alone against a beast: local in the N3 scope too');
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
    assert.equal(cue('mechanical', { record: record({ illegal: 'out of reach', records: [] }) }).reason, 'no_round');
    assert.equal(cue('mechanical', { record: record({ illegal: 'out of reach' }) }).reason, 'refused', 'a refused attack whose foes still acted');
    assert.equal(cue('mechanical', { input: { ...input, generated: false } }).local, false);
    // without the stage (the classic view) the hybrid modes tell every round; the mechanical one stays local
    assert.equal(cue('hybrid', { stage: false }).reason, 'no_stage');
    assert.equal(cue('hybrid_strict', { stage: false }).reason, 'no_stage');
    assert.equal(cue('mechanical', { stage: false }).local, true);
    // the N3 scope: companions, a foe with a mind of its own, a flight; hybrid keeps them local, hybrid_strict tells them
    const party = { before: world([PC(100), fighter('npc.ossen', 'ally', 80, 100), fighter('w1', 'hostile', 30, 30)]), after: world([PC(90), fighter('npc.ossen', 'ally', 80, 100), fighter('w1', 'hostile', 20, 30)]) };
    const people = { before: world([PC(100), fighter('npc.b', 'hostile', 40, 40, { model: 'character' })]), after: world([PC(90), fighter('npc.b', 'hostile', 35, 40, { model: 'character' })]) };
    const flight = { record: record({ records: [{ round: 1, actor: 'pc', kind: 'flee' }] }) };
    for (const [name, more] of Object.entries({ party, people, flight })) {
        assert.equal(cue('hybrid', more).local, true, name);
        const strict = cue('hybrid_strict', more);
        assert.deepEqual([strict.local, strict.reason], [false, 'scope'], name);
    }
});

test('Kampfregie digest: older rounds folded, the last four step by step, the end with its bookings', () => {
    const labels = { w1: 'Wolf A', w2: 'Wolf B' };
    const round = (n, more = {}) => ({ outcome: { kind: 'combat', board: { labels, hp: [{ id: 'pc', hp: 70, max: 100 }, { id: 'w1', hp: 0, max: 30, state: 'defeated' }, { id: 'w2', hp: 12, max: 30, state: 'fled' }] }, records: [
        { round: n, actor: 'pc', kind: 'attack', skill_name: 'Strike', strikes: [{ target: 'w1', final: 5 }] },
        { round: n, actor: 'w1', kind: 'attack', skill_name: 'Bite', strikes: [{ target: 'pc', final: 3 }] }], ...more } });
    const text = combatSinceBlock([1, 2, 3, 4, 5, 6].map((n) => round(n)).concat([round(7, { ended: { defeated: ['w1'], escaped: ['w2'], xp_awarded: 40 }, loot: ['Wolf Pelt ×1'] })]));
    assert.match(text, /^COMBAT SINCE THE LAST REPLY — 7 turns of his \(rounds 1–7\)/);
    assert.match(text, /- R1–3 in short: Alaric -> Wolf A 15, Wolf A -> Alaric 9/);
    assert.match(text, /- R4: Alaric Strike -> Wolf A 5 · Wolf A Bite -> Alaric 3/);
    assert.doesNotMatch(text, /- R3:/);
    assert.match(text, /The fight ENDED .*: Wolf A dead, Wolf B fled; Alaric 70\/100 HP \(lightly wounded\); \+40 XP\./);
    assert.match(text, /LOOT .*: Wolf Pelt ×1\./);
    assert.equal(combatSinceBlock([]), '');
    // one folded round is 'R1', and a folded round keeps who left the fight
    const five = combatSinceBlock([1, 2, 3, 4, 5].map((n) => round(n, n === 1 ? { records: [{ round: 1, actor: 'w2', kind: 'move', dir: 'away', escaped: true }] } : {})));
    assert.match(five, /- R1 in short: no damage; Wolf B escaped/);
});

test('Kampfregie digest: HP lost behind a barrier, a surrender, two fights, and the registered cap', () => {
    const labels = { boss: 'Ossuary Lord', ossen: 'Ossen' };
    const claws = { round: 3, actor: 'boss', kind: 'attack', skill_name: 'Rending claws', strikes: [{ target: 'ossen', final: 87, absorbed: 60, hp_before: 51, hp_after: 24 }] };
    assert.match(combatSinceBlock([{ outcome: { kind: 'combat', board: { labels }, records: [claws] } }]), /- R3: Ossuary Lord Rending claws -> Ossen 27 \(\+60 absorbed\)/);
    // a surrendered foe is never 'defeated'
    const yielded = { kind: 'combat', board: { labels, hp: [{ id: 'pc', hp: 224, max: 275 }, { id: 'boss', hp: 300, max: 540, state: 'surrendered' }] }, records: [{ round: 3, actor: 'boss', kind: 'surrender' }], ended: { defeated: ['boss'], escaped: [] } };
    const ys = combatSinceBlock([{ outcome: yielded }]);
    assert.match(ys, /The fight ENDED .*: Ossuary Lord surrendered;/);
    assert.doesNotMatch(ys, /Ossuary Lord (defeated|dead)/);
    // fight A ends in a local round, fight B opens in the next: each keeps its end
    const wolves = { a: 'Wolf A', e: 'Wolf E' };
    const fightA = [{ outcome: { kind: 'combat', board: { labels: wolves, hp: [{ id: 'pc', hp: 90, max: 120 }, { id: 'a', hp: 0, max: 30, state: 'defeated' }] }, records: [{ round: 1, actor: 'pc', kind: 'attack', skill_name: 'Wave', strikes: [{ target: 'a', final: 30, defeated: true }] }], ended: { defeated: ['a'], xp_awarded: 1800 }, levelups: ['Level 9'], loot: ['Wolf Pelt ×1'] } }];
    const fightB = [{ outcome: { kind: 'combat', board: { labels: wolves, hp: [{ id: 'pc', hp: 80, max: 120 }, { id: 'e', hp: 12, max: 51 }] }, records: [{ round: 1, actor: 'pc', kind: 'attack', skill_name: 'Wave', strikes: [{ target: 'e', final: 39 }] }] } }];
    const two = combatSinceBlock([...fightA, ...fightB]);
    assert.match(two, /^COMBAT SINCE THE LAST REPLY — 2 turns of his \(2 fights\)/);
    assert.match(two, /- Fight 1:\n {2}- R1: Alaric Wave -> Wolf A 30 †\n {2}- The fight ENDED .*Wolf A dead.*\+1800 XP; LEVEL UP -> Level 9/);
    assert.match(two, /- Fight 2:\n {2}- R1: Alaric Wave -> Wolf E 39$/m);
    assert.match(two, /LOOT .*Wolf Pelt ×1/);
    // a long party fight (ten fighters, eight rounds, every pair trading blows) stays within the registered cap
    const ids = ['pc', 'a1', 'a2', 'a3', 'f1', 'f2', 'f3', 'f4', 'f5', 'f6'];
    const many = Object.fromEntries(ids.slice(1).map((id) => [id, `Fighter ${id.toUpperCase()}`]));
    const big = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ outcome: { kind: 'combat', board: { labels: many, hp: [{ id: 'pc', hp: 50, max: 100 }] },
        records: ids.map((a, i) => ({ round: n, actor: a, kind: 'attack', skill_name: 'Heavy Swing', move: { from: 0, to: 1 }, band: 'ENGAGED', strikes: [{ target: ids[(i + n) % ids.length], final: 10 + i }] })),
        ...(n === 8 ? { ended: { defeated: ['f1', 'f2', 'f3', 'f4', 'f5', 'f6'], xp_awarded: 900, xp_pool: 1800, xp_shares: { pc: 900, a1: 300, a2: 300, a3: 300 } }, loot: ['Hide ×6', 'Fang ×12'] } : {}) } }));
    const capped = combatSinceBlock(big);
    assert.ok(estimateTokens(capped) <= SINCE_CAP, `${estimateTokens(capped)} tokens`);
    assert.match(capped, /The fight ENDED/, 'the end survives the cap');
    assert.match(capped, /more exchange/);
});

test('Kampfregie host: a #system answer between local rounds and the next told turn keeps the rounds untold; the System answer gets no digest', async () => {
    const chat = structuredClone(scenarios.s07_kampf.chat.slice(0, 75));
    calls.length = 0;
    for (let i = 0; i < 2; i++) {
        hudRound(chat, { skill: 'mage.basic_attack' });
        settle(chat, await prepareGenerationAsync(chat, content, { settings: { planner: true, combatNarration: 'hybrid' }, llm: noModel }));
    }
    assert.equal(chat.filter((m) => rec(m)?.combat_local).length, 2, 'two local rounds');
    chat.push({ is_user: true, mes: '#system how many foes are left?', extra: {} });
    const q = await prepareGenerationAsync(chat, content, { settings: { planner: true, combatNarration: 'hybrid' }, llm: noModel });
    assert.equal(q.action, 'context');
    assert.match(q.context.text, /Answer ONLY as the System/);
    assert.doesNotMatch(q.context.text, /COMBAT SINCE/, 'no narration instructions in a System answer');
    chat.push({ is_user: false, name: 'N', mes: 'One foe is left: the Ossuary Lord.', extra: {} });
    processReplyAny(chat, chat.length - 1, content, {});
    assert.equal(rec(chat.at(-1)).system_answer, true);
    hudRound(chat, { skill: 'mage.basic_attack', text: 'I shout to Ossen and strike again!' });
    const r = await prepareGenerationAsync(chat, content, { settings: { planner: true, combatNarration: 'hybrid' }, llm: noModel });
    assert.equal(r.action, 'context');
    assert.match(r.context.text, /COMBAT SINCE THE LAST REPLY — 2 turns of his/);
    assert.deepEqual(calls.filter((c) => !/^forge/.test(c)), []);
});
