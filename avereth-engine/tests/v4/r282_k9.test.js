// .282 K9 – combat: sprint and target choice (Patchplan .282 §4 K9; S1, S2, GPT-282-01 ENT-381, GPT-282-02 ENT-382; S3/S4
// kept).
// - S2 / GPT-282-01: a sprint is two legal band steps as the whole Turn, in both existing geometries (party line and the
//   relative solo fight): no attack, no other action, no flight; an illegal second step refuses the whole sprint (nothing
//   booked). The player (HUD, planner plan-c0.4: move with sprint true), a companion and a foe (closing in where one step
//   does not reach) use it.
// - S1 / GPT-282-02: a tactically minded actor (a character sheet, a humanoid body plan as the goblins of User22, a
//   sapient one) may keep after a dangerous attacker from range although another foe is in its reach; an instinctive
//   animal takes the one in reach; never a duty.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { actionPrefix, availableActions, validateActionSelection, hudCommands } from '../../src/action_input.js';
import * as combat from '../../src/combat.js';
import { lineTarget } from '../../src/party_line.js';
import { PLANNER_VERSION } from '../../src/v4/planner.js';
import { Dice } from '../../src/rng.js';

const content = await loadProductContent();
const gz = (f) => zlib.gunzipSync(fs.readFileSync(new URL(`./fixtures/${f}`, import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const user22 = gz('user22_277.jsonl.gz'), user21 = gz('user21_276_full.jsonl.gz');
const CHIEF = 'mon.mossback_warrens_c1_l1_e3', DOLE = 'npc.dole', B = 'mon.mossback_warrens_c1_l1_e1_2';
const GHOUL = 'mon.creaturegrave_ghoul_1';
const ctxOf = (s, edit = null) => { const enc = structuredClone(s.encounter); edit?.(enc); return { enc, state: s, content, c: true, dice: Dice.from(s) }; };

// ------------------------------------------------------------------------------------------------ S2: the party line
test('S2 party line (User22 M44): Alaric sprints two steps away from the Chief, his whole turn; at the edge the whole sprint is refused and nothing moves', () => {
    const s = foldChat(user22, 44).state;
    assert.ok(s.encounter.line, 'the group fight of User22');
    assert.equal(combat.combatSlot({ kind: 'sprint', dir: 'away' }, content, s), 'whole');
    const c = ctxOf(s);
    const from = c.enc.line.x.pc;
    const r = combat.sprintAction(c, 'pc', 'away');
    assert.deepEqual([r.kind, r.from, r.to, Math.abs(r.to - r.from)], ['sprint', from, r.to, 2]);
    assert.ok(!r.strikes && !c.enc.combatants.pc.current.escaped, 'no attack, no flight');
    // with an attack it is no phase: one whole action
    assert.match(combat.orderedPhase(ctxOf(s), [{ kind: 'sprint', dir: 'away' }, { kind: 'attack', target: CHIEF, skill: 'mage.flame_lance' }], { preview: true }).illegal, /Flucht verbraucht den ganzen Zug|Major/);
    assert.deepEqual(combat.orderedPhase(ctxOf(s), [{ kind: 'sprint', dir: 'away' }], { preview: true }).records.map((x) => x.kind), ['sprint']);
    // one step from the edge: the second step is illegal, so is the sprint; the fight is untouched (no partial booking)
    const edge = ctxOf(s, (e) => { e.line.x.pc = e.line.lo + 1; });
    const before = structuredClone(edge.enc);
    assert.match(combat.sprintAction(edge, 'pc', 'away').illegal, /^Sprint: The edge of the encounter is reached\. Flee to leave it\./);
    assert.deepEqual(edge.enc, before);
    // at the edge itself: refused as the one step is
    assert.match(combat.sprintAction(ctxOf(s, (e) => { e.line.x.pc = e.line.lo; }), 'pc', 'away').illegal, /edge of the encounter/);
    // closing in where one step reaches is no sprint
    assert.equal(combat.sprintAction(ctxOf(s, (e) => { e.line.x.pc = e.line.x[CHIEF] - 1; }), 'pc', 'closer', CHIEF).illegal, 'One step already reaches: a sprint is two steps.');
});

test('S2 HUD and planner: the sprint is offered in a fight, checked on the fight as it stands, sent as move with sprint true (plan-c0.4)', () => {
    const s = foldChat(user22, 44).state;
    const keys = availableActions(s, content).actions.map((a) => a.key);
    assert.ok(keys.includes('sprint:away') && keys.includes('sprint:closer'), keys.join(' '));
    const ok = validateActionSelection({ id: 'h1', kind: 'sprint', dir: 'away' }, s, content);
    assert.deepEqual([ok.ok, ok.mapped.intent], [true, { kind: 'sprint', dir: 'away', target: null }]);
    assert.deepEqual(hudCommands({ id: 'h1', kind: 'sprint', dir: 'away' }), [{ seq: 1, type: 'move', dir: 'away', target: null, sprint: true }]);
    const edge = structuredClone(s);
    edge.encounter.line.x.pc = edge.encounter.line.lo + 1;
    assert.match(validateActionSelection({ id: 'h2', kind: 'sprint', dir: 'away' }, edge, content).reason, /edge of the encounter/);
    assert.equal(PLANNER_VERSION, 'plan-c0.8-exp-arch4'); // Arch-Paket 4: plan-c0.8-exp-arch4 (unlisted, §13.6); Paket 1C: plan-c0.7-exp-arch1 (gold); User24: plan-c0.5 (LOCAL REACH way out); .285 E3: plan-c0.6 (the go's relation contract); both keep the sprint field
});

test('S2 planner (plan-c0.4): "I sprint away" in the fight is move with sprint true, booked as his whole turn; with an attack it is the ordinary step', async () => {
    const at = user22.findIndex((m, i) => i > 44 && m.is_user) ;
    const base = user22.slice(0, at).map((m) => structuredClone(m));
    const run = async (text, commands) => {
        const chat = [...base.map((m) => structuredClone(m)), { mes: text, is_user: true, is_system: false, extra: {} }];
        const plan = JSON.stringify({ commands });
        await prepareGenerationAsync(chat, content, { type: 'normal', settings: { planner: true }, llm: async ({ purpose }) => { if (String(purpose).startsWith('plan')) return plan; throw new Error(`no ${purpose}`); } });
        const r = rec(chat.at(-1));
        const enc = r.events.findLast((x) => /^encounter\.(started|updated|ended)$/.test(x.t))?.d;
        return { r, log: (enc?.encounter || enc)?.log || [] };
    };
    const { log } = await run('*I sprint away from them*', [{ seq: 1, type: 'move', dir: 'away', target: null, sprint: true, quote: 'I sprint away from them' }]);
    const mine = log.filter((x) => x.actor === 'pc').slice(-1);
    assert.deepEqual(mine.map((x) => [x.kind, x.dir, Math.abs(x.to - x.from)]), [['sprint', 'away', 2]]);
    // with an attack: the ordinary step and the attack, never two steps and an attack
    const both = await run('*I sprint back and cast Flame Lance at the chief*', [{ seq: 1, type: 'move', dir: 'away', target: null, sprint: true, quote: 'I sprint back' }, { seq: 2, type: 'use_skill', skill: 'mage.flame_lance', target: CHIEF, quote: 'cast Flame Lance at the chief' }]);
    assert.ok(!both.log.some((x) => x.actor === 'pc' && x.kind === 'sprint' && x.round === both.log.at(-1)?.round), JSON.stringify(both.log.slice(-4)));
});

// ------------------------------------------------------------------------------------------------ S2: the solo fight
test('S2 solo fight (User21 M58, the relative bands): Alaric sprints away two bands; at LONG the second step is refused (only a flight leaves); a foe never sprints out of the fight', () => {
    const s = foldChat(user21, 58).state;
    assert.ok(s.encounter && !s.encounter.line, 'a solo fight');
    let c = ctxOf(s);
    const r = combat.sprintAction(c, 'pc', 'away');
    assert.equal(r.kind, 'sprint');
    assert.equal(c.enc.combatants[GHOUL].current.band, 'LONG', 'SHORT → MEDIUM → LONG');
    assert.ok(!c.enc.combatants.pc.current.escaped);
    // from MEDIUM: one step to LONG, the second would leave the fight
    c = ctxOf(s, (e) => { e.combatants[GHOUL].current.band = 'MEDIUM'; });
    const before = structuredClone(c.enc);
    assert.match(combat.sprintAction(c, 'pc', 'away').illegal, /^Sprint: The edge of the encounter is reached/);
    assert.deepEqual(c.enc, before, 'nothing booked');
    // closer from SHORT: one step reaches
    assert.match(combat.sprintAction(ctxOf(s), 'pc', 'closer', GHOUL).illegal, /One step already reaches/);
    // the foe: from LONG two steps in; from MEDIUM away it would escape: refused
    c = ctxOf(s, (e) => { e.combatants[GHOUL].current.band = 'LONG'; });
    assert.equal(combat.sprintAction(c, GHOUL, 'closer').kind, 'sprint');
    assert.equal(c.enc.combatants[GHOUL].current.band, 'SHORT');
    c = ctxOf(s, (e) => { e.combatants[GHOUL].current.band = 'MEDIUM'; });
    assert.match(combat.sprintAction(c, GHOUL, 'away').illegal, /does not leave the fight/);
    assert.ok(!c.enc.combatants[GHOUL].current.escaped);
});

test('S2 kiting probe (solo, three rounds): the mage strikes and steps back each turn; the ghoul out of reach sprints in and strikes – no endless loop', () => {
    const s = foldChat(user21, 58).state;
    const c = ctxOf(s, (e) => { e.combatants[GHOUL].current.band = 'MEDIUM'; e.combatants[GHOUL].current.hp = 999; e.combatants[GHOUL].fixed.max_hp = 999; e.combatants.pc.current.mp = 999; });
    let struckPc = 0, sprints = 0;
    for (let round = 0; round < 3; round++) {
        const out = combat.runCombat(c, { phase: [{ kind: 'attack', target: GHOUL, skill: 'mage.flame_lance' }, { kind: 'move', dir: 'away' }] });
        assert.ok(!out.illegal, out.illegal);
        struckPc += out.records.filter((r) => r.actor === GHOUL && (r.strikes || []).some((k) => k.target === 'pc')).length;
        sprints += out.records.filter((r) => r.actor === GHOUL && r.kind === 'sprint').length;
    }
    assert.ok(sprints >= 1, 'it sprints where one step does not reach (until .282: one step a turn, never in reach)');
    assert.ok(struckPc >= 1, `the ghoul reaches him within three rounds (until .282: 0 strikes): ${JSON.stringify(c.enc.log.slice(-8).map((r) => [r.actor, r.kind, r.change || '']))}`);
});

// ------------------------------------------------------------------------------------------------ S1: the choice
/**
 * User29 P05 (Fachplan §6 P05, F3): a companion without a formation now starts on Alaric's side of the line at the band
 * the scene gives (Dole SHORT: x −1); until AP1 every companion started on the foes' side (+band). These tests are about
 * the foes' choice of target and their sprint (K3, .282 K9), not about the start: their fight starts keep Dole where he
 * stood then by his explicit formation front (x +1, one step toward the foes), the very place he had.
 */
function front(copy, i, who = 'npc.dole') {
    const m = foldChat(copy, i).state.party.members[who];
    const k = copy.findLastIndex((x, j) => j < i && x.extra?.avereth?.events);
    copy[k].extra.avereth.events.push({ t: 'party.member', d: { ...structuredClone(m), formation: 'front', previous: m.revision } });
    if (copy[i].extra.avereth_action_input) copy[i].extra.avereth_action_input.base_revision = actionPrefix(copy, i);
}
async function rerun(i, edit = null, { start = false } = {}) {
    const copy = user22.slice(0, i + 1).map((m) => structuredClone(m));
    delete copy[i].extra.avereth;
    if (start) front(copy, i);
    if (edit) {
        const at = copy.findLastIndex((m, k) => k < i && m.extra?.avereth?.events?.some((e) => /^encounter\.(started|updated)$/.test(e.t)));
        const e = copy[at].extra.avereth.events.findLast((x) => /^encounter\.(started|updated)$/.test(x.t));
        edit(e.d.encounter || e.d);
        copy[i].extra.avereth_action_input.base_revision = actionPrefix(copy, i);
    }
    await prepareGenerationAsync(copy, content, { type: 'normal', settings: {}, llm: async ({ purpose }) => { throw new Error(`no model call expected (${purpose})`); } });
    const e = rec(copy[i]).events.findLast((x) => /^encounter\.(started|updated|ended)$/.test(x.t) && (x.d.encounter || x.d).log);
    return (e.d.encounter || e.d);
}
const turnOf = (enc, actor, round) => enc.log.filter((r) => r.actor === actor && r.round === round);

test('S1 Goblin Chief (User22 M43): hurt most by the mage\'s lance from range, he sprints after the mage although Dole is in reach; Dole sprints after him', async () => {
    const enc = await rerun(43, null, { start: true });
    const r2 = turnOf(enc, CHIEF, 2);
    assert.deepEqual(r2.map((r) => [r.kind, r.dir]), [['sprint', 'closer']], 'until .282 (.279 K3): he struck Dole');
    assert.equal(enc.line.x[CHIEF], enc.line.x.pc, 'two steps: ENGAGED with Alaric');
    assert.deepEqual(turnOf(enc, DOLE, 2).map((r) => r.kind), ['sprint'], 'the companion with no foe in reach sprints in (Taktik)');
});

test('S1 no duty: where the companion in reach hurt him more, the Chief keeps on Dole; an instinctive wolf takes the one in reach', async () => {
    // the fight after M43's first round (User22 M44): the lance did 46, Dole's blow 20 – the mage is the danger
    const s = foldChat(user22, 44).state;
    const harm = (c, who, n) => { for (const r of c.enc.log) if (r.actor === who) for (const k of r.strikes || []) if (k.target === CHIEF) { k.hp_before = 100; k.hp_after = 100 - n; } };
    let c = ctxOf(s);
    assert.equal(combat.pursuesRanged(c, CHIEF, 'pc', [DOLE]), true);
    // Dole's blow hurt him more: he keeps on Dole
    c = ctxOf(s);
    harm(c, DOLE, 60);
    assert.equal(combat.pursuesRanged(c, CHIEF, 'pc', [DOLE]), false);
    // a blow in melee is no attack from range: no pursuit by it
    c = ctxOf(s);
    for (const r of c.enc.log) if (r.actor === 'pc') r.skill = 'mage.basic_attack';
    assert.equal(combat.pursuesRanged(c, CHIEF, 'pc', [DOLE]), content.skills.get('mage.basic_attack')?.range?.band !== 'ENGAGED');
    // the wolf rule (.279 K3, instinctive): unchanged by S1
    const enc = {
        order: ['wolf', 'pc', 'dole'], round: 2,
        line: { lo: -3, hi: 3, x: { pc: -2, dole: 1, wolf: 1 } },
        combatants: {
            pc: { id: 'pc', side: 'pc', current: { cover: 'none' }, fixed: {} },
            dole: { id: 'dole', side: 'ally', current: { cover: 'none' }, fixed: {} },
            wolf: { id: 'wolf', side: 'hostile', model: 'creature', current: { cover: 'none' }, fixed: { sapient: false, attack: { range: 'ENGAGED' } } },
        },
        log: [{ actor: 'dole', round: 1, strikes: [{ target: 'wolf', hp_before: 30, hp_after: 25 }] }, { actor: 'pc', round: 1, skill: 'mage.flame_lance', strikes: [{ target: 'wolf', hp_before: 25, hp_after: 5 }] }],
    };
    const reaches = (id) => id === 'dole';
    assert.equal(lineTarget(enc, 'wolf', { instinctive: true, reaches, pursue: null }), 'dole', 'the animal: the one in reach');
    assert.equal(lineTarget(enc, 'wolf', { reaches, pursue: () => true }), 'pc', 'a tactical one may keep after the mage');
    assert.equal(lineTarget(enc, 'wolf', { reaches, pursue: () => false }), 'dole', 'not dangerous enough: the one in reach');
});
