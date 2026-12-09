// .281 Etappe 10 Teil A – Fachplan B Paket 2: the shared hint slot (2F), the window's world evidence (2A) and the missing
// diagnosis fields of package 1 (Weltbeleg, Motiv, genutzter Hinweis); §2.2, §2.4–§2.6, §4.1, §4.6, §10; ENT-68, ENT-134,
// ENT-135, ENT-142, ENT-324; Kanon §8 PULSE.
//   - one window per eligible turn (one pulse.rolled), its evidence chosen with its own roll from booked state only
//   - at most one hint per turn; none with a halt; a hint is never presence and books nothing
//   - the lock: an unchanged occasion is never offered again (also after more than eight other hints, also after a change
//     of room); a new version of its evidence offers it again
//   - the switch (settings.hintSlot) takes out the optional hint line only: the window, its line, presence and bookings stay
//   - the record is the source: swipe/regenerate keep the hint, a revision removes it with its turn (and the lock with it)
//   - the narrator gets the booked PULSE fact as mandatory (resolved, P) and the hint as continuity (occasions, K, ≤ 2)
// New mechanics (Fachplan B Paket 2): no red probe of their own on 502b4c76 (the module does not exist there); the
// protection cases (one pulse.rolled, the PULSE line in the block) hold there as well.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk, delve, hero, fightAll, living, inject, outcomeOf, lastUser, GO, CATA } from './patch8_lib.js';
import { playerTurnV4 } from '../../src/v4/turn.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { anchorFor, hintSlot, hintLocked, hintIdentity, occasionLines, HINT_SOURCES } from '../../src/v4/hint_slot.js';
import { slotMet } from '../../src/v4/living.js';
import { applyEvent } from '../../src/state.js';
import { foldChat, rec, turnBlock } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { createLogScan, validateState } from '../../src/validate.js';
import { REGISTER, klasseOf, mandatoryFields } from '../../src/context_sources.js';
import { hasFinanceContract, financeText } from '../../tools/replay/contract_f.mjs';
import { clone } from '../../src/util.js';
import { Dice } from '../../src/rng.js';

const content = await loadProductContent();
const REALM = 'realm.valedorn_crown';
const WOOD = 'loc.r281_wood', GLADE = 'loc.r281_wood.glade', BROOK = 'loc.r281_wood.brook';
// ADAPTED (Arch-P3, area model): the Hartwood's population hangs on the area (populations) and is named by its key
// (area#species); a creature is of it by its habitat and species; the reply names no population
const BOARS = `${WOOD}#wild boar`;
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const TRACE = { open: true, kind: 'trace' };
const LOOK = (n = '') => ({ type: 'other', what: 'look around', quote: `I look around${n}` });
const placed = (s) => {
    s.places[WOOD] = { id: WOOD, name: 'Hartwood', kind: 'wilderness', parent: REALM, realm: REALM, tags: [], populations: [{ species: 'wild boar', anchor: 'boar', levels: [4, 7] }] };
    s.places[GLADE] = { id: GLADE, name: 'Oak glade', kind: 'site', parent: WOOD, realm: REALM, tags: [] };
    s.places[BROOK] = { id: BROOK, name: 'Brook bend', kind: 'site', parent: WOOD, realm: REALM, tags: [] };
    s.scene.at = GLADE;
    return s;
};
/** One story turn through the product's turn (storySequence, the planner path), on a copy; its new state. */
const story = (s, commands, text) => playerTurnV4(s, content, text, { commands: commands.map((c, i) => ({ seq: i + 1, ...c })), c: true, msg: 1 });
const rolled = (events) => events.filter((e) => e.t === 'pulse.rolled');
const offeredKey = (t) => t.outcome.auth.hint?.key ?? null;
const otherHint = (s, key) => applyEvent(s, { t: 'outcome.recorded', d: { outcome: { kind: 'v4', auth: { hint: { src: 'C', type: 'person', key, id: null } } }, situations: [] } });

// ------------------------------------------------------------------------------------------------ one window, one hint
test('2F/2A: one window per eligible turn, its world evidence from booked state with its own roll; at most one hint, never presence or a booking', async () => {
    const g = await campaign(content);
    const s0 = placed(clone(g.state()));
    const seen = new Set();
    await withForce(TRACE, async () => {
        let s = s0;
        for (let n = 1; n <= 12; n++) {
            const before = clone(s);
            const t = story(s, [LOOK(` (${n})`)], `*I look around the glade (${n})*`);
            assert.equal(rolled(t.events).length, 1, `turn ${n}: exactly one pulse.rolled`);
            const d = rolled(t.events)[0].d;
            const auth = t.outcome.auth;
            // the evidence is the window's: the same in pulse.rolled and auth.pulse; population or atmosphere here, none at
            // all once the population is locked (no free evidence: today's text)
            assert.deepEqual(auth.pulse.anchor, d.anchor, `turn ${n}`);
            if (d.anchor) assert.ok(['population', 'atmosphere'].includes(d.anchor.type), JSON.stringify(d.anchor));
            else assert.ok(s.hint_recent?.[`anchor:population:${BOARS}`], 'no evidence only once the one candidate is locked');
            if (d.anchor?.type === 'population') {
                assert.equal(d.anchor.ref, BOARS); // ADAPTED (Arch-P3, area model): the population by its key
                assert.match(d.anchor.label, /wild boar known around Hartwood/, 'the established population, its species only');
                assert.doesNotMatch(d.anchor.label, /\d/, 'no levels or counts');
            }
            // at most one hint; with it one occasion line; the hint names the evidence and is the window's diagnosis too
            const lines = occasionLines(t.outcome);
            assert.ok(lines.length <= 1);
            if (auth.hint) {
                assert.equal(auth.hint.key, d.anchor.key);
                assert.deepEqual(auth.pulse.hint, { src: 'B', type: 'anchor', key: d.anchor.key });
                assert.equal(lines.length, 1);
                assert.match(lines[0], /^IF IT FITS .*optional.*ignoring it is fine.*brings nothing and nobody here\.$/);
                seen.add(auth.hint.key);
            } else assert.deepEqual(lines, []);
            // never presence and never a booking: nobody enters, nothing is created, no creature of the population appears
            assert.deepEqual(t.state.scene.present, before.scene.present);
            assert.ok(!t.events.some((e) => ['entity.created', 'scene.entered', 'object.created', 'thread.set', 'place.created'].includes(e.t)));
            s = t.state;
        }
    });
    assert.equal(seen.size, 1, 'the one population was offered once in twelve turns (the lock)');
    // the PULSE window itself is unchanged by the slot: chance, kind and roll of the same turn without any population
    const bare = clone(s0); delete bare.places[WOOD].populations;
    await withForce(null, () => {
        for (let n = 1; n <= 8; n++) {
            const a = story(s0, [LOOK()], `*I look around the glade ${n}*`), b = story(bare, [LOOK()], `*I look around the glade ${n}*`);
            const [x, y] = [rolled(a.events)[0].d, rolled(b.events)[0].d];
            assert.deepEqual([x.p, x.roll, x.open, x.kind], [y.p, y.roll, y.open, y.kind], 'no second die, same window');
        }
    });
});

test('2F: a halt or a closed window has no hint; a meeting points only to a population shown harmless; danger never to one', async () => {
    const g = await campaign(content);
    const s0 = placed(clone(g.state()));
    // a halt (a danger on a leg): the event dominates, no evidence and no hint
    await withForce({ open: true, kind: 'danger' }, () => {
        for (let n = 1; n <= 4; n++) {
            const t = story(s0, [GO(BROOK, `I walk to the brook bend ${n}`)], `*I walk to the brook bend ${n}*`);
            if (t.outcome.auth.pulse.halt !== true) continue;
            assert.equal(t.outcome.auth.pulse.anchor, undefined);
            assert.equal(t.outcome.auth.hint, undefined);
            assert.deepEqual(occasionLines(t.outcome), []);
        }
    });
    // a closed window: no B hint, and no C source yet (Etappe 11): none
    await withForce({ open: false }, () => {
        const t = story(s0, [LOOK()], '*I look around the glade*');
        assert.equal(rolled(t.events).length, 1);
        assert.equal(t.outcome.auth.hint, undefined);
    });
    // meeting: the boar are no harmless kind until the record shows them so; danger: never a harmless population
    const meeting = { open: true, kind: 'meeting', roll: 0 };
    assert.equal(anchorFor(s0, { ...meeting, frame: 'wild', exposure: 'scene', at: GLADE }), null, 'no evidence: none');
    const tame = clone(s0);
    tame.entities['cr.r281_boar'] = { id: 'cr.r281_boar', kind: 'creature', species: 'wild boar', habitat: WOOD, threat: false, status: 'alive' };
    const m = anchorFor(tame, { ...meeting, frame: 'wild', exposure: 'scene', at: GLADE });
    assert.equal(m.type, 'population');
    assert.match(m.label, /harmless wild boar of Hartwood \(they do not attack\)/);
    assert.equal(anchorFor(tame, { open: true, kind: 'danger', roll: 0, frame: 'wild', exposure: 'scene', at: GLADE }), null);
    // the roll's other value with one candidate: atmosphere, as an equal option
    assert.deepEqual(anchorFor(s0, { open: true, kind: 'trace', roll: 0.01, frame: 'wild', exposure: 'scene', at: GLADE }), { type: 'atmosphere', of: 1 });
    // a feature of this place he can see is evidence of a trace; a hidden trap never is
    const featured = clone(s0);
    featured.features = { 'feat.r281_log': { id: 'feat.r281_log', at: GLADE, name: 'fallen oak', kind: 'obstacle', hidden: false, status: 'active' },
        'feat.r281_pit': { id: 'feat.r281_pit', at: GLADE, name: 'covered pit', kind: 'hazard', hidden: true, status: 'active' } };
    const trace = (roll) => anchorFor(featured, { open: true, kind: 'trace', roll, frame: 'wild', exposure: 'scene', at: GLADE });
    assert.deepEqual([trace(0).type, trace(0.01).key, trace(0.02)], ['population', 'anchor:place:feat.r281_log@active', { type: 'atmosphere', of: 2 }]);
    assert.ok([0, 0.01, 0.02, 0.03, 0.04, 0.05].every((r) => !/pit/.test(JSON.stringify(trace(r)))), 'never the hidden pit');
    // the street of a town has no population evidence; a world place he has not learned of gives none either
    const unknown = clone(s0); unknown.places[WOOD].known = 'unknown'; unknown.scene.at = 'loc.alderwatch.verge';
    assert.equal(anchorFor(unknown, { open: true, kind: 'trace', roll: 0, frame: 'travel', exposure: 'travel', at: 'loc.alderwatch.verge' }, { leg: { go: { to: GLADE } } }), null);
    const known = clone(unknown); delete known.places[WOOD].known;
    assert.equal(anchorFor(known, { open: true, kind: 'trace', roll: 0, frame: 'travel', exposure: 'travel', at: 'loc.alderwatch.verge' }, { leg: { go: { to: GLADE } } }).type, 'population', 'a leg into the habitat');
});

// ------------------------------------------------------------------------------------------------ the lock
test('2F lock (ENT-142): an unchanged occasion stays locked after more than eight other hints and a change of room; a new version of its evidence offers it again', async () => {
    const g = await campaign(content);
    let s = placed(clone(g.state()));
    const key = `anchor:population:${BOARS}@0.0`;
    await withForce(TRACE, () => {
        let n = 0;
        while (!s.hint_recent?.[hintIdentity(key)] && n < 12) s = story(s, [LOOK()], `*I study the ground ${++n}*`).state;
        assert.equal(s.hint_recent[hintIdentity(key)].key, key, 'offered once');
        // nine other hints, a change of room within the wood, time passing: still locked
        for (let i = 0; i < 9; i++) otherHint(s, `person:npc.x${i}@${i}`);
        s.scene.at = BROOK;
        s.clock.minute += 3 * 1440;
        assert.equal(hintLocked(s, key), true);
        for (let i = 1; i <= 10; i++) {
            const t = story(s, [LOOK()], `*I look about the bend ${i}*`);
            assert.notEqual(offeredKey(t), key, `turn ${i}: the unchanged occasion is not offered again`);
            assert.ok(!(rolled(t.events)[0].d.anchor?.key === key));
            s = t.state;
        }
        // a new member of the population is booked (a new version of its evidence): the occasion may come again
        applyEvent(s, { t: 'entity.created', d: { entity: { id: 'cr.r281_boar', kind: 'creature', name: null, species: 'wild boar', habitat: WOOD, threat: true, status: 'alive', descriptors: ['wild boar'] } } });
        const again = [];
        for (let i = 1; i <= 10; i++) {
            const t = story(s, [LOOK()], `*I look about the bend again ${i}*`);
            if (offeredKey(t)) again.push(offeredKey(t));
            s = t.state;
        }
        assert.deepEqual(again, [`anchor:population:${BOARS}@1.0`], 'the new version once, then locked again');
    });
});

test('2F slot: B before C with a window (its roll picks), C alone by its rank without one, none with a halt; a locked candidate is skipped', () => {
    const s = { hint_recent: { 'person:npc.b': { key: 'person:npc.b@3' } } };
    const C = () => [{ src: 'C', type: 'person', key: 'person:npc.b@3', id: 'npc.b', line: 'b' }, { src: 'C', type: 'agreement', key: 'agreement:a1@open', id: 'a1', line: 'a' }];
    const B = () => [{ src: 'B', type: 'anchor', key: 'anchor:population:p@0.0', id: 'p', line: 'w' }];
    const none = () => [];
    const open = { open: true, kind: 'trace', roll: 3.01 };
    assert.equal(hintSlot(s, content, { window: open }, { B: [B], C: [C] }).src, 'B');
    assert.equal(hintSlot(s, content, { window: open }, { B: [none], C: [C] }).key, 'agreement:a1@open', 'the locked person is skipped');
    assert.equal(hintSlot(s, content, { window: null }, { B: [B], C: [C] }).key, 'agreement:a1@open', 'no window: only C, by rank');
    assert.equal(hintSlot(s, content, { window: { ...open, halt: true } }, { B: [B], C: [C] }), null);
    assert.equal(hintSlot(s, content, { window: open, on: false }, { B: [B], C: [C] }), null, 'switch off');
    assert.equal(hintSlot({}, content, { window: { open: false, roll: 50 } }, { B: [B], C: [none] }), null, 'a closed window has no B hint');
    // .281 Etappe 11 (C-2, Fachplan C §4.7): the C sources are attached at this slot, in the plan's rank (warned has no typed
    // source and is not offered); until Etappe 10 the list was empty
    assert.deepEqual(HINT_SOURCES.C.map((f) => f.name), ['agreementHints', 'intentHints', 'personHintsC', 'regardHints', 'agendaHints'], 'C sources at this slot');
});

// ------------------------------------------------------------------------------------------------ host path
const ASK = (g, settings, text, ...commands) => {
    g.chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    const plan = JSON.stringify({ commands: commands.map((c, i) => ({ seq: i + 1, ...c, quote: c.quote && text.includes(c.quote) ? c.quote : text.replace(/\*/g, '').trim() })) });
    g.plans = [hasFinanceContract(g.content.deltaVocab) ? financeText(plan, 'plan', null, g.content) : plan];
    return prepareGenerationAsync(g.chat, g.content, { type: 'normal', settings: { planner: true, ...settings }, llm: g.llm });
};
const WOOD_EVENTS = [
    { t: 'place.created', d: { place: { id: WOOD, name: 'Hartwood', kind: 'wilderness', parent: REALM, realm: REALM, tags: [], by: 'story', populations: [{ species: 'wild boar', anchor: 'boar', levels: [4, 7] }] } } },
    { t: 'place.created', d: { place: { id: GLADE, name: 'Oak glade', kind: 'site', parent: WOOD, realm: REALM, tags: [], by: 'story' } } },
];
/**
 * A campaign in the Oak glade of the Hartwood (a population there), then looks under an open trace window until the
 * window's roll picks the population (turns: that many looks, the same turn numbers in every campaign of this seed); the
 * last look is not answered yet.
 */
async function inWood(settings = {}, turns = null) {
    const g = await campaign(content);
    inject(g, WOOD_EVENTS);
    await withForce({ open: false }, () => walk(g, GLADE, { text: '*I walk into the Hartwood to the oak glade*', prose: 'He walks into the wood.' }));
    assert.equal(g.state().scene.at, GLADE);
    for (let i = 1; ; i++) {
        await withForce(TRACE, () => ASK(g, settings, `*I look around the glade (${i})*`, LOOK(` (${i})`)));
        if (turns ? i >= turns : outcomeOf(g).auth.hint) return Object.assign(g, { looks: i });
        assert.ok(i < 8, 'the population is picked within a few windows');
        await g.reply('The glade is quiet.', { expected: {}, deltas: [] });
    }
}

test('2F switch (settings.hintSlot): off takes out only the optional hint line; the window, its PULSE line, presence and every booking stay', async () => {
    const on = await inWood();
    const off = await inWood({ hintSlot: false }, on.looks);
    const [a, b] = [lastUser(on), lastUser(off)];
    assert.equal(outcomeOf(on).auth.hint?.key, `anchor:population:${BOARS}@0.0`, 'this seed and turn: the population is the evidence');
    assert.equal(outcomeOf(off).auth.hint, undefined, 'off: no hint chosen');
    // every event but the outcome's hint is the same: the window and its evidence (diagnosis) included
    // (.282: the interpreter's measured time, cmd.interpreted.ms, is a diagnostic the replay ignores too; a run of 1 ms
    // against 0 ms made this comparison flaky)
    const strip = (events) => events.map((e) => (e.t === 'cmd.interpreted' ? { ...e, d: { ...e.d, ms: undefined } } : e.t !== 'outcome.recorded' ? e : { ...e, d: { ...e.d, outcome: { ...e.d.outcome, occasions: undefined, auth: { ...e.d.outcome.auth, hint: undefined, pulse: { ...e.d.outcome.auth.pulse, hint: undefined } } } } }));
    assert.deepEqual(JSON.parse(JSON.stringify(strip(b.events))), JSON.parse(JSON.stringify(strip(a.events))));
    assert.deepEqual(rolled(a.events).map((e) => e.d), rolled(b.events).map((e) => e.d));
    // the narrator's block: the booked PULSE fact is mandatory in both; the hint is continuity, only with the switch on
    const u = on.chat.length - 1;
    const ctxOn = turnBlock(on.chat, u, content, {}).context, ctxOff = turnBlock(off.chat, u, content, { hintSlot: false }).context;
    const pulseLine = (c) => c.text.split('\n').find((l) => l.startsWith('PULSE (the engine'));
    assert.ok(pulseLine(ctxOn) && pulseLine(ctxOn) === pulseLine(ctxOff), 'the same PULSE line in both');
    const res = ctxOn.diagnostics.delivered.find((x) => x.name === 'resolved');
    assert.equal(res.klasse, 'P');
    const occ = ctxOn.diagnostics.delivered.find((x) => x.name === 'occasions');
    assert.equal(occ.klasse, 'K');
    assert.equal(klasseOf(REGISTER.get('occasions'), 'travel'), 'K');
    assert.equal(REGISTER.get('occasions').kappe.entries, 2, 'at most two optional occasion lines per turn');
    assert.ok(mandatoryFields('scene', ['pulse']).some((f) => f.id === 'pulse_fact' && f.source === 'resolved'), 'the booked PULSE fact is a mandatory field');
    assert.ok(ctxOn.text.indexOf('IF IT FITS') > ctxOn.text.indexOf(pulseLine(ctxOn)), 'the hint follows the PULSE line');
    assert.ok(!ctxOff.text.includes('IF IT FITS'));
    // the same recorded hint, with the switch turned off before the generation: its line is left out too
    assert.ok(!turnBlock(on.chat, u, content, { hintSlot: false }).context.text.includes('IF IT FITS'));
    // the old packing writes the hint as well (it belongs to the slot, not to the packing)
    assert.ok(turnBlock(on.chat, u, content, { contextPlan: false }).context.text.includes('IF IT FITS'));
});

test('2F revision: swipe and regenerate keep the hint with the record; an edit offers the same; a removed turn takes its lock with it; motif and hint_used', async () => {
    const g = await inWood();
    const first = outcomeOf(g).auth;
    assert.ok(first.hint?.key);
    for (const type of ['swipe', 'regenerate']) {
        await prepareGenerationAsync(g.chat, g.content, { type, settings: { planner: true }, llm: g.llm });
        assert.deepEqual(outcomeOf(g).auth.hint, first.hint, type);
        assert.equal(rolled(lastUser(g).events).length, 1, `${type}: one window`);
    }
    // an edit of the message is resolved again from the same state: the same window, the same evidence, the same hint
    g.chat.at(-1).mes = '*I look carefully around the glade*';
    const plan = JSON.stringify({ commands: [{ seq: 1, ...LOOK(), quote: 'I look carefully around the glade' }] });
    g.plans = [hasFinanceContract(g.content.deltaVocab) ? financeText(plan, 'plan', null, g.content) : plan];
    await withForce(TRACE, () => prepareGenerationAsync(g.chat, g.content, { type: 'normal', settings: { planner: true }, llm: g.llm }));
    assert.deepEqual(outcomeOf(g).auth.hint, first.hint, 'edit');
    assert.equal(g.state().hint_recent[hintIdentity(first.hint.key)].key, first.hint.key);
    // the reply brings a boar of the Hartwood: the motif of the window and the hint used (diagnosis only)
    const r = await g.reply('Fresh rooting marks lead to a young boar snuffling at the roots.', { expected: {}, deltas: [
        { seq: 1, type: 'creature.new', ref: 'boar', species: 'wild boar', anchor: 'boar', desc: ['young boar'], count: 1, present: true, band: 'MEDIUM', cluster: null, stronger: null, threat: false, more: null, life_stage: 'young' }] });
    const outcome = r.record.events.find((e) => e.t === 'pulse.outcome')?.d;
    assert.equal(outcome.hint, first.hint.key);
    assert.equal(outcome.hint_used, true);
    assert.equal(outcome.motif, 'wild boar');
    assert.equal(g.state().pulse.recent.at(-1).motif, 'wild boar', 'the projection s.pulse.recent[].motif');
    const folded = foldChat(structuredClone(g.chat)).state;
    assert.deepEqual(folded.hint_recent, g.state().hint_recent);
    assert.deepEqual(folded.pulse, g.state().pulse);
    assert.deepEqual(validateState(folded, content), []);
    // revision: the turn removed (its message and reply), the lock goes with it
    const cut = g.chat.slice(0, -2);
    assert.equal(foldChat(cut).state.hint_recent?.[hintIdentity(first.hint.key)], undefined);
});

// ------------------------------------------------------------------------------------------------ Dungeon evidence
test('2A Dungeon: a trace points at most to the kind of the next free minion of his level and instance; never a guard, a boss, a count or a room', async () => {
    const g = await campaign(content);
    hero(g);
    await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
    await delve(g, 'First Burial Gallery');
    await fightAll(g);
    const floor = living(g).run.floors[1];
    const free = floor.slots.find((sl) => sl.role === 'minion' && !slotMet(sl));
    assert.ok(free, 'a free minion on level 1');
    const s0 = g.state();
    const anchors = [];
    await withForce(TRACE, () => {
        for (let n = 1; n <= 10; n++) {
            const s = clone(s0);
            const events = [];
            const emit = (e) => { applyEvent(s, e); events.push(e); };
            emit({ t: 'turn.begun', d: { turn: s.turn + n, input_hash: 'x', input: `I look around (${n})` } });
            const ctx = resolveCommands(s, content, [{ seq: 1, ...LOOK(` (${n})`) }], emit, { c: true, msg: 1, dice: Dice.from(s) });
            assert.equal(rolled(events).length, 1);
            anchors.push(ctx.auth.pulse.anchor);
        }
    });
    assert.ok(anchors.every((a) => a), 'a free minion is evidence of every trace window here');
    const slots = anchors.filter((a) => a?.type === 'slot');
    assert.ok(slots.length > 0, JSON.stringify(anchors));
    for (const a of slots) {
        assert.equal(a.ref, `${CATA}/${floor.instance}/${free.id}`, 'the free minion of his level and its instance');
        assert.equal(a.key, `anchor:slot:${a.ref}`);
        const species = Array.isArray(free.species) ? free.species[0] : free.species;
        assert.ok(a.label.includes(species));
        assert.doesNotMatch(a.label, /\d/, 'no count, no levels');
        for (const sl of floor.slots.filter((x) => x.role !== 'minion')) if (sl.name) assert.ok(!a.label.includes(sl.name), 'no guard or boss');
    }
    assert.ok(anchors.every((a) => ['slot', 'place', 'atmosphere'].includes(a.type)), 'nothing else in a Dungeon');
});

// ------------------------------------------------------------------------------------------------ the log
test('2F log scan: one window per message; a hint never with a halt, a world hint only with an open window, an unchanged occasion never again', () => {
    const out = (hint, pulse) => ({ t: 'outcome.recorded', d: { outcome: { auth: { hint, pulse } } } });
    const H = (key, src = 'B') => ({ src, type: 'anchor', key, id: null });
    const scan = createLogScan();
    scan.events([{ t: 'pulse.rolled', d: {} }, out(H('anchor:population:p@0.0'), { open: true })], 'message 1');
    scan.events([out(H('person:npc.a@2', 'C'), { open: false })], 'message 3');
    scan.events([out(H('anchor:population:p@1.0'), { open: true })], 'message 5');
    assert.deepEqual(scan.problems, [], 'a new version is a new occasion');
    scan.events([out(H('anchor:population:p@1.0'), { open: true })], 'message 7');
    scan.events([out(H('anchor:slot:x'), { open: true, halt: true })], 'message 9');
    scan.events([out(H('anchor:place:f1@active'), { open: false })], 'message 11');
    scan.events([{ t: 'pulse.rolled', d: {} }, { t: 'pulse.rolled', d: {} }], 'message 13');
    assert.deepEqual(scan.problems, [
        'message 7: hint anchor:population:p@1.0 offered again unchanged (first at message 5)',
        'message 9: hint anchor:slot:x offered with a halt',
        'message 11: world hint anchor:place:f1@active without an open window',
        'message 13: 2 PULSE windows in one message',
    ]);
});
