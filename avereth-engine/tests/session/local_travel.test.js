// Local travel (v4/local_travel.js, setting travelNarration): a plain HUD walk back to a place he has stood at books
// its arrival without narrator and extractor, and lands on exactly the world the narrated walk with an empty report
// books. A first arrival, own words, SillyTavern's default and every guard keep the narration.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createdHero } from './session_helpers.js';
import { travelOptions } from '../../src/v4/travel_options.js';
import { actionPrefix } from '../../src/action_input.js';
import { foldChat } from '../../src/host.js';
import { localTravel, localDestination } from '../../src/v4/local_travel.js';
import { ENGINE_DEFAULTS } from '../../src/session/session.js';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../helpers.js';

const pick = (session, content, re, { own = false } = {}) => {
    const o = travelOptions(session.state(), content).options.find((x) => !x.disabled && re.test(x.label));
    assert.ok(o, `travel option ${re}`);
    const text = own ? `${o.label}, whistling an old marching tune` : o.label;
    const id = `${o.to}-${session.chat.length}`;
    return { label: text, input: { v: 1, id: `sel-${id}`, revision: 1, base_revision: actionPrefix(session.chat), encounter: null, mode: 'hud_roleplay',
        selection: { id: `go-${id}`, kind: 'go', move: o.kind, to: o.to }, text, label: o.label, generated: !own } };
};

const ROUTE = [/guild/i, /^Glassmere$/, /guild/i, /^Glassmere$/, /guild/i];

async function walk(settings, { own = false } = {}) {
    const t = await createdHero({ settings });
    const steps = [];
    for (const re of ROUTE) {
        const p = pick(t.session, t.content, re, { own });
        const r = await t.session.submit(p.label, { actionInput: p.input });
        await t.session.idle();
        steps.push({ action: r.action, at: t.session.state().scene.at, calls: [...t.calls], clock: t.session.state().clock.minute });
        t.calls.length = 0;
    }
    return { ...t, steps };
}

// The episode memory of a turn is anchored at its reply message (engine.js episode: id m.t<turn>.m<msg>.ep); a local
// walk has no reply, so its episode carries no anchor. Everything else must be the same world.
const world = (state) => {
    const s = JSON.parse(JSON.stringify(state));
    for (const m of s.memories || []) if (m.kind === 'episode') { m.id = m.id.replace(/\.m\d+\.ep$/, '.ep'); m.msg = null; }
    return s;
};

test('a walk back to a visited place books the same world as the narrated walk, without a model call', async () => {
    const told = await walk({ travelNarration: 'always' });
    const local = await walk({ travelNarration: 'visited' });
    assert.deepEqual(told.steps.map((s) => s.action), ['narrated', 'narrated', 'narrated', 'narrated', 'narrated']);
    // the guild hall (start knowledge only) and the town (he started on its verge) are told the first time
    assert.deepEqual(local.steps.map((s) => s.action), ['narrated', 'narrated', 'receipt', 'receipt', 'receipt']);
    assert.deepEqual(local.steps.slice(2).map((s) => s.calls), [[], [], []], 'no planner, narrator or extractor');
    assert.deepEqual(local.steps.map((s) => [s.at, s.clock]), told.steps.map((s) => [s.at, s.clock]), 'same places, same clock');
    assert.deepEqual(world(local.session.fold().state), world(told.session.fold().state));
});

test('the local arrival is a System panel with the time on the way, and it survives save and load', async () => {
    const local = await walk({ travelNarration: 'visited' });
    const panel = local.session.chat.at(-1);
    assert.ok(panel.is_system, 'the arrival is told by a System panel');
    assert.match(panel.mes, /ARRIVED — Adventurers' Guild hall, Glassmere · \d+ min on the way · now Day 1, \d\d:\d\d/);
    const u = local.session.chat.findLastIndex((m) => m.is_user);
    const rec = local.session.chat[u].extra.avereth;
    assert.equal(rec.travel_local?.to, local.session.state().scene.at);
    assert.ok(rec.events.some((e) => e.t === 'scene.moved'), 'the arrival is booked on the player message');
    const snap = local.session.snapshot();
    const again = await createdHero({ settings: { travelNarration: 'visited' } });
    const { warnings } = await again.session.load(JSON.parse(JSON.stringify(snap)));
    assert.deepEqual(warnings, []);
    assert.deepEqual(foldChat(again.session.chat).state, foldChat(snap.chat).state);
});

test('own words, the first arrival and SillyTavern keep the narration', async () => {
    const own = await walk({ travelNarration: 'visited' }, { own: true });
    assert.ok(own.steps.every((s) => s.action === 'narrated'), 'a walk with his own words is told');
    const src = fs.readFileSync(path.join(ROOT, 'index.js'), 'utf8');
    assert.ok(!/travelNarration/.test(src), 'index.js leaves the setting unset: every walk in SillyTavern stays narrated');
    assert.equal(ENGINE_DEFAULTS.travelNarration, 'visited');
});

test('the guards: a PULSE window, a second step, a fight, a party or own words leave the walk to the narrator', async () => {
    const t = await createdHero({ settings: { travelNarration: 'visited' } });
    for (const re of [/guild/i, /^Glassmere$/]) {
        const p = pick(t.session, t.content, re);
        await t.session.submit(p.label, { actionInput: p.input });
        await t.session.idle();
    }
    // the record and outcome of a real walk back to the guild hall, before any turn end
    const before = t.session.state();
    const p = pick(t.session, t.content, /guild/i);
    assert.ok(localDestination(before, p.input.selection.to, 'visited'), 'the guild hall is a visited place now');
    assert.ok(!localDestination(before, p.input.selection.to, 'always'));
    assert.ok(!localDestination(before, 'loc.nowhere', 'visited'));
    // a synthetic go outcome over the real state: each guard alone refuses and leaves the record untouched
    const go = { to: p.input.selection.to, name: 'Guild hall', mode: 'local' };
    const base = () => ({ resolutions: [{ type: 'go', status: 'authorized' }], auth: { go, gos: [go], pulse: {} } });
    const cases = {
        pulse: (o) => { o.auth.pulse.open = true; },
        second: (o) => { o.auth.gos.push(go); },
        resolution: (o) => { o.resolutions.push({ type: 'take', status: 'authorized' }); },
        enter: (o) => { o.auth.go = { ...go, enter: 'gate' }; },
        take: (o) => { o.auth.take = [{ id: 'x' }]; },
    };
    for (const [name, change] of Object.entries(cases)) {
        const o = base(); change(o);
        const r = { events: [], command: null };
        assert.equal(localTravel({ before, r, outcome: o, settings: { travelNarration: 'visited' }, content: t.content, plain: true }), false, name);
        assert.deepEqual({ events: r.events, command: r.command }, { events: [], command: null }, `${name}: nothing booked`);
        if (['pulse', 'second', 'take'].includes(name)) assert.ok(r.travel_told, `${name}: the record says why it is told`);
    }
    const states = {
        fight: { ...before, encounter: { id: 'enc.x' } },
        pending: { ...before, pending_combat: [{ id: 'p' }] },
        party: { ...before, party: { members: { 'npc.x': { who: 'npc.x', mode: 'follow' } } } },
        combat: { ...before, mode: 'combat' },
    };
    for (const [name, s] of Object.entries(states)) {
        const r = { events: [], command: null };
        assert.equal(localTravel({ before: s, r, outcome: base(), settings: { travelNarration: 'visited' }, content: t.content, plain: true }), false, name);
    }
    const r = { events: [], command: null };
    assert.equal(localTravel({ before, r, outcome: base(), settings: { travelNarration: 'visited' }, content: t.content, plain: false }), false, 'own words');
});

test('the desk: the clerk the story gave the hall comes back after a local return; no second, nameless one', async () => {
    const t = await createdHero({ settings: { travelNarration: 'visited' } });
    let first = true;
    t.script.extract = () => {
        if (!first) return '{"type":"nothing"}';
        first = false;
        return '{"type":"person","name":"Mira","role":"guild clerk","here":true}';
    };
    for (const re of [/guild/i, /^Glassmere$/, /guild/i]) {
        const p = pick(t.session, t.content, re);
        await t.session.submit(p.label, { actionInput: p.input });
        await t.session.idle();
    }
    const s = t.session.state();
    const mira = Object.values(s.entities).find((e) => e.name === 'Mira');
    assert.ok(mira, 'the story booked its clerk');
    assert.equal(t.session.telemetry.at(-1).action, 'receipt', 'the return was local');
    assert.ok(s.scene.present.includes(mira.id), 'Mira keeps the desk again');
    assert.deepEqual(Object.keys(s.entities).filter((id) => id.startsWith('npc.desk_')), [], 'no engine clerk beside her');
});

test('the desk: one engine clerk per hall, never one in a room of the hall', async () => {
    const { deskClerk } = await import('../../src/v4/shop_staff.js');
    const t = await createdHero({ settings: { travelNarration: 'visited' } });
    const p = pick(t.session, t.content, /guild/i);
    await t.session.submit(p.label, { actionInput: p.input });
    await t.session.idle();
    const s = structuredClone(t.session.state());
    const hall = s.scene.at;
    s.scene.present = s.scene.present.filter((id) => id === 'pc');
    for (const id of Object.keys(s.entities)) if (id.startsWith('npc.desk_')) delete s.entities[id];
    const out = [];
    deskClerk(s, t.session.content, (e) => out.push(e));
    assert.ok(out.some((e) => e.t === 'entity.created'), 'the empty hall gets its clerk');
    s.places['loc.test_yard'] = { id: 'loc.test_yard', name: 'Training Yard', kind: 'interior', parent: hall, tags: [] };
    s.scene.at = 'loc.test_yard';
    const yard = [];
    deskClerk(s, t.session.content, (e) => yard.push(e));
    assert.deepEqual(yard, [], 'a room of the hall keeps no desk of its own');
});

test('after a local walk the next told turn hears of the walk, and an older reply\'s missed arrival is not repeated', async () => {
    const { turnBlock } = await import('../../src/host.js');
    const { rec } = await import('../../src/host.js');
    const t = await walk({ travelNarration: 'visited' });
    const chat = structuredClone(t.session.chat);
    // the last told reply said he was stopped on the way to the guild hall (an injected turn end)
    const p = chat.findLastIndex((m) => !m.is_user && !m.is_system && rec(m) && !rec(m).system_answer);
    rec(chat[p]).end = { at: 'loc.glassmere', atName: 'Glassmere', missed: [{ id: 'loc.glassmere.guild_hall', name: "Adventurers' Guild hall", cls: 'halt', told: true }] };
    chat.push({ is_user: true, name: 'Player', mes: 'I look around the hall.', extra: {} });
    const block = turnBlock(chat, chat.length - 1, t.content, { travelNarration: 'visited' }).context.text;
    assert.match(block, /He walked to [^(]+\(\d+ min on the way\) and is there now/);
    assert.doesNotMatch(block, /did not get to/);
});
