// .281 Gegenreview 2, Gruppe 3 – Hinweisplatz und Anlasszeilen (Befunde 8, 9, 10, 12, 15; Fachplan B §2.4, §2.5, §2.6,
// §4.3, §4.4; Fachplan C §4.7, §8.3; Fachplan F §3.7; Fachplan I Beleg 04 §3; ENT-92, ENT-135, ENT-142, ENT-147, ENT-324).
// No provider, no network: the planner and the extractor are scripted (tests/v4/harness.js, patch8_lib.js).
//  1. (Nr. 8) An agreement (promise, debt) is one matter for B (an open matter he knows of) and C (an agreement of a
//     person here): one key, agreement:<id>@<status> (Fachplan B §2.4 "Absprache"), so the shared lock offers it once,
//     whichever source came first (ENT-142, C-F7-B).
//  2. (Nr. 9) A direct control that ends as a system panel (#unequip, #rest whose window stays closed) is read by no
//     narrator: it books no hint and no lock; the next narrated turn may still offer the occasion. A #rest whose window
//     opens is narrated and has its hint as before.
//  3. (Nr. 10) Any open danger window dominates (B §2.4 Nr. 1, C §8.3 Nr. 1), a scene's too: no hint and no motif line,
//     decided at the booked window (its kind), never from words; another open window keeps both. The log scan refuses
//     an optional occasion line beside a danger.
//  4. (Nr. 12) A secret residence or occupation never reaches a hint (B §2.5, ENT-135, ENT-147); public ones still do.
//  5. (Nr. 15) At most two optional occasion lines per turn over B, C and G together (ENT-324, Fachplan F §3.7): with the
//     settlement character line (Beleg 04 §3) the motif line gives way first; the record of the turn is unchanged.
// Red before this group (fdb3ae4c with Gruppen 1–2 in the tree): 1 (the unchanged promise offered again as C), 2 (the
// panel turn books the C hint and its lock; the next story turn has none), 3 (the scene's danger carries the C hint and
// the motif line), 4 (the secret den named in the person hint), 5 (three optional occasion lines in the block).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, GO, inject } from './patch8_lib.js';
import { Chat4 } from './harness.js';
import { playerTurnV4 } from '../../src/v4/turn.js';
import { nativeAction } from '../../src/v4/native_actions.js';
import { hintSlot, motifLine, occasionLines, hintUsed } from '../../src/v4/hint_slot.js';
import { applyEvent } from '../../src/state.js';
import { createLogScan, scanChat, validateState } from '../../src/validate.js';
import { foldChat, rec, messageEvents, turnBlock } from '../../src/host.js';
import { clone } from '../../src/util.js';

const content = await loadProductContent();
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const LOOK = { type: 'other', what: 'look around', quote: 'I look around' };
const story = (s, text = '*I look around*') => playerTurnV4(s, content, text, { commands: [{ seq: 1, ...LOOK }], c: true, msg: 1 });
const MIRA = 'npc.mira';
const PROMISE = { id: 't1', kind: 'promise', status: 'open', text: 'Mira will carry his pack to Ashbridge', who: ['pc', MIRA] };
/** Mira here (noticed him) and her open promise to Alaric at this place: the matter of B and the agreement of C. */
function withMira(s, at = s.scene.at) {
    s.entities[MIRA] = { id: MIRA, kind: 'npc', name: 'Mira', status: 'alive', descriptors: ['carter'] };
    s.scene.present.push(MIRA);
    s.scene.awareness[MIRA] = 'aware';
    s.threads.t1 = { ...PROMISE, at, since: { turn: 1, minute: 0 }, updated: { turn: 1, minute: 0 } };
    return s;
}
const recorded = (events) => events.find((e) => e.t === 'outcome.recorded').d.outcome;
function chatClean(g) {
    assert.deepEqual(scanChat(g.chat, { eventsOf: messageEvents, recordOf: rec }), []);
    assert.deepEqual(validateState(g.state(), content), []);
    assert.deepEqual(foldChat(structuredClone(g.chat)).state, g.state(), 'save and reload: the fold of the chat is the state');
}

// ------------------------------------------------------------------------------------------------ 1. Nr. 8
test('Nr. 8 (ENT-142, C-F7-B; B §2.4, C §4.7): an agreement is one matter for B and C: offered once, whichever source came first', async () => {
    const g = await campaign(content);
    const MEETING = { open: true, kind: 'meeting' }, NONE = { open: false };
    for (const order of [[MEETING, NONE], [NONE, MEETING]]) {
        let s = withMira(clone(g.state()));
        const hints = [], scan = createLogScan();
        for (const [i, force] of order.entries()) {
            const t = await withForce(force, () => story(s));
            hints.push(t.outcome.auth.hint ?? null);
            scan.events(t.events, `turn ${i + 1}`);
            s = t.state;
        }
        const first = order[0] === MEETING ? 'B (social window)' : 'C (no window)';
        assert.equal(hints[1], null, `${first} first: the unchanged agreement is not offered again by the other source (${hints.map((h) => h?.key).join(' -> ')})`);
        assert.equal(hints[0]?.key, 'agreement:t1@open', `${first}: the agreement's key`);
        assert.equal(hints[0].src, order[0] === MEETING ? 'B' : 'C');
        assert.deepEqual(scan.problems, []);
        assert.deepEqual(Object.keys(s.hint_recent), ['agreement:t1'], 'one identity in the lock');
    }
    // what the reply booked of it: its thread, whichever source offered it
    const set = [{ t: 'thread.set', d: { thread: { id: 't1' } } }];
    for (const src of ['B', 'C']) assert.equal(hintUsed({ src, type: src === 'B' ? 'thread' : 'agreement', key: 'agreement:t1@open', id: 't1' }, set), true, src);
});

// ------------------------------------------------------------------------------------------------ 2. Nr. 9
test('Nr. 9 (ENT-142; B §2.4, C §4.7): a direct control that ends as a system panel books no hint and no lock; one its window opens is narrated with its hint', async () => {
    const g = await campaign(content);
    const s = withMira(clone(g.state()));
    for (const [text, force] of [['#unequip weapon', null], ['#rest 30', { open: false }]]) {
        const t = await withForce(force, () => nativeAction(s, content, text, 5));
        assert.match(t.command?.panels?.[0] || '', /^\[SYSTEM \/\/ (UNEQUIP|REST)\]/, `${text}: a panel, no narrator`);
        const o = recorded(t.events);
        assert.deepEqual([o.auth.hint, o.occasions], [undefined, undefined], `${text}: nothing offered`);
        assert.equal(t.state.hint_recent?.['agreement:t1'], undefined, `${text}: nothing locked`);
        // the next narrated turn may offer it
        const next = await withForce({ open: false }, () => story(t.state));
        assert.equal(next.outcome.auth.hint?.key, 'agreement:t1@open', `${text}: offered in the next story turn`);
    }
    // a rest whose window opens is narrated (no panel): its hint as on any narrated turn
    const open = await withForce({ open: true, kind: 'trace' }, () => nativeAction(s, content, '#rest 30', 5));
    assert.equal(open.command, null);
    assert.ok(open.outcome.auth.pulse.open && open.outcome.auth.hint?.key, 'the narrated rest has its hint');
});

// ------------------------------------------------------------------------------------------------ 3. Nr. 10
test('Nr. 10 (B §2.4 Nr. 1, C §8.3 Nr. 1): any open danger dominates, a scene\'s too: no hint and no motif line; another open window keeps both; the log scan refuses one', async () => {
    const g = await campaign(content);
    const REALM = 'realm.valedorn_crown', WOOD = 'loc.gr2_wood', GLADE = 'loc.gr2_wood.glade';
    const base = clone(g.state());
    base.places[WOOD] = { id: WOOD, name: 'Hartwood', kind: 'wilderness', parent: REALM, realm: REALM, tags: [] };
    base.places[GLADE] = { id: GLADE, name: 'Oak glade', kind: 'site', parent: WOOD, realm: REALM, tags: [] };
    base.scene.at = GLADE;
    withMira(base, GLADE);
    // an incident of an earlier open window (the motif memory, 2C)
    base.pulse = { v: 1, misses: 0, recent: [{ turn: base.turn, frame: 'wild', kind: 'trace', motif: 'Snapped snares along the brook', motif_ref: 'place:x' }], pause: null };
    const turn = (kind) => withForce({ open: true, kind }, () => story(clone(base), '*I look around the glade*'));
    const danger = await turn('danger');
    assert.deepEqual([danger.outcome.auth.pulse.open, danger.outcome.auth.pulse.kind, danger.outcome.auth.pulse.exposure, danger.outcome.auth.pulse.halt],
        [true, 'danger', 'scene', undefined], 'a danger of the scene: no halt');
    assert.deepEqual([danger.outcome.auth.hint, danger.outcome.occasions], [undefined, undefined], 'no hint, no motif line beside the danger');
    assert.equal(danger.state.hint_recent?.['agreement:t1'], undefined);
    const scan = createLogScan();
    scan.events(danger.events, 'danger');
    assert.deepEqual(scan.problems, []);
    // another open window of the same scene: the hint (here C's agreement, no B candidate) and the motif line
    const strange = await turn('strange');
    assert.equal(strange.outcome.auth.hint?.key, 'agreement:t1@open');
    assert.deepEqual(strange.outcome.occasions.map((x) => x.kind), ['hint', 'motif']);
    // the window decides, never words: the motif line and the slot for any danger, out there or in a Dungeon
    for (const frame of ['wild', 'street', 'dungeon']) {
        const w = { open: true, kind: 'danger', frame, exposure: 'scene', roll: 0.13, at: GLADE };
        assert.equal(motifLine(danger.state, w), null, frame);
        assert.equal(hintSlot(danger.state, content, { window: w, presentIds: [MIRA], place: GLADE }), null, frame);
    }
    // the log scan: a hint or an occasion line beside a danger
    const out = (pulse, more) => ({ t: 'outcome.recorded', d: { outcome: { auth: { pulse, ...more.auth }, ...(more.occasions ? { occasions: more.occasions } : {}) } } });
    const log = createLogScan();
    log.events([out({ open: true, kind: 'danger', exposure: 'scene' }, { auth: { hint: { src: 'C', type: 'agreement', key: 'agreement:t9@open', id: 't9' } }, occasions: [{ kind: 'hint', line: 'x' }] })], 'message 3');
    log.events([out({ open: true, kind: 'danger', exposure: 'scene' }, { auth: {}, occasions: [{ kind: 'motif', line: 'y' }] })], 'message 5');
    log.events([out({ open: true, kind: 'strange', exposure: 'scene' }, { auth: {}, occasions: [{ kind: 'motif', line: 'y' }] })], 'message 7');
    assert.deepEqual(log.problems, [
        'message 3: optional occasion line beside a danger',
        'message 3: hint agreement:t9@open offered with a danger',
        'message 5: optional occasion line beside a danger',
    ]);
});

// ------------------------------------------------------------------------------------------------ 4. Nr. 12
test('Nr. 12 (B §2.5, ENT-135, ENT-147): a secret residence or occupation never reaches a hint; public ones still do', async () => {
    const g = await campaign(content);
    const town = 'loc.alderwatch', den = 'loc.alderwatch.smugglers_den', mill = 'loc.alderwatch.gr2_mill';
    const s = clone(g.state());
    s.places[den] = { id: den, name: "the smugglers' den under the tannery", kind: 'site', parent: town, realm: s.places[town].realm, tags: [] };
    s.places[mill] = { id: mill, name: 'the old mill', kind: 'site', parent: town, realm: s.places[town].realm, tags: [] };
    s.scene.at = `${town}.guild_hall`;
    s.entities['npc.bren'] = { id: 'npc.bren', kind: 'npc', name: 'Bren', status: 'alive', descriptors: ['fence'] };
    s.memories = [...(s.memories || []), { id: 'm.gr2b1', turn: 1, minute: 0, text: 'Bren and {pc} shared a drink', who: ['pc', 'npc.bren'], importance: 7 }];
    const fact = (id, p, o, visibility) => ({ id, s: 'npc.bren', p, o, since: { turn: 1, minute: 0 }, until: null, visibility, importance: 0.5 });
    const meeting = { open: true, kind: 'meeting', frame: 'street', exposure: 'scene', at: s.scene.at, roll: 0 };
    const hint = (x) => hintSlot(x, content, { window: meeting, presentIds: [], place: x.scene.at });
    // a secret residence alone: no person he could know of there, the den is never named
    s.facts['f.gr2.res'] = fact('f.gr2.res', 'residence', den, 'secret');
    assert.equal(hint(s), null);
    // a public residence: the person hint with it
    const pub = clone(s);
    pub.facts['f.gr2.res'] = fact('f.gr2.res', 'residence', mill, 'public');
    assert.match(hint(pub)?.line || '', /it may be Bren, fence, last known at the old mill;/);
    // a secret occupation: never the label (here where Alaric left him, so a candidate by a public whereabouts)
    const job = clone(s);
    delete job.facts['f.gr2.res'];
    job.entities['npc.bren'].at = mill;
    job.facts['f.gr2.job'] = fact('f.gr2.job', 'occupation', 'smuggler', 'secret');
    const line = hint(job)?.line || '';
    assert.match(line, /it may be Bren, fence, last known at the old mill;/);
    assert.doesNotMatch(line, /smuggl/);
    job.facts['f.gr2.job'] = fact('f.gr2.job', 'occupation', 'miller', 'public');
    assert.match(hint(job)?.line || '', /it may be Bren, miller, last known at the old mill;/);
    // the people here (C): a secret occupation stays out of their handle as well
    const here = clone(s);
    delete here.facts['f.gr2.res'];
    here.facts['f.gr2.job'] = fact('f.gr2.job', 'occupation', 'smuggler', 'secret');
    here.scene.present.push('npc.bren');
    here.threads.t2 = { id: 't2', kind: 'debt', status: 'open', text: 'Bren owes Alaric two silver', who: ['pc', 'npc.bren'], at: here.scene.at, since: { turn: 1, minute: 0 }, updated: { turn: 1, minute: 0 } };
    const c = hintSlot(here, content, { window: null, presentIds: ['npc.bren'], place: here.scene.at });
    assert.equal(c?.key, 'agreement:t2@open');
    assert.match(c.line, /open between Alaric and Bren, fence \[npc\.bren\]/);
});

// ------------------------------------------------------------------------------------------------ 5. Nr. 15
test('Nr. 15 (ENT-324, F §3.7, Beleg 04 §3): at most two optional occasion lines per turn with the settlement line: the motif line gives way first; the record is unchanged', async () => {
    const bare = { ...content, locations: new Map([...content.locations].map(([id, l]) => { const { character, ...rest } = l; return [id, rest]; })) };
    const BLACKGATE = 'loc.blackgate';
    const g = new Chat4(content, { greeting: 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Ashbridge, Duskreach`', planner: true, organicPlaces: true });
    await g.player('Mage');
    await g.player('Flame Lance + Focused Ward');
    const ask = g.llm;
    g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    // an open window whose reply books an incident (the motif memory, 2C): a sign, which no meeting carries on
    await withForce({ open: true, kind: 'trace' }, () => say(g, '*I look around*', LOOK));
    await g.reply('Fresh wheel ruts cut the verge.', { expected: {}, deltas: [{ seq: 1, type: 'thread', id: null, text: 'Fresh wheel ruts cut deep into the verge', kind: 'sign', status: 'open', resolution: null }] });
    assert.equal(g.state().pulse.recent.at(-1).motif, 'Fresh wheel ruts cut deep into the verge');
    const s = g.state();
    const now = { turn: s.turn, minute: s.clock.minute };
    inject(g, [
        { t: 'place.updated', d: { id: BLACKGATE, set: { known: 'reported' }, report: { by: null, how: 'told', where: 'east', turn: s.turn, minute: s.clock.minute } } },
        { t: 'thread.set', d: { thread: { id: 'thread.gr2.15', kind: 'request', text: 'The garrison clerk at Blackgate wants word of the eastern road', status: 'open', since: now, updated: now, source: null, at: BLACKGATE } } },
    ]);
    // the arrival leg: an open passing window (no halt) with its hint and the motif line, and Blackgate's first visit
    await withForce({ open: true, kind: 'meeting' }, () => say(g, '*I travel to Blackgate*', GO(BLACKGATE, 'I travel to Blackgate')));
    const o = g.state().last.outcome;
    assert.deepEqual([o.auth.pulse.open, o.auth.pulse.halt, o.auth.pulse.exposure], [true, false, 'travel']);
    assert.ok(o.auth.hint?.key);
    assert.deepEqual(o.occasions.map((x) => x.kind), ['hint', 'motif'], 'the record of the turn: the hint and the motif line');
    const u = g.chat.length - 1;
    const optional = (ctx) => ctx.text.split('\n').filter((l) => /^(IF IT FITS|Recent incidents|SETTLEMENT —)/.test(l));
    for (const settings of [{}, { contextPlan: false, budget: 1400 }]) {
        const withCharacter = optional(turnBlock(g.chat, u, content, settings).context);
        assert.equal(withCharacter.length, 2, `${JSON.stringify(settings)}: ${withCharacter.join(' | ')}`);
        assert.match(withCharacter[0], /^SETTLEMENT — Blackgate, first visit/);
        assert.equal(withCharacter[1], o.occasions[0].line, 'the hint stays; the motif line gave way');
        // without a settlement line both of the slot's lines stay
        const without = optional(turnBlock(g.chat, u, bare, settings).context);
        assert.deepEqual(without, o.occasions.map((x) => x.line), JSON.stringify(settings));
    }
    // the shared count itself: room left by the turn's other occasion lines, the hint first
    assert.deepEqual(occasionLines(o, { room: 1 }), [o.occasions[0].line]);
    assert.deepEqual(occasionLines({ occasions: [o.occasions[1]] }, { room: 1 }), [o.occasions[1].line], 'no hint: the motif line keeps the one place');
    assert.deepEqual(occasionLines(o, { room: 0 }), []);
    chatClean(g);
});
