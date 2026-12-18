import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { run } from '../core/runner.mjs';
import { econModel } from '../econ/model.mjs';
import { STRATEGIES } from '../econ/sim/strategies.mjs';
import { placeAt } from '../travel/journey.mjs';
import { adventure } from './loop.mjs';
import { fight } from '../tactics/fight.mjs';
import { engineEvidence } from '../../../src/v4/passive_growth.js';
import { develop } from '../progression/develop.mjs';
import { careerMetrics } from './telemetry.mjs';

test('a terminal death keeps combat records unless a reload actually occurred', async () => {
  const { c } = await loadEngine();
  const home = 'loc.glassmere', strategy = { ...STRATEGIES.draufgaenger, work_offset: [4, 5, 6], potion_stock: 0 };
  for (const maxReloads of [0, 1]) {
    const adv = createAdventurer(c, { cls: 'warrior', level: 1, potions: { hp: 0 } }, { seed: 4, profile:'draufgänger' });
    placeAt(adv, home);
    const r = adventure(adv, await econModel(), { strategy, home, maxContracts: 1, maxReloads });
    assert.equal(r.deaths, 1);
    assert.equal(r.reloads, maxReloads);
    assert.equal(!!r.encounters.at(-1).reverted, !!maxReloads);
  }
});

test('kept F/E flows reconcile across a phase boundary, excluding the follow-up', async () => {
  const cases = [{ cls: 'mage', level: 7, strategy: 'vorsichtig', follow_up: { anchor: 'rat', count: 1 } }, { cls: 'rogue', level: 14, strategy: 'gruppe1' }];
  const { rows } = await run({ task: 'adventure.run', cases, defaults: { max_contracts: 4, idle_days: 0 } });
  for (const r of rows) {
    assert.equal(r.status, 'ok', r.error);
    const phases = Object.values(r.fe.phases), sources = Object.values(r.fe.sources);
    const sum = (list, f) => list.reduce((n, item) => n + f(item), 0);
    assert.ok(Object.keys(r.fe.actions).length);
    assert.equal(phases[0].start_gold, r.start_gold);
    assert.equal(phases.at(-1).end_gold, r.gold);
    for (const p of phases) assert.equal(p.start_gold + sum(Object.values(p.gold_by), x => x), p.end_gold);
    assert.equal(sum(phases, p => p.minutes), r.minutes);
    assert.equal(sum(phases, p => p.idle_minutes), r.idle_minutes);
    assert.equal(sum(sources, s => s.done), r.turned_in);
    assert.equal(sum(sources, s => s.pay), (r.gold_by.quest || 0) + (r.gold_by.share_out || 0));
    assert.equal(sum(sources, s => s.xp), r.xp_by.quest || 0);
    assert.equal(r.fe.active_minutes + r.fe.idle_minutes, r.minutes);
    assert.equal(r.fe.lost_minutes, r.effort.lost_minutes);
    assert.equal(r.fe.purchases.length, r.purchases);
    assert.equal(r.potions_left, r.end.potions);
  }
  assert.ok(rows.some(r => Object.keys(r.fe.phases).length > 1));
});

test('a passive offer is not an activation, and a reload removes its subsequent uses', async () => {
  const { c } = await loadEngine();
  const adv = createAdventurer(c, { cls: 'mage', level: 4 }, { seed: 28 });
  adv.loadouts = new WeakMap();
  const { events, errors } = engineEvidence(adv.s, c, { key:'test', quality:'rare', effects:[
    { kind:'cost_reduction', resource:'mp', pct:10 }, { kind:'stat_bonus', stat:'MATK', value:1 },
  ] });
  assert.equal(errors?.length || 0, 0);
  adv.journal.book(events,{module:'test',cause:'fixture'});
  const start = { level:4, gold:adv.pc.gold, minute:adv.minute };
  const measure = () => careerMetrics(adv, { contracts:[], developments:[], effort:{}, idle_minutes:0, minutes:0 }, start).passives[0];
  const before = adv.journal.snapshot();
  develop(adv, { passives:'decline' });
  assert.equal(measure().status, 'declined');
  adv.journal.restore(before);
  develop(adv, { passives:'accept' });
  assert.equal(measure().status, 'accepted');
  assert.equal(measure().uses, 0);
  const accepted = adv.journal.snapshot();
  fight(adv,{ foes:[{anchor:'wolf',level:4}], opening:'pc', band:'MEDIUM' });
  assert.ok(measure().saved_mp > 0 && measure().uses > 0 && measure().trigger.MATK > 0);
  adv.journal.restore(accepted);
  assert.equal(measure().uses, 0);
});
