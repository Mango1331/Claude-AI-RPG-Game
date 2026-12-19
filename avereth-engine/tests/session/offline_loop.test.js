// The offline game (src/session/offline.js): the whole core loop with no language model, driven only through the action
// catalog (src/ui/model/action_catalog.js) as a player of the GUI would: guild hall -> register -> accept a hunt ->
// travel -> search -> fight -> travel back -> turn in. Zero model calls, no failed or incomplete world reading, a valid
// state after every turn, and a save that loads to the same world.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { narratorAssets } from './session_helpers.js';
import { createSession, stateFingerprint, START_TOWNS } from '../../src/session/session.js';
import { offlineGateway } from '../../src/session/offline.js';
import { catalog, inputFor, rank, matchText, matchAction } from '../../src/ui/model/action_catalog.js';
import { rec, foldChat } from '../../src/host.js';
import { validateState } from '../../src/validate.js';
import { contracts } from '../../src/v4/domain.js';

const content = await loadProductContent();

/** Play the core loop in `town`; returns the session and per-turn facts. */
export async function offlineLoop(town, seed = 5) {
    const s = createSession({ content, gateway: offlineGateway(), narrator: narratorAssets(), stageActive: () => true });
    const turns = [];
    const errors = [];
    s.on('error', (e) => errors.push(e.message));
    await s.start({ town, seed });
    await s.submit('Warrior');
    await s.submit('Bell Ward: Heavy Slash + Guard');
    const entries = () => catalog(s.state(), s.content, { offline: true });
    async function play(pred) {
        const e = entries().find((x) => !x.disabled && pred(x));
        if (!e) return null;
        const x = inputFor(e, s.state(), s.content, s.chat);
        const t0 = performance.now();
        const r = await s.submit(x.text, x.actionInput ? { actionInput: x.actionInput } : {});
        await s.idle();
        const ms = performance.now() - t0;
        const reply = s.chat.at(-1);
        turns.push({ id: e.id, action: r.action, ms, extraction: rec(reply)?.extraction || null, problems: validateState(s.state(), s.content) });
        return e;
    }
    const attackable = () => entries().some((e) => e.group === 'combat' && !e.disabled && e.play.selection.kind === 'attack');
    await play((e) => e.play?.selection?.kind === 'go' && /guild/i.test(e.label));
    await play((e) => e.id === 'guild:register');
    if (!entries().some((e) => e.id.startsWith('guild:accept'))) await play((e) => e.id === 'guild:board');
    const hunt = entries().find((e) => e.id.startsWith('guild:accept') && /hunt/i.test(e.label) && !e.disabled) || entries().find((e) => e.id.startsWith('guild:accept') && !e.disabled);
    await play((e) => e === hunt || e.id === hunt?.id);
    for (let i = 0; i < 6 && !entries().some((e) => e.group === 'hunt') && !attackable(); i++) if (!await play((e) => e.group === 'quest')) break;
    for (let i = 0; i < 5 && !attackable(); i++) if (!await play((e) => e.group === 'hunt')) break;
    for (let i = 0; i < 16 && (s.state().encounter || attackable()); i++) if (!await play((e) => e.group === 'combat' && e.play.selection.kind === 'attack')) break;
    for (let i = 0; i < 6 && !entries().some((e) => e.id.startsWith('guild:turnin')); i++) if (!await play((e) => e.group === 'quest' || (e.play?.selection?.kind === 'go' && /guild/i.test(e.label)))) break;
    await play((e) => e.id.startsWith('guild:turnin'));
    return { s, turns, errors };
}

for (const town of START_TOWNS) {
    test(`offline loop in ${town}: register, hunt, fight, turn in, with no model call`, async () => {
        const { s, turns, errors } = await offlineLoop(town);
        assert.deepEqual(errors, []);
        const ids = turns.map((t) => t.id);
        assert.ok(ids.includes('guild:register'), `registered (${ids.join(', ')})`);
        assert.ok(ids.some((x) => x.startsWith('guild:accept')), 'accepted a contract');
        assert.ok(ids.some((x) => x.startsWith('guild:turnin')), `turned it in (${ids.join(', ')})`);
        const done = contracts(s.state()).filter((q) => ['completed', 'done'].includes(q.status));
        assert.ok(done.length >= 1, 'a contract is settled');
        assert.ok(s.state().entities.pc.sheet.xp > 0 || s.state().entities.pc.sheet.level > 1, 'experience earned');
        // no model at all; every world reading applied and complete
        assert.ok(s.telemetry.every((t) => Object.keys(t.calls_by_role).length === 0 && t.calls === 0), 'zero model calls');
        for (const t of turns) if (t.extraction) {
            assert.equal(t.extraction.status, 'applied', `${t.id}: world reading applied`);
            assert.ok(!t.extraction.incomplete, `${t.id}: world reading complete`);
        }
        for (const t of turns) assert.deepEqual(t.problems, [], `${t.id}: valid state`);
        const ms = turns.map((t) => t.ms).sort((a, b) => a - b);
        assert.ok(ms[Math.floor(ms.length / 2)] < 150, `median turn ${ms[Math.floor(ms.length / 2)]} ms`);
        // the save loads to the same world
        const snap = s.snapshot();
        assert.equal(stateFingerprint(foldChat(snap.chat).state), snap.meta.fingerprint);
        const again = createSession({ content, gateway: offlineGateway(), narrator: narratorAssets() });
        const { warnings } = await again.load(JSON.parse(JSON.stringify(snap)));
        assert.deepEqual(warnings, []);
        assert.equal(stateFingerprint(again.state()), snap.meta.fingerprint);
    });
}

test('the catalog never lists an enabled action the engine refuses, and names a reason for every disabled one', async () => {
    const { s } = await offlineLoop('Glassmere', 7);
    const es = catalog(s.state(), s.content, { offline: true });
    assert.ok(es.length > 3);
    for (const e of es) if (e.disabled) assert.ok(e.reason, `${e.id}: a reason`);
    assert.ok(es.filter((e) => e.needsModel).every((e) => e.disabled), 'offline, free-text-only actions are disabled');
    const top = rank(es);
    assert.ok(top.length <= 7 && top.every((e, i) => i === 0 || !!top[i - 1].disabled <= !!e.disabled), 'enabled entries first');
    // typed text offline: a command naming an action plays it; a sentence that only shares a word with one does not
    const go = es.find((e) => !e.disabled && e.play?.selection?.kind === 'go');
    const walk = matchAction(`go back ${go.label.replace(/^(go|walk|head|travel)\s+/i, '')}`, es);
    assert.equal(walk?.entry?.play?.selection?.kind, 'go', `a walk for "${go.label}"`);
    assert.equal(walk.imperative, true);
    assert.equal(matchText('rest a while', es)?.id, 'rest:60');
    assert.equal(matchAction('rest a while', es).imperative, true);
    const chat = matchAction('I ask the guard about the road.', es);
    assert.ok(!chat?.imperative, 'a sentence is never played as a command');
    assert.equal(matchAction('sing a song', es), null);
});

test('a road danger offline: the world author casts the drawn beast, and the fight plays locally to its end', async () => {
    // walks between the places of the start towns until the PULSE draws a danger with a beast group (seeds in order;
    // the draw is deterministic, so the same seed finds the same road)
    let hit = null;
    for (let seed = 1; seed <= 6 && !hit; seed++) {
        const s = createSession({ content, gateway: offlineGateway(), narrator: narratorAssets(), stageActive: () => true });
        await s.start({ town: START_TOWNS[seed % START_TOWNS.length], seed });
        await s.submit('Warrior');
        await s.submit('Bell Ward: Heavy Slash + Guard');
        for (let i = 0; i < 14 && !hit; i++) {
            const gos = catalog(s.state(), s.content, { offline: true }).filter((e) => !e.disabled && e.play?.selection?.kind === 'go');
            if (!gos.length) break;
            const x = inputFor(gos[(seed * 7 + i * 3) % gos.length], s.state(), s.content, s.chat);
            await s.submit(x.text, { actionInput: x.actionInput });
            await s.idle();
            const g = s.state().last?.outcome?.auth?.pulse;
            if (g?.open && g.kind === 'danger' && g.encounter?.group?.anchor && !g.encounter.group.npc) hit = { s, seed };
        }
    }
    assert.ok(hit, 'a beast danger on some road within six seeds');
    const { s } = hit;
    const reply = s.chat.at(-1);
    assert.equal(rec(reply)?.extraction?.status, 'applied');
    const beast = s.state().scene.present.find((id) => id !== 'pc' && s.state().entities[id]?.kind !== 'npc');
    assert.ok(beast, 'the drawn beast is there');
    const { fitsDanger } = await import('../../src/v4/pulse_encounter.js');
    const group = s.state().last?.outcome?.auth?.pulse?.encounter?.group;
    assert.ok(fitsDanger(s.state(), { group }, s.state().entities[beast], new Set()), 'the cast is the drawn group (fitsDanger)');
    assert.match(reply.mes, /does not stay clear/);
    for (let k = 0; k < 16; k++) {
        const f = catalog(s.state(), s.content, { offline: true }).find((e) => !e.disabled && e.group === 'combat' && e.play?.selection?.kind === 'attack');
        if (!f) break;
        const x = inputFor(f, s.state(), s.content, s.chat);
        await s.submit(x.text, { actionInput: x.actionInput });
        await s.idle();
        if (!s.state().encounter && s.state().entities[beast]?.status !== 'alive') break;
    }
    assert.equal(s.state().encounter, null, 'the fight ended');
    assert.equal(s.telemetry.reduce((n, t) => n + Object.keys(t.calls_by_role || {}).length, 0), 0, 'no model call');
    assert.deepEqual(validateState(s.state(), s.content), []);
});

test('typed commands offline: the verb names the kind of action, never a word of a title', () => {
    const E = [
        { id: 'guild:accept:q1', label: "Accept · Recover a surveyor's brass compass", detail: 'Novice · 200 gold', play: {} },
        { id: 'rest:60', label: 'Rest for an hour', play: {} },
        { id: 'go:go:loc.g.guild_hall:', label: "Go to Adventurers' Guild hall, Glassmere", detail: '5 min', play: {} },
        { id: 'go:go:loc.g:', label: 'Go to Glassmere', play: {} },
        { id: 'fight:skill:warrior.heavy_slash:mon.x', label: 'Heavy Slash · Lantern Mouse', play: {} },
        { id: 'fight:skill:warrior.basic_attack:mon.x', label: 'Basic Attack · Lantern Mouse', play: {} },
        { id: 'hunt:q', label: 'Search for lantern mouse signs', play: {} },
        { id: 'guild:turnin:q', label: 'Turn in · Lantern Mouse Hunt', play: {} },
        { id: 'guild:board', label: 'Read the board', play: {} },
        { id: 'talk:npc.x', label: 'Talk to the clerk', disabled: true, play: {} },
    ];
    const cases = {
        'rest a while': ['rest:60', true], 'go back to the guild hall': ['go:go:loc.g.guild_hall:', true], 'walk to glassmere': ['go:go:loc.g:', true],
        'attack the mouse': ['fight:skill:warrior.basic_attack:mon.x', true], 'heavy slash': ['fight:skill:warrior.heavy_slash:mon.x', true],
        'hunt for lantern mice': ['hunt:q', true], 'turn in the contract': ['guild:turnin:q', true], 'read the board': ['guild:board', true],
        'recover the compass': ['guild:accept:q1', false], 'glassmere': ['go:go:loc.g:', false],
    };
    for (const [text, [id, imperative]] of Object.entries(cases)) {
        const m = matchAction(text, E);
        assert.equal(m?.entry?.id, id, text);
        assert.equal(m.imperative, imperative, `${text}: imperative`);
    }
    for (const text of ['I ask the guard about the road.', 'sing a song', 'talk to the clerk']) assert.ok(!matchAction(text, E)?.imperative, text);
});

test('a drawn population is cast offline only where the world takes the beast over into exactly that population', async () => {
    const { dangerGroup } = await import('../../src/session/offline.js');
    const { populationsOf } = await import('../../src/v4/population.js');
    const s = createSession({ content, gateway: offlineGateway(), narrator: narratorAssets(), stageActive: () => true });
    await s.start({ town: 'Glassmere', seed: 5 });
    await s.submit('Warrior');
    await s.submit('Bell Ward: Heavy Slash + Guard');
    // out to the countryside (a place with populations of its own)
    for (let i = 0; i < 4 && !populationsOf(s.state(), s.state().scene.at).length; i++) {
        const go = catalog(s.state(), s.content, { offline: true }).find((e) => !e.disabled && e.play?.selection?.kind === 'go' && /countryside|umland/i.test(`${e.label} ${e.play.selection.to}`));
        if (!go) break;
        const x = inputFor(go, s.state(), s.content, s.chat);
        await s.submit(x.text, { actionInput: x.actionInput });
        await s.idle();
    }
    const st = structuredClone(s.state());
    const pop = populationsOf(st, st.scene.at)[0];
    assert.ok(pop, `a population at ${st.scene.at}`);
    const open = (group) => { st.last = { ...(st.last || {}), outcome: { ...(st.last?.outcome || {}), auth: { pulse: { open: true, kind: 'danger', halt: true, encounter: { group } } } } }; return dangerGroup(st, s.content); };
    const here = { count: 1, anchor: pop.anchor || pop.profile?.anchor || 'rat', species: pop.species, population: pop.key };
    assert.ok(open(here), 'the population of this place is cast');
    assert.equal(open({ ...here, population: 'loc.somewhere_else.banks#water shade' }), null, 'a population of another area is not');
    assert.ok(open({ count: 2, anchor: 'boar', anonymous: true }), 'an anonymous body plan is');
    assert.equal(open({ count: 2, npc: 'bandit' }), null, 'people are not cast offline');
});

test('offline, a road danger of people halts the walk and the chronicle claims nobody it did not cast', async () => {
    let hit = null;
    for (let seed = 1; seed <= 8 && !hit; seed++) {
        const s = createSession({ content, gateway: offlineGateway(), narrator: narratorAssets(), stageActive: () => true });
        await s.start({ town: START_TOWNS[seed % START_TOWNS.length], seed });
        await s.submit('Warrior');
        await s.submit('Bell Ward: Heavy Slash + Guard');
        for (let i = 0; i < 14 && !hit; i++) {
            const gos = catalog(s.state(), s.content, { offline: true }).filter((e) => !e.disabled && e.play?.selection?.kind === 'go');
            if (!gos.length) break;
            const x = inputFor(gos[(seed * 7 + i * 3) % gos.length], s.state(), s.content, s.chat);
            await s.submit(x.text, { actionInput: x.actionInput });
            await s.idle();
            const g = s.state().last?.outcome?.auth?.pulse;
            if (g?.open && g.kind === 'danger' && g.encounter?.group?.npc) hit = { s, to: x.actionInput.selection.to };
        }
    }
    assert.ok(hit, 'a danger of people on some road within eight seeds');
    const { s, to } = hit;
    const reply = s.chat.at(-1).mes;
    assert.doesNotMatch(reply, /hostile/i, 'no hostile is claimed');
    assert.match(reply, /nobody is in sight/);
    assert.notEqual(s.state().scene.at, to, 'the walk was halted');
    assert.deepEqual(s.state().scene.present.filter((id) => id !== 'pc' && s.state().entities[id]?.kind === 'npc' && s.state().entities[id]?.template === 'bandit'), []);
});
