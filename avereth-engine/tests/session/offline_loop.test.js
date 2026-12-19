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
