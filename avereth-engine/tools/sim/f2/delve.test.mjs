import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadEngine } from '../core/engine.mjs';
import { loadTask } from '../core/tasks.mjs';
import { checkCases } from '../core/runner.mjs';
import { delve } from './delve.mjs';

const { c } = await loadEngine();
const party = { cls:'mage', companions:1, kit:'aoe', shop:true, rest:true };
const sum = list => list.reduce((n, x) => n + x, 0);

test('the task accepts no laboratory level, gear or free potion', async () => {
  const name = 'f2/delve.mjs#delveTask';
  const task = await loadTask(name);
  assert.equal(task.run, delve);
  for (const key of ['level','gear','potions']) assert.throws(() => checkCases(name,task,[{ ...party,[key]:1 }]), /does not take/);
  const x = await delve({ ...party, floor:2, home:'loc.ashbridge' }, { c,seed:1 });
  assert.equal(x.outcome,'no_notice');
  assert.equal(x.fights.length,0);
  assert.equal(x.paid,false);
});

test('one Grotto CLEAR, one payment, real slots, loot and the actual PC share', async () => {
  const x = await delve(party,{ c,seed:1 });
  assert.equal(x.outcome,'done');
  assert.equal(x.notice.block,'CLEAR');
  assert.ok(x.board.offers.includes(x.notice.id));
  assert.deepEqual([x.initial.level,x.initial.potions,x.start.potions],[1,0,1]);
  assert.deepEqual([x.initial.gold,x.registration,x.purchases[0].price,x.start.gold],[50,20,24,6]);
  assert.deepEqual([x.gate.group,x.gate.fee,x.gate.waived,x.gate.due],[2,10,x.notice.id,0]);
  assert.deepEqual(x.steps.map(s => s.slot),['beetles','slimes',null,'queen']);
  assert.deepEqual(x.steps.flatMap(s=>s.ids),x.fights.flatMap(f=>f.foes.map(v=>v.id)));
  assert.equal(x.fights[0].skills['mage.arcane_wave'],2);
  assert.deepEqual(x.rests.map(r=>r.minutes),[120,120]);
  assert.ok(x.gear_rolls[0].piece && x.loot.some(o=>o.piece===x.gear_rolls[0].piece && o.holder==='pc'));
  assert.ok(x.cleared && x.returned && x.proof.some(k=>k.startsWith('clear:')));
  assert.deepEqual([x.outbound.at,x.exit.to,x.back.at],[x.notice.site,x.notice.site,x.home]);
  assert.deepEqual([x.gross,x.pay,x.quest_xp,x.trip.room_xp,x.xp,x.gold,x.net],[180,90,375,795,1170,96,46]);
  assert.deepEqual([sum(x.shares.map(e=>e.gold || 0)),sum(x.shares.map(e=>e.xp || 0))],[90,375]);
  assert.equal(x.minutes,sum(Object.values(x.minutes_by)));
});

test('an interrupted rest consumes the reserved patrol exactly once (forced window only in test)', async () => {
  const { c } = await loadEngine({id:'cut',patches:[{target:'rules.json:pulse.force',set:{open:true,kind:'danger',when:'rest'}}]});
  const x = await delve(party,{ c,seed:1 });
  const patrol = x.rests.find(r=>r.wander);
  assert.ok(patrol?.interrupted && patrol.minutes > 0 && patrol.minutes < 120);
  assert.deepEqual(x.fights.filter(f=>f.wander).flatMap(f=>f.foes.map(v=>v.id)),patrol.ids);
  assert.ok(!x.steps.some(s=>s.slot===patrol.slot));
  assert.deepEqual(x.fights.map(f=>f.slot),['beetles','slimes','queen']);
  assert.equal(x.outcome,'done');
});

test('voluntary retreat, flight and permanent death pay no TARGET or CLEAR', async () => {
  const retreat = await delve({cls:'warrior',home:'loc.ashbridge'}, { c,seed:6 });
  const fled = await delve({cls:'warrior',rest:true}, { c,seed:3 });
  const dead = await delve({cls:'warrior',shop:true,rest:true}, { c,seed:2 });
  assert.deepEqual([retreat.outcome,fled.outcome,dead.outcome],['retreat','fled','death']);
  assert.ok(retreat.returned && fled.returned && !dead.returned);
  assert.ok(retreat.loot.length && retreat.trip.room_xp > 0);
  assert.deepEqual([dead.start.potions,dead.end.potions,dead.end.hp],[1,0,0]);
  for (const x of [retreat,fled,dead]) assert.deepEqual([x.pay,x.gross,x.quest_xp,x.paid],[0,0,0,false]);
});

test('Frontier price can actually block a planned purchase', async () => {
  const set = JSON.parse(readFileSync(new URL('../fe/candidate.json',import.meta.url)));
  const { c } = await loadEngine({id:'frontier',patches:[{target:'rules.json:fe',set}]});
  const x = await delve(party,{ c,seed:1 });
  assert.deepEqual([x.pre_market.gold,x.unmet.potions,x.purchases.length,x.start.potions],[30,1,0,0]);
  assert.equal(x.pay + sum(x.shares.map(e=>e.gold || 0)),x.notice.pay_gold);
});

test('a level-2 TARGET follows earned progression, the stairs and the actual Guild receipt', async () => {
  const x = await delve({cls:'mage',profile_overrides:{tactics:{policy:'tactical',mobile:true}},home:'loc.ashbridge',prelude:12,floor:2,shop:true,rest:true},{ c,seed:9 });
  assert.equal(x.prior.filter(q=>q.outcome==='done').length,12);
  assert.equal(x.start.level,25);
  assert.equal(x.notice.block,'TARGET');
  assert.deepEqual(x.fights.map(f=>f.slot),['scouts','warband','chief','guards','shaman']);
  assert.ok(x.returned && x.proof.some(k=>k.startsWith('target:') && k.endsWith(':shaman')));
  assert.deepEqual([x.gross,x.pay,x.quest_xp],[490,490,4500]);
  assert.equal(x.trip.xp,x.trip.room_xp + x.quest_xp);
  assert.equal(x.trip.net,sum(x.sales.map(o=>o.gold))-sum(x.purchases.map(o=>o.price))+x.trip.room_gold+x.pay);
  assert.ok(x.crossed_30 && x.fights.every(f=>f.level<30));
});

test('a PULSE halt after a dungeon exit stays on the road and binds the real group', async () => {
  const set = JSON.parse(readFileSync(new URL('./final.json',import.meta.url)));
  const { c } = await loadEngine({id:'Faehrte',patches:[{target:'rules.json:fe',set}]});
  for (const shop of [true,false]) {
    const x = await delve({cls:'rogue',kit:'aoe',home:'loc.glassmere',companions:0,prelude:1,rest:true,shop,
      profile_overrides:{tactics:{policy:'tactical',mobile:true}}}, {c,seed:2700631806});
    assert.equal(x.outcome,'fled');
    assert.equal(x.exit.to,x.notice.site);
    assert.equal(x.back.halts.length,1);
    const halt = x.back.halts[0];
    assert.equal(halt.at,'realm.caelreth');
    assert.equal(halt.encounter.group.anchor,'arthropod');
    assert.ok(halt.match.ok && halt.match.admitted===2);
    assert.equal(halt.fight.xp,120);
    assert.equal(x.trip.xp,x.trip.room_xp + halt.fight.xp);
    assert.ok(x.returned && x.back.at===x.home && !x.paid);
  }
});

test('a wandering patrol interrupts the exit in the current room before the gate', async () => {
  const set = JSON.parse(readFileSync(new URL('./final.json',import.meta.url)));
  const { c } = await loadEngine({id:'Faehrte',patches:[{target:'rules.json:fe',set}]});
  const x = await delve({cls:'mage',kit:'single',home:'loc.glassmere',companions:0,prelude:1,rest:false,shop:false,
    profile_overrides:{tactics:{policy:'tactical',mobile:true}}}, {c,seed:4261262232});
  assert.equal(x.work,'retreat');
  assert.equal(x.exit_halts.length,1);
  const halt = x.exit_halts[0];
  assert.ok(halt.wander && halt.interrupted && halt.minutes === 0);
  assert.equal(halt.to,x.steps[0].to);
  assert.notEqual(halt.to,x.notice.site);
  assert.deepEqual(x.fights.map(f=>f.slot),['beetles','slimes']);
  assert.deepEqual(x.fights[1].foes.map(f=>f.id),halt.ids);
  assert.equal(halt.ids.length,2);
  assert.equal(x.outcome,'death');
  assert.ok(!x.returned && !x.back && !x.paid);
});
