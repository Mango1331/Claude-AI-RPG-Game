// N10-01 (ENT-443; main: recherche/AVERETH_N10_JAGDSUCHE_UND_PER.md): an ordinary hunt for monsters or animals outside a
// Dungeon is no check any more (Core #7 Check Gate: no roll for obvious or simple actions). User27 on N9 needed seven PER
// search rolls for a level-1 wolf hunt and met no wolf despite a success; following tracks it had seen asked for more rolls.
// Now: he hunts in his hunting ground and finds; the narrator decides the find, a track or the encounter; a hunt that goes on
// (tracks followed, his earlier hunt there) reaches the animal itself. The engine keeps the animal's identity, values,
// presence, the fight, the count and the reward. Checks stay for what is truly hidden (secret ways, hidden traps and things),
// and in a true Dungeon (its foes are the engine's). Played over the full data path on User26's recording (ditch serpents).
// "until 62ab7868" marks a case red on N9.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { content, playTurn, EXTRACT } from '../helpers/movement_chain.js';
import { foldChat, rec } from '../../src/host.js';
import { availableActions } from '../../src/action_input.js';
import { defeatTally } from '../../src/v4/guild.js';
import { huntSearch, searchSought, besidesSought } from '../../src/v4/pulse.js';
import { trueDungeonOf } from '../../src/v4/dungeon.js';
import { areaChat } from '../helpers/area_model.js';
import { loadProductContent, ROOT } from '../helpers.js';
import { Chat4 } from './harness.js';
import { say, linesOf } from './patch8_lib.js';

const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user26_286_originals.json.gz', import.meta.url))));
const VERGE = 'loc.ashbridge.verge';
const CULVERT = 'loc.ashbridge.verge.culvert_where_the_ditch_deepens';
const HUNT = 'quest.thin_the_ditch_serpents_by_the_verge';
// the verge before M17: the contract taken, nothing hunted or searched yet; F25: after M24 (serpent A dead, a search done)
const START = areaChat(F.chat, (c) => foldChat(c), 17).slice(0, 17);
const F25 = areaChat(F.chat, (c) => foldChat(c), 25).slice(0, 25);
// START without the drag marks the story had shown at the verge (its open sign thread): no evidence of the serpents yet
const COLD = structuredClone(START);
for (const m of COLD) { const r = rec(m); if (r?.events) r.events = r.events.filter((e) => !(e.t === 'thread.set' && e.d?.thread?.id === 'thread.t8.1')); }
const state = (chat) => foldChat(chat).state;
const outcome = (t) => rec(t.chat[t.u]).events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
const actions = (t) => outcome(t).actions.join('\n');
const checks = (t) => rec(t.chat[t.u]).events.filter((e) => e.t === 'check.recorded').map((e) => e.d);
const serpents = (s) => Object.values(s.entities).filter((e) => e.kind === 'creature' && /serpent/.test(e.species || '') && e.status !== 'dead');
const plan = (...commands) => JSON.stringify({ commands: commands.map((c, i) => ({ seq: i + 1, ...(c.type === 'activity' ? { minutes: null, until: null } : {}), ...c })) });
const search = (what, quote) => ({ type: 'activity', kind: 'search', what, quote });
const report = (minutes, deltas = []) => ({ expected: { 1: { minutes, done: true } }, deltas: [...(minutes ? [{ seq: 1, type: 'time', during: 'scene', evidence: 'He searches the bank', minutes }] : []), ...deltas] });
/** For one test: every moderate check (a search) succeeds or fails. */
async function scores(moderate, fn) {
    const was = content.rules.checks.difficulty_scores.moderate;
    content.rules.checks.difficulty_scores.moderate = moderate;
    try { return await fn(); } finally { content.rules.checks.difficulty_scores.moderate = was; }
}
const NEVER = 1e9;
const SURE = 0.0001;
const TRACKS = 'Mud churned at the water\'s edge, a wide wet drag mark leading off along the ditch towards the culvert.';
const snare = { seq: 1, type: 'feature', feature: 'old wire snare in the reeds', name: 'old wire snare in the reeds', kind: 'hazard', hidden: true, status: null, trigger: 'touch', stat: 'AGI', difficulty: null, harm: null };

test('N10-01 an ordinary hunt search rolls nothing, even where every check would fail: the narrator is told to show the quarry or clear tracks to it, the population is sought (until 62ab7868)', async () => {
    const t = await scores(NEVER, () => playTurn(COLD, '*i search the verge for ditch serpents*', `He searches the bank. ${TRACKS}`,
        { plan: [{ purpose: 'plan', content: plan(search('ditch serpents', 'i search the verge for ditch serpents')) }], extract: [EXTRACT(report(10))] }));
    const line = actions(t);
    assert.doesNotMatch(line, /SEARCH CHECK|PER \d+ vs|FAILURE/);
    // User30 .289 (C30-12/19; user decision: shorter routine hunts): the successful hunt reaches the animal (or its group) in
    // this telling; the tracks that lead him there are part of it, never its end (until .289 "or fresh, clear tracks")
    assert.match(line, /HUNT — an ordinary hunt, no roll → SUCCESS — he finds ditch serpent here: show the animal itself \(or its group, as such animals live here\) in sight and in reach; the tracks or signs that lead him to it are part of this telling, never its end/);
    const [c] = checks(t);
    assert.deepEqual([c.hunt, c.stat, c.roll, c.success, c.search], [true, null, null, true, true], 'one search record, no roll');
    assert.match(outcome(t).auth?.pulse ? JSON.stringify(outcome(t).auth.pulse.sought || []) : JSON.stringify(rec(t.chat[t.u]).events.filter((e) => e.t === 'outcome.recorded').map((e) => e.d.outcome.auth?.pulse?.sought)), /ditch serpent/, 'he seeks the population');
    assert.equal(state(t.chat).encounter, null, 'no fight by itself');
    // the player's panel shows no failed or passed "Probe" for it
    assert.doesNotMatch(JSON.stringify(t.chat[t.u].extra || {}), /Probe (success|failure): ditch serpents/);
});

test('N10-01 the encounter the narrator establishes for the hunt is taken over: the serpent is present and targetable, no fight starts by itself, and nothing is counted before a kill', async () => {
    const animal = { seq: 2, type: 'creature.new', life:'alive', ref: 'mon.ditch_serpent_new', species: 'ditch serpent', across: 'a mud-brown serpent coiled on the bank', anchor: 'serpent', desc: ['mud-brown, coiled on the bank'], count: 1, present: true, band: 'MEDIUM', stronger: false, threat: null, life_stage: 'adult', scene: VERGE };
    const t = await scores(NEVER, () => playTurn(COLD, '*i search the verge for ditch serpents*', 'He searches the bank. A mud-brown serpent lies coiled on the bank ahead.',
        { plan: [{ purpose: 'plan', content: plan(search('ditch serpents', 'i search the verge for ditch serpents')) }], extract: [EXTRACT(report(10, [animal]))] }));
    const s = state(t.chat);
    const [b] = serpents(s);
    assert.ok(b && s.scene.present.includes(b.id), 'the story\'s serpent is there');
    assert.ok(availableActions(s, content).targets.some((x) => x.id === b.id || x.target === b.id || /Ditch Serpent/.test(x.label)));
    assert.equal(s.encounter, null);
    assert.equal(defeatTally(s, content, s.quests[HUNT])[0].done, 0, 'nothing counted before a kill');
});

// ADAPTED N10.1 (ENT-446): following tracks without naming the kind is no engine hunt any more (the N10 keyword list for
// tracks is gone): no roll, and the narrator decides where they lead; the serpent the story shows there is the engine's
// creature from then on (identity, values, presence), one serpent, no fight by itself
test('N10-01 following the visible tracks needs no detection check: the narrator tells where they lead, the serpent it shows there is taken over as one creature, no fight opens (until 62ab7868)', async () => {
    const t1 = await scores(NEVER, () => playTurn(COLD, '*i search the verge for ditch serpents*', `He searches the bank. ${TRACKS}`,
        { plan: [{ purpose: 'plan', content: plan(search('ditch serpents', 'i search the verge for ditch serpents')) }], extract: [EXTRACT(report(10))] }));
    assert.deepEqual(serpents(state(t1.chat)), []);
    assert.match(actions(t1), /no roll → SUCCESS — he finds ditch serpent here/);
    // the player follows the tracks he was shown: words without the kind, as a go that searches (the planner's form)
    const follow = plan({ type: 'go', to: null, relation: 'search', quote: 'i follow the tracks' });
    const animal = { seq: 1, type: 'creature.new', life:'alive', ref: 'mon.ditch_serpent_new', species: 'ditch serpent', across: 'a mud-brown serpent at the end of the drag mark', anchor: 'serpent', desc: ['mud-brown, at the end of the drag mark'], count: 1, present: true, band: 'MEDIUM', stronger: false, threat: null, life_stage: 'adult', scene: VERGE };
    const t2 = await scores(NEVER, () => playTurn(t1.chat, '*i follow the tracks*', 'He follows the drag mark along the ditch; at its end a mud-brown serpent lies in the mud.',
        { plan: [{ purpose: 'plan', content: follow }], extract: [EXTRACT({ expected: { 1: { arrived: true, at: null, with: null } }, deltas: [{ seq: 1, type: 'time', during: 'scene', evidence: 'He follows the drag mark', minutes: 10 }, animal] })] }));
    const line = actions(t2);
    assert.doesNotMatch(line, /SEARCH CHECK|PER \d+ vs|FAILURE/);
    assert.match(line, /no roll/);
    assert.deepEqual(checks(t2).map((c) => c.roll ?? null), checks(t2).map(() => null), 'no die anywhere');
    const s = state(t2.chat);
    const found = serpents(s);
    assert.equal(found.length, 1, 'one serpent, the one the story showed');
    assert.ok(s.scene.present.includes(found[0].id));
    assert.ok(found[0].profile?.max_hp > 0 && found[0].habitat === 'loc.ashbridge.umland', 'the engine\'s creature of the area, with its values');
    assert.equal(s.encounter, null, 'finding it is no attack');
});

test('N10-01 a hunt that goes on after a successful discovery reaches the animal at once, never one more interchangeable trail (until 62ab7868)', async () => {
    const t1 = await playTurn(COLD, '*i search the verge for ditch serpent tracks*', `He searches the bank. ${TRACKS}`,
        { plan: [{ purpose: 'plan', content: plan(search('ditch serpent tracks', 'i search the verge for ditch serpent tracks')) }], extract: [EXTRACT(report(10))] });
    assert.match(actions(t1), /no roll/);
    const t2 = await scores(NEVER, () => playTurn(t1.chat, '*i keep looking for ditch serpent tracks*', 'He keeps to the bank.',
        { plan: [{ purpose: 'plan', content: plan(search('ditch serpent tracks', 'i keep looking for ditch serpent tracks')) }], extract: [EXTRACT(report(10))] }));
    assert.doesNotMatch(actions(t2), /SEARCHED ALREADY|fresh trail|FAILURE/);
    assert.match(actions(t2), /the quarry is in sight here/);
    assert.equal(serpents(state(t2.chat)).length, 1);
});

test('N10-01 several animals of one hunt: after each kill the hunt goes on without a roll, and the contract counts each serpent once (until 62ab7868 for the rolls)', async () => {
    // F25: serpent A dead (1 of 3), the archived M24 search done; the hunt goes on
    let chat = F25;
    for (const expect of [2, 3]) {
        const t = await scores(NEVER, () => playTurn(chat, '*i continue looking for more*', 'He keeps searching the bank.',
            { plan: [{ purpose: 'plan', content: plan(search('more ditch serpents along the ditch', 'i continue looking for more')) }], extract: [EXTRACT(report(10))] }));
        assert.match(actions(t), /no roll → SUCCESS — the quarry is in sight here/);
        const [one] = serpents(state(t.chat));
        assert.ok(one);
        chat = t.chat;
        for (let k = 0; k < 12 && state(chat).entities[one.id].status !== 'dead'; k++) {
            const s = state(chat);
            const text = `Basic Attack → ${one.id}`;
            const player = { name: 'You', is_user: true, is_system: false, send_date: '', mes: text, extra: { avereth_action_input: { v: 1, id: `a${chat.length}`, revision: 1, origin: F.chat[19].extra.avereth_action_input?.origin || {}, base_revision: 'x', encounter: s.encounter?.id || null, mode: 'hud_roleplay', selection: { id: `s${chat.length}`, kind: 'attack', skill: 'mage.basic_attack', approach: false, target: one.id }, text, label: text } } };
            chat = (await playTurn(chat, player, 'Frost and stone; the serpent writhes.', { plan: [], extract: [EXTRACT({ expected: {}, deltas: [] })] })).chat;
        }
        const s = state(chat);
        assert.equal(s.entities[one.id].status, 'dead');
        assert.equal(defeatTally(s, content, s.quests[HUNT])[0].done, expect, 'counted once');
    }
});

test('N10-01 checks stay for what is truly hidden: a search for a hidden trap rolls PER and can fail; a combined search keeps the roll of the hidden thing it names, and the hunt in it is found regardless (until 62ab7868)', async () => {
    const t0 = await playTurn(F25, '*i look around*', 'Reeds, mud and the culvert; he does not see the old wire snare in the reeds.', { plan: [{ purpose: 'plan', content: JSON.stringify({ commands: [] }) }], extract: [EXTRACT({ expected: {}, deltas: [snare] })] });
    const wire = Object.values(state(t0.chat).features || {}).find((f) => /snare/.test(f.name));
    // the trap search: PER roll, a failure finds nothing
    const trap = await scores(NEVER, () => playTurn(t0.chat, '*i search the reeds for traps*', 'He searches the reeds.', { plan: [{ purpose: 'plan', content: plan(search('the reeds for traps', 'i search the reeds for traps')) }], extract: [EXTRACT(report(10))] }));
    // ADAPTED N10.1 (ENT-446): the roll is named for what is hidden here, its failure is NOT FOUND
    assert.match(actions(trap), /SEARCH CHECK for what is hidden here \(PER \d+ vs \d+\).*→ NOT FOUND — nothing hidden is found this way/);
    assert.deepEqual([checks(trap)[0].stat, checks(trap)[0].hidden_success], ['PER', false]);
    assert.equal(state(trap.chat).features[wire.id].hidden, true);
    // the combined search, its roll failing: the snare stays hidden, the hunt still reaches its serpent
    const both = await scores(NEVER, () => playTurn(t0.chat, '*i search for the ditch serpents and the old snare*', 'He searches the reeds.', { plan: [{ purpose: 'plan', content: plan(search('the ditch serpents and the old snare', 'i search for the ditch serpents and the old snare')) }], extract: [EXTRACT(report(10))] }));
    assert.match(actions(both), /SEARCH CHECK for snare \(PER \d+ vs \d+\)/);
    assert.match(actions(both), /NOT FOUND — snare/);
    assert.equal(state(both.chat).features[wire.id].hidden, true);
    const [c] = checks(both);
    assert.deepEqual([c.hunt, c.success, c.hidden_success, c.stat], [true, true, false, 'PER']);
    // with the roll passing it finds the snare (the hunt's own line then gives way to the find)
    const sure = await scores(SURE, () => playTurn(t0.chat, '*i search for the ditch serpents and the old snare*', 'He searches the reeds.', { plan: [{ purpose: 'plan', content: plan(search('the ditch serpents and the old snare', 'i search for the ditch serpents and the old snare')) }], extract: [EXTRACT(report(10))] }));
    assert.match(actions(sure), /SUCCESS — he finds old wire snare/);
    // a hunt whose other words name nothing hidden there rolls nothing
    const s = state(t0.chat);
    // ADAPTED N10.1 (ENT-446): no keyword list filters "tracks" out of a hunt's other words; they name nothing hidden there,
    // so the hunt rolls nothing all the same (hiddenAtStake)
    assert.deepEqual(besidesSought(s, content, 'the ditch serpent tracks', CULVERT), ['tracks'], 'a word besides the kind, naming nothing hidden');
    const tracks = await scores(NEVER, () => playTurn(t0.chat, '*i search for ditch serpent tracks*', 'He searches the reeds.', { plan: [{ purpose: 'plan', content: plan(search('ditch serpent tracks', 'i search for ditch serpent tracks')) }], extract: [EXTRACT(report(10))] }));
    assert.doesNotMatch(actions(tracks), /SEARCH CHECK|PER \d+ vs|NOT FOUND/);
    assert.equal(state(tracks.chat).features[wire.id].hidden, true, 'a hunt finds no hidden thing it does not name');
    // ADAPTED N10.1 (ENT-446): no keyword list makes bare "tracks" a hunt any more; they are the narrator's
    assert.deepEqual(searchSought(s, content, 'the tracks', CULVERT), [], 'bare tracks are no engine hunt');
    assert.deepEqual(searchSought(s, content, 'the culvert for anything hidden', CULVERT), [], 'a search for hidden things is no hunt');
});

// ADAPTED N10.1 (ENT-446): in a true Dungeon a search for its foes is no roll either, and brings no foe (the LEVEL line, the
// engine's population); a search for a secret passage rolls PER only where a hidden way truly is (until then: no roll)
async function catacombs(hidden = false) {
    const product = await loadProductContent();
    const fx = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/v4/live_1022c.json'), 'utf8'));
    const g = new Chat4(product);
    g.chat = fx.messages.slice(0, 31).map((m) => structuredClone(m));
    const ask = g.llm;
    g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    const at = g.state().scene.at;
    if (hidden) {
        const m = g.chat.findLast((x) => x.extra?.avereth?.events);
        m.extra.avereth.events.splice(-1, 0, { t: 'link.set', d: { link: { id: 'link.n101', a: at, b: 'loc.old_crown_catacombs.old_crown_catacombs_level_1_burial_gallery', name: 'loose slab behind the bier', both: true, hidden: true, feature: null, dir: null, found: null, how: 'seen', by: 'reply' } } });
    }
    return { g, product, at };
}
test('N10-01 a secret passage search still rolls, and a true Dungeon keeps its rule: a search there for its foes rolls nothing and brings no foe', async () => {
    const { g, product, at } = await catacombs();
    const s0 = g.state();
    assert.ok(trueDungeonOf(s0, at), 'in the catacombs');
    assert.equal(huntSearch(s0, product, at, 'skeletons'), false, 'no hunt inside a true Dungeon');
    const foes = Object.values(s0.entities).filter((e) => e.kind === 'creature').length;
    await say(g, '*I search the gallery for skeletons and for any hidden passage*', { type: 'activity', kind: 'search', what: 'skeletons and any hidden passage', quote: 'I search the gallery for skeletons and for any hidden passage' });
    const lines = linesOf(g);
    assert.doesNotMatch(lines, /SEARCH CHECK|PER \d+ vs/, 'nothing hidden here: no roll');
    assert.match(lines, /SEARCH — an ordinary search, no roll → OPEN[^\n]*it brings no foe/);
    assert.equal(Object.values(g.state().entities).filter((e) => e.kind === 'creature').length, foes, 'the search adds no foe');
    // a true hidden way there: the search for it rolls PER (the hidden thing at stake)
    for (const [score, found] of [[NEVER, false], [SURE, true]]) {
        const h = await catacombs(true);
        assert.ok(h.g.state().links['link.n101']?.hidden, 'the hidden way is there');
        await scores(score, () => say(h.g, '*I search the chamber for a hidden passage*', { type: 'activity', kind: 'search', what: 'a hidden passage', quote: 'I search the chamber for a hidden passage' }));
        const l = linesOf(h.g);
        assert.match(l, /SEARCH CHECK for what is hidden here \(PER \d+ vs [\d.e+]+\)/);
        assert.match(l, found ? /SUCCESS — he finds loose slab behind the bier/ : /NOT FOUND — nothing hidden is found this way/);
    }
});

import { huntSearchChoice } from '../../src/v4/quarry.js';
import { actionPrefix, validateActionSelection } from '../../src/action_input.js';
import { naturalText } from '../../src/action_text.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
test('U37 · the hunt shortcut uses the search handler, names a real target and consumes time only once', async () => {
    const chat=structuredClone(F25);
    const s=state(chat);
    const selection={id:'hunt',...huntSearchChoice(s,content,s.quests[HUNT])};
    assert.equal(selection.kind,'hunt.search');
    assert.equal(validateActionSelection({...selection,species:'dragon'},s,content).ok,false);
    const input={selection,mode:'hud_roleplay',generated:true,base_revision:actionPrefix(chat),text:naturalText(selection,s,content)};
    chat.push({is_user:true,mes:input.text,extra:{avereth_action_input:input}});
    const run=()=>prepareGenerationAsync(chat,content,{settings:{combatNarration:'adaptive'},llm:async()=>assert.fail('unexpected planner')});
    const result=await run();
    const st=state(chat);
    assert.equal(result.action,'panels');
    assert.equal(st.clock.minute-s.clock.minute,10);
    assert.ok(availableActions(st,content).targets.some(t=>serpents(st).some(e=>e.id===t.id)));
    assert.deepEqual(defeatTally(st,content,st.quests[HUNT]),defeatTally(s,content,s.quests[HUNT]));
    chat.at(-1).is_system=true;
    assert.equal((await run()).action,'abort');
    assert.deepEqual(state(chat),st);
});
