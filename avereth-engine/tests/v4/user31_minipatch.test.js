// User31 .289 Mini-Patch (testrun_10b/user-20261214-061727-289, main; GPT reviews 01/02).
// GPT-U31-01: Arcane Wave at wild boars the story had marked no foe (M148 entity.updated threat false; M184 two of the
// sounder found again, MEDIUM, unaware): the HUD said "Kein erreichbares Angriffsband" (action_input.js actionBands took
// only hostile targets), and the same wave aimed by its target struck the one boar alone, as a neutral bystander: no XP
// for the kill (engine.js opened area fights at no-foes on their neutral side). Flame Lance at the same boar opened an
// ordinary fight. User decision: a deliberate area attack at peaceful, not yet hostile creatures is possible; allies,
// neutral persons and collateral rules (.148) stay as they are; no range or balance change.
// The sounder is rebuilt on the User30 campaign (tests/v4/fixtures/user30_288.json.gz, M111/M112: four boars of the
// orchard's population, as user30_ap4_hunt_groups.test.js); the User31 originals are not in the repository.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { Chat4 } from './harness.js';
import { say } from './patch8_lib.js';
import { rec, foldChat } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { playerTurn } from '../../src/engine.js';
import { scaleCreature } from '../../src/npcgen.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs';
import { actionBands, validateActionSelection, availableActions, actionPrefix } from '../../src/action_input.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { bystanderEvents } from '../../src/v4/settlement.js';
import { validateState } from '../../src/validate.js';
import * as SH from '../../src/v4/scene_handles.js';

const content = await loadProductContent();
const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user30_288.json.gz', import.meta.url)))).chat;
const BOARS = [1, 2, 3, 4].map((i) => `mon.crehollowbrook_sounder_${i}`);
const WAVE = 'mage.arcane_wave';
const noModel = async () => { throw new Error('no model'); };

/** The sounder of M112 rebuilt on this build (four boars of the orchard population, one group). */
async function sounder() {
    const g = new Chat4(content, { planner: true });
    g.chat = chat.slice(0, 111).map((m) => structuredClone(m));
    const ask = g.llm;
    g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    const text = chat[111].mes;
    const plan = rec(chat[111]).events.find((e) => e.t === 'cmd.interpreted')?.d.commands || [];
    await say(g, text, ...plan.map(({ seq, ...c }) => ({ ...c, quote: c.quote && text.includes(c.quote) ? c.quote : text.replace(/^\*|\*$/g, '') })));
    await g.reply(chat[112].mes, toJsonLines(JSON.stringify(rec(chat[112]).extraction.raw)));
    return g;
}
/** As User31 M148/M184: the story marks them no foe (the M148 event), they stand at `bands`, unaware of him. */
const quiet = (ids, bands) => ids.flatMap((id, i) => [
    { t: 'entity.updated', d: { id, set: { threat: false } } },
    { t: 'scene.position', d: { id, band: bands[i] ?? bands[0], cover: 'none' } },
    { t: 'scene.awareness', d: { id, level: 'unaware' } },
]);
const apply = (s, events) => { for (const e of events) applyEvent(s, e); return s; };
const horse = (s, band) => [
    { t: 'entity.created', d: { entity: { id: 'mon.packhorse', kind: 'creature', name: null, species: 'packhorse', anchor: 'horse', descriptors: ['tethered packhorse'], status: 'alive', threat: false, habitat: s.entities[BOARS[0]].habitat, location: s.scene.location, at: s.scene.at, created: { turn: s.turn, minute: s.clock.minute }, source: { kind: 'engine', why: 'test' }, card: {}, profile: scaleCreature(content.anchors.get('horse'), 1, 'normal', content) } } },
    { t: 'scene.entered', d: { id: 'mon.packhorse', band } },
];
const sel = (more = {}) => ({ id: 'w1', kind: 'attack', skill: WAVE, approach: false, ...more });
const wave = (s, target, more = {}) => playerTurn(s, content, 'I cast Arcane Wave.', { c: true, intent: { kind: 'attack', skill: WAVE, target, target_how: 'hud', move: null, move_target: null, ...more } });
const struck = (r) => (r.outcome.records || []).filter((x) => x.actor === 'pc' && x.kind === 'attack').flatMap((x) => x.strikes.map((k) => k.target)).sort();
const sides = (r) => Object.fromEntries(Object.values(r.events.find((e) => e.t === 'encounter.started')?.d.encounter.combatants || {}).filter((c) => c.id !== 'pc').map((c) => [c.id, c.side]));

test('GPT-U31-01 (M184): Arcane Wave at the boars he hunts, no foes yet – the HUD offers their band; preview, strikes and the fight agree', async () => {
    const g = await sounder();
    const s = apply(g.state(), quiet(BOARS, ['MEDIUM']));
    assert.ok(BOARS.every((id) => SH.sideOf(s, id) === 'neutral'), 'no foes: the M148 marking holds');
    const rows = actionBands(sel(), s, content);
    assert.deepEqual(rows.map((r) => r.band), ['MEDIUM'], 'until the fix: [] ("Kein erreichbares Angriffsband")');
    assert.deepEqual(rows[0].targets.slice().sort(), BOARS, 'the preview names the four boars of the band');
    // his band choice as the HUD sends it: preview and booking strike the same boars, all of them his foes
    const v = validateActionSelection(sel({ target: rows[0].target, band: 'MEDIUM', aim: 'band' }), s, content);
    assert.ok(v.ok);
    assert.deepEqual(v.preview.targets.slice().sort(), BOARS);
    const r = wave(s, rows[0].target, { expected_band: 'MEDIUM' });
    assert.equal(r.outcome.illegal ?? null, null);
    assert.deepEqual(struck(r), BOARS, 'until the fix: the target alone');
    assert.deepEqual(Object.values(sides(r)), ['hostile', 'hostile', 'hostile', 'hostile'], 'until the fix: neutral (no XP for a kill)');
    assert.ok(Object.values(r.state.encounter?.combatants || {}).filter((c) => c.id !== 'pc').every((c) => typeof c.fixed.defeat_xp === 'number'));
    assert.equal(s.entities.pc.sheet.mp - r.state.entities.pc.sheet.mp, 14, 'the cost as before');
    assert.deepEqual(validateState(r.state, content), []);
});

test('GPT-U31-01: the same through the chat (HUD selection of the band), and the saved chat reloads to the same state', async () => {
    const g = await sounder();
    rec(g.chat.at(-1)).events.push(...quiet(BOARS.slice(1, 3), ['MEDIUM']), ...quiet([BOARS[0], BOARS[3]], ['LONG']));
    const s = g.state();
    const rows = actionBands(sel(), s, content);
    // M184 shape: two of the sounder within reach (MEDIUM), the others beyond (LONG, out of Arcane Wave's reach)
    assert.deepEqual(rows.map((r) => [r.band, r.targets.slice().sort()]), [['MEDIUM', BOARS.slice(1, 3)]]);
    const text = '*I cast Arcane Wave at the boars*';
    const value = { v: 1, id: 'input-1', revision: 1, origin: { avatar: 'test', file: 'test' }, base_revision: actionPrefix(g.chat), encounter: null, mode: 'hud_roleplay', selection: sel({ target: rows[0].target, band: 'MEDIUM', aim: 'band' }), text };
    g.chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: value } });
    await prepareGenerationAsync(g.chat, content, { type: 'normal', settings: { planner: true }, llm: noModel });
    const u = rec(g.chat.at(-1));
    assert.equal(u.action_error, undefined);
    const o = u.events.findLast((e) => e.t === 'outcome.recorded').d.outcome;
    assert.deepEqual(o.records.filter((x) => x.actor === 'pc' && x.kind === 'attack').flatMap((x) => x.strikes.map((k) => k.target)).sort(), BOARS.slice(1, 3));
    assert.deepEqual(foldChat(JSON.parse(JSON.stringify(g.chat))).state, g.state(), 'reload gives the same state');
});

test('GPT-U31-01 counter-probes: aimed at a foe the quarry beside it is spared (.148); a packhorse and a person are never quarry; Flame Lance and the free band choice unchanged', async () => {
    const g = await sounder();
    const base = apply(g.state(), quiet(BOARS, ['MEDIUM']));
    // a packhorse of no population and a person standing by, in the same band: never struck, never a band of their own
    const mixed = apply(structuredClone(base), horse(base, 'MEDIUM'));
    const person = bystanderEvents(mixed, content, { ref: 'farmhand' });
    person.events.find((e) => e.t === 'scene.entered').d.band = 'MEDIUM';
    apply(mixed, person.events);
    const farmhand = person.events.find((e) => e.t === 'entity.created').d.entity.id;
    assert.ok(!SH.quarryOf(mixed, 'mon.packhorse') && !SH.quarryOf(mixed, farmhand));
    const t = availableActions(mixed, content).targets;
    assert.ok(t.filter((x) => x.quarry).map((x) => x.id).sort().join() === BOARS.join());
    const r = wave(mixed, BOARS[0], { expected_band: 'MEDIUM' });
    assert.deepEqual(struck(r), BOARS, 'the boars, not the packhorse or the farmhand');
    assert.ok(!r.state.encounter?.combatants?.['mon.packhorse'] && !r.state.encounter?.combatants?.[farmhand]);
    // only the packhorse there (no quarry): no band, as before
    const alone = apply(structuredClone(g.state()), horse(base, 'MEDIUM'));
    for (const id of BOARS) applyEvent(alone, { t: 'scene.left', d: { id } });
    assert.deepEqual(actionBands(sel(), alone, content), []);
    // a packhorse struck on purpose still only backs away (c667 G) – no foe of his made by the aim
    assert.equal(SH.aimedSide(alone, 'mon.packhorse', 'mon.packhorse'), 'neutral');
    // a foe in the band: the band is aimed at the foe; the peaceful boars beside it are spared, as since .148
    const foe = structuredClone(base);
    applyEvent(foe, { t: 'entity.updated', d: { id: BOARS[3], set: { threat: true } } });
    assert.equal(SH.sideOf(foe, BOARS[3]), 'hostile');
    const rows = actionBands(sel(), foe, content);
    assert.deepEqual([rows[0].band,rows[0].target,rows[0].targets],['MEDIUM',BOARS[3],[BOARS[3]]]);
    assert.equal(rows.length,2,'a deliberate hunt is a separate choice even on the same band');
    assert.deepEqual(rows[1].targets.sort(),BOARS);
    assert.deepEqual(struck(wave(foe, BOARS[3], { expected_band: 'MEDIUM' })), [BOARS[3]]);
    // quarry in another band is not in this one
    const apart = apply(structuredClone(g.state()), quiet(BOARS, ['MEDIUM', 'MEDIUM', 'SHORT', 'SHORT']));
    assert.deepEqual(actionBands(sel(), apart, content).map((x) => [x.band, x.targets.slice().sort()]), [['SHORT', BOARS.slice(2)], ['MEDIUM', BOARS.slice(0, 2)]]);
    assert.deepEqual(struck(wave(apart, BOARS[0], { expected_band: 'MEDIUM' })), BOARS.slice(0, 2));
    // a missing band choice is never filled with quarry (uniqueAreaAim chooses no neutral target)
    assert.equal(SH.uniqueAreaAim(base, content.skills.get(WAVE)), null);
    // Flame Lance at one boar: as before, that boar alone, his foe
    const lance = playerTurn(base, content, 'Flame Lance', { c: true, intent: { kind: 'attack', skill: 'mage.flame_lance', target: BOARS[0], target_how: 'hud', move: null, move_target: null } });
    assert.deepEqual(struck(lance), [BOARS[0]]);
    assert.equal(sides(lance)[BOARS[0]], 'hostile');
});

// ------------------------------------------------------------------------------------------------ GPT-U31-02
// User31 M150–M152: seven boars of the sounder fled (gone), "i run after the ones that scattered" was planned as a way to a
// new place "after the scattered boar", the engine made that site and the sow the story called the one that fled was a new
// boar there (other HP). Rebuilt on the User30 sounder (two young, two grown: _3 Level 5 74 HP, _4 Level 7 90 HP).
const LINES = (...xs) => xs.map((x) => JSON.stringify(x)).join('\n');
async function scattered() {
    const g = await sounder();
    await say(g, '*I wait and watch*');
    await g.reply('The sounder bolts; all four crash away into the scrub.', LINES(...BOARS.map((who) => ({ type: 'gone', who }))));
    assert.ok(BOARS.every((id) => !g.state().scene.present.includes(id) && g.state().entities[id].left));
    return g;
}
const chase = (g, newName = 'after the scattered boar', text = 'i run after the ones that scattered') => say(g, text, { type: 'go', to: { new: newName }, quote: text });
const SOW = { type: 'creature', ref: 'sow', species: 'boar', anchor: 'boar', desc: ['a grown sow blowing in a hollow'], count: 1, here: true, band: 'MEDIUM', threat: null };
const events = (r, t) => r.record.events.filter((e) => e.t === t);

test('GPT-U31-02 (M151/M152): his run after the boars that fled is no new place; the sow the story shows is one of the grown ones that fled, as it was', async () => {
    const g = await scattered();
    const at = g.state().scene.at, places = Object.keys(g.state().places).length;
    const before = structuredClone(g.state().entities[BOARS[2]]);
    await chase(g);
    const r = await g.reply('You crash through the briars. Twenty paces on, a grown sow stands blowing in a hollow, the same one that fled you.', LINES(SOW));
    const s = g.state();
    assert.equal(s.scene.at, at, 'until the fix: the new site "after the scattered boar"');
    assert.equal(Object.keys(s.places).length, places, 'no place made for the chase');
    assert.deepEqual(events(r, 'entity.created'), [], 'until the fix: mon.sow, a boar of none of the four');
    const back = s.scene.present.filter((id) => s.entities[id]?.kind === 'creature');
    assert.deepEqual(back, [BOARS[2]], 'the first grown one that fled (never one of the young)');
    assert.deepEqual(s.entities[BOARS[2]].profile, before.profile, 'its profile and HP as they were');
    assert.deepEqual(validateState(s, content), []);
    assert.deepEqual(foldChat(JSON.parse(JSON.stringify(g.chat))).state, s, 'reload gives the same state');
});

// GPT-U31-REST-01 (GPT Mini-Patch-Review §2): the original M152 line named the sow by another word of the kind than the
// sounder that fled ("wild boar sow" of the "wild boar"), threat true, more null. Taken over by its family into the same
// population it was a new animal still (the returns compared the exact species). Rebuilt: the sounder here is "boars"
const ORIGINAL_SOW = { type: 'creature', ref: 'cr.thornfell.sow', species: 'wild boar sow', anchor: 'boar', desc: ['a grown sow blowing in a hollow'], count: 1, here: true, band: 'MEDIUM', threat: true, more: null };

test('GPT-U31-REST-01 (M152 original): the "wild boar sow" at the end of his chase is one of the grown boars that fled, as it was', async () => {
    const g = await scattered();
    const at = g.state().scene.at;
    const before = structuredClone(g.state().entities[BOARS[2]]);
    await chase(g);
    const r = await g.reply('You crash through the briars. Twenty paces on, a wild boar sow stands blowing in a hollow, the same one that fled you.', LINES(ORIGINAL_SOW));
    const s = g.state();
    assert.equal(s.scene.at, at);
    assert.deepEqual(events(r, 'entity.created'), [], 'until the fix: mon.crthornfellsow, a new animal of the same population');
    assert.deepEqual(s.scene.present.filter((id) => s.entities[id]?.kind === 'creature'), [BOARS[2]], 'a grown one that fled, never a young one');
    const e = s.entities[BOARS[2]];
    assert.deepEqual([e.species, e.life_stage, e.population, e.profile], [before.species, before.life_stage, before.population, before.profile], 'its population, life stage, profile and HP as they were');
    assert.deepEqual(validateState(s, content), []);
    assert.deepEqual(foldChat(JSON.parse(JSON.stringify(g.chat))).state, s, 'reload gives the same state');
});

test('GPT-U31-REST-01 counter-probes: without a chase, or as "another", the sow of another name stays a new animal (no looser identity)', async () => {
    // they fled, he stays: the story's "wild boar sow" is matched by its name as before (a new one)
    const g1 = await scattered();
    await say(g1, '*I wait and watch the scrub*');
    const r1 = await g1.reply('A wild boar sow noses out of the scrub.', LINES(ORIGINAL_SOW));
    assert.equal(events(r1, 'entity.created').length, 1);
    assert.ok(BOARS.every((id) => !g1.state().scene.present.includes(id)));
    // after the chase, the story calls it another (more true): a new one
    const g2 = await scattered();
    await chase(g2);
    const r2 = await g2.reply('Another boar, a wild boar sow, stands in the hollow.', LINES({ ...ORIGINAL_SOW, more: true }));
    assert.equal(events(r2, 'entity.created').length, 1);
    assert.ok(BOARS.every((id) => !g2.state().scene.present.includes(id)));
});

test('GPT-U31-02 counter-probes: a way to a real place, a chase long after, "another" boar and a stated young one stay as they were', async () => {
    // a way to a place he names (no creature fled by that name) is made as before
    const g1 = await scattered();
    const at1 = g1.state().scene.at;
    await chase(g1, 'the old cider press', 'i walk over to the old cider press');
    await g1.reply('You reach the old cider press at the orchard edge.', LINES());
    assert.notEqual(g1.state().scene.at, at1, 'an ordinary new place');
    // "after" what did not flee him (a person, no creature here): no chase, as before
    const g2 = await scattered();
    const at2 = g2.state().scene.at;
    await chase(g2, 'after the tinker', 'i go after the tinker');
    await g2.reply('You follow the cart ruts to where the tinker has stopped.', LINES());
    assert.notEqual(g2.state().scene.at, at2);
    // the story shows another boar on purpose (more): a new one beside those that fled
    const g3 = await scattered();
    await chase(g3);
    const r3 = await g3.reply('A different boar, a big lone one, stands in the hollow.', LINES({ ...SOW, ref: 'lone_boar', desc: ['a big lone boar'], more: true }));
    assert.equal(events(r3, 'entity.created').length, 1, 'another is a new one');
    // the story says young: one of the young that fled
    const g4 = await scattered();
    await chase(g4);
    await g4.reply('A piglet squeals in the hollow ahead.', LINES({ ...SOW, ref: 'piglet', desc: ['a squealing young boar'], young: true }));
    const s4 = g4.state();
    assert.deepEqual(s4.scene.present.filter((id) => s4.entities[id]?.kind === 'creature'), [BOARS[0]]);
    // a chase two turns after they fled is a way as before (no immediate pursuit)
    const g5 = await scattered();
    for (const i of [1, 2]) { await say(g5, `*I rest a while (${i})*`); await g5.reply('Time passes in the orchard.', LINES()); }
    const at5 = g5.state().scene.at;
    await chase(g5);
    await g5.reply('You push into the scrub.', LINES());
    assert.notEqual(g5.state().scene.at, at5);
});


test('P03 G11/G12: one concealed approach, target band at impact and no substitution', async()=>{
    const s=apply((await sounder()).state(),quiet(BOARS,['MEDIUM','MEDIUM','SHORT','LONG']));
    const pick=sel({target:BOARS[0],band:'SHORT',aim:'band',approach:true,move_target:BOARS[0]});
    const v=validateActionSelection(pick,s,content);
    assert.ok(v.ok,v.reason);
    assert.deepEqual(v.preview.targets.sort(),BOARS.slice(0,2));
    const r=playerTurn(s,content,'I cast.',{c:true,intent:v.mapped.intent});
    assert.deepEqual(struck(r),BOARS.slice(0,2));
    const mine=r.outcome.records.filter(x=>x.actor==='pc');
    assert.equal(mine.length,1);
    assert.equal(mine[0].opening,true);
    assert.equal(mine[0].cost.amount,14);
    const bad=playerTurn(s,content,'I cast.',{c:true,intent:{...v.mapped.intent,expected_band:'MEDIUM'}});
    assert.equal(bad.outcome.not_started,true);
    assert.ok(!bad.state.encounter);
    assert.equal(bad.state.entities.pc.sheet.mp,s.entities.pc.sheet.mp);
});
