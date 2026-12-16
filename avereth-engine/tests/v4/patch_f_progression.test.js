import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { bookBoard, defeatTally } from '../../src/v4/guild.js';
import { boardFor } from '../../src/v4/runtime.js';
import { startCampaign, materialise } from '../../src/engine.js';
import { applyEvent } from '../../src/state.js';
import { skillCostAmount } from '../../src/passives.js';
import { Dice } from '../../src/rng.js';
import { worldPanel } from '../../src/display.js';
import { itemProfile } from '../../src/v4/items.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { setFactEvents } from '../../src/knowledge.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { buildContext } from '../../src/context.js';
// (removed with the Board generator: generateBoard)
import { validateState } from '../../src/validate.js';
import { scaleCreature } from '../../src/npcgen.js';
import { runCommands } from '../../src/commands.js';
import { campaign, say, inject, outcomeOf } from './patch8_lib.js';
import { boardPlaceEvents } from '../../src/v4/known.js';

import { populationsOf, populationOf } from '../../src/v4/population.js';
import { huntCredit } from '../../src/v4/guild.js';
import { asParsed } from './adapted/answer.js';
import { parseExtraction, worldVocab } from '../../src/v4/extract.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs';
const c = await loadProductContent();
const fixture = JSON.parse(fs.readFileSync(new URL('./fixtures/run13_boards.json', import.meta.url)));
const copy = structuredClone;
const ranges = [[1, 1], [4, 7], [8, 11], [12, 14], [1, 3]];
function state() {
    const s = copy(fixture.states[8]);
    s.guild.boards = {};
    s.meta.f_progression = true;
    // These tests cover ordinary world hunts, not Dungeon population selection.
    for (const p of Object.values(s.places)) delete p.dungeon;
    return s;
}
const need = s => ({ branch: 'loc.glassmere', rank: 'Novice', day: Math.floor(s.clock.minute / 1440) + 1, have: [], missing: 5, c: true, profile: 'hunt_clear', progression: true });
function listings() {
    return ranges.map(([min, max], i) => ({
        title: `Cull the mire wolves ${i}`, client: 'local herders', rank: 'Novice', level: min, qtype: i === 0 ? 'minor' : 'standard', payout_gold: 50 + i * 25,
        task: `Cull ${i ? 2 : 1} feral wolves at Mire Pasture ${i}.`, desired_end_state: `The ${i ? 2 : 1} feral wolves at Mire Pasture ${i} are defeated.`,
        objectives: [{ verb: 'DEFEAT', what: 'feral wolves', qty: i ? 2 : 1, unit: null, where: `Mire Pasture ${i}` }], proof: [],
        habitat: { species: 'feral wolf', anchor: 'wolf', min_level: min, max_level: max },
    }));
}
const parse = (s, ls = listings(), n = need(s)) => parseBoard(JSON.stringify({ listings: ls }), c, n, s);
function booked() {
    const s = state(), events = [], base = copy(s), n = need(s), r = parse(s);
    assert.equal(r.listings?.length, 5, JSON.stringify(r));
    const emit = e => { events.push(copy(e)); applyEvent(s, e); };
    bookBoard(s, c, n, r.listings, emit);
    return { s, base, events, emit, quests: Object.values(s.quests).filter(q => q.hunt) };
}
function beast(s, emit, at, id = 'mon.test', more = {}) {
    emit({ t: 'entity.created', d: { entity: { id, kind: 'creature', name: null, species: 'feral wolf', anchor: 'wolf', status: 'alive', descriptors: ['feral wolf'], location: s.places[at]?.realm || s.scene.location, at, ...more } } });
    s.scene.at = at;
    materialise(s, c, Dice.from(s), emit, id);
    return s.entities[id];
}

test('F progression (B1 .130): world progression is the current rule, no campaign switch; the start names its build', () => {
    const opts = { runtime: 'v4', firstMessage: 'Location: outside Alderwatch, Valedorn Crown', seed: 7 };
    for (const more of [{ ruleset: 2 }, { ruleset: 1 }, { ruleset: 2, planner: false }]) {
        const start = startCampaign(c, { ...opts, ...more })[0].d;
        assert.equal('f_progression' in start, false); assert.match(start.engine_version, /^\d+\.\d+\.\d+-c\./);
    }
});

test('F progression: P2 gives Bolt a real cost benefit, remains monotonic and never makes a paid skill free', () => {
    const bolt = c.skills.get('mage.arcane_bolt');
    assert.equal(skillCostAmount(c, bolt, 2), 10, 'historical campaign cost is unchanged');
    assert.deepEqual([1, 2, 3, 4, 5].map(p => skillCostAmount(c, bolt, p, null, true)), [10, 9, 9, 9, 9]);
    for (let amount = 1; amount <= 30; amount++) {
        const skill = { ...bolt, cost: { ...bolt.cost, amount } };
        const costs = [1, 2, 3, 4, 5].map(p => skillCostAmount(c, skill, p, null, true));
        assert.ok(costs.every(n => n >= 1)); assert.ok(costs.every((n, i) => !i || n <= costs[i - 1]));
        if (amount > 1) assert.ok(costs[1] < costs[0]);
    }
});
test('F progression: shop System card exposes actual profile, lot price and equipped comparison', () => {
    const s = state(), id = 'npc.smith';
    s.entities[id] = { id, kind: 'npc', name: 'Alda', descriptors: ['merchant'] }; s.scene.present.push(id);
    const profile = itemProfile(c, { name: 'Ashwood Staff' });
    s.entities.pc.sheet.equipment.weapon = { id: 'test_staff', name: 'Starter Staff', slot: 'weapon', matk: 10 };
    s.offers['offer.test'] = { id: 'offer.test', seller: id, at: s.scene.at, status: 'open', lines: [{ id: 'l1', kind: 'goods', what: 'Ashwood Staff', qty: 1, price_gold: 240, profile }] };
    const text = worldPanel(s, c, { state: s, events: [] });
    assert.match(text, /SHOP.*Alda/); assert.match(text, /240 gold/); assert.match(text, /MATK 6/); assert.match(text, /equipped.*10.*-4|equipped.*10.*−4/i);
    s.offers['offer.test'].status = 'accepted'; assert.doesNotMatch(worldPanel(s, c, { state: s, events: [] }), /SHOP.*Alda/);
});
test('F progression: Guild reading exposes a priced manual source, normal purchase and study really learn it', async () => {
    const g = await campaign(c, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward', fProgression: true });
    const s = g.state(), hall = Object.values(s.places).find(p => (p.tags || []).includes('guild_hall'));
    inject(g, [{ t: 'scene.moved', d: { at: hall.id, location: hall.realm, place: hall.name } }, { t: 'coin.changed', d: { id: 'pc', value: 500, delta: 450 } }]);
    inject(g, [{ t: 'entity.created', d: { entity: { id: 'npc.clerk', kind: 'npc', name: 'Lena', descriptors: ['Guild clerk'], at: hall.id, location: hall.realm, status: 'alive' } } },
        { t: 'scene.entered', d: { id: 'npc.clerk', band: 'SHORT' } }]);
    // A previously posted board does not prevent access to the Guild's ordinary teaching material.
    const st = g.state(), branch = st.places[hall.id].parent;
    inject(g, [{ t: 'board.refreshed', d: { key: `${branch}:Novice`, branch, rank: 'Novice', day: 999, listings: [] } }]);
    await say(g, 'I read the Guild board.', { type: 'board.read', rank: 'Novice' });
    const offer = Object.values(g.state().offers).find(o => o.stock === 'manuals' && o.status === 'open');
    assert.ok(offer, outcomeOf(g)?.actions?.join('\n'));
    const manual = offer.lines.find(l => l.profile?.fn === 'mend'); assert.ok(manual);
    // B1 (.130): the F balance price (80 cp) is the current Guild manual price
    assert.equal(manual.price_gold, 80);
    await say(g, 'I buy the Primer of Mend for 80 gold.', { type: 'offer.accept', offer: offer.id, lines: [manual.id], qty: 1 });
    const obj = Object.values(g.state().objects).find(o => o.holder?.entity === 'pc' && o.profile?.source === 'manual' && o.profile.fn === 'mend');
    assert.ok(obj); assert.equal(g.state().entities.pc.sheet.gold, 420);
    const gift = await g.reply('Lena hands him the Primer of Mend he just bought.', { expected: {}, deltas: [
        { seq: 1, type: 'object.new', name: 'Primer of Mend', kind: 'document', qty: 1, unit: null, holder: 'npc.clerk', for_quest: null, in: null, effect: null, teaches: { source: 'manual', fn: 'mend', tags: null, aspects: null } },
        { seq: 2, type: 'object.move', object: { new: 'Primer of Mend' }, qty: 1, to: 'pc' },
    ] });
    assert.equal(Object.values(g.state().objects).filter(o => o.holder?.entity === 'pc' && o.profile?.fn === 'mend').length, 1, JSON.stringify(gift.record?.rejected));
    for (let day = 0; day < 5; day++) {
        await say(g, 'I study the Primer of Mend for two hours.', { type: 'activity', kind: 'study', what: 'Primer of Mend', minutes: 120, until: null, learn: 'mend', teacher: null, material: obj.id, tags: null, aspects: null });
        if (Object.values(g.state().skill_defs || {}).some(d => d.effects?.[0]?.kind === 'heal')) break;
        await say(g, 'I sleep until morning.', { type: 'activity', kind: 'sleep', what: null, minutes: null, until: 'morning' });
    }
    assert.ok(Object.values(g.state().skill_defs || {}).some(d => d.effects?.[0]?.kind === 'heal'));
    assert.equal(g.state().objects[obj.id].holder.entity, 'pc');
});

test('F progression: Guild materials need an actual present clerk and cannot be bought remotely', () => {
    const s = state(), events = [], emit = e => { events.push(e); applyEvent(s, e); };
    resolveCommands(s, c, [{ seq: 1, type: 'board.read', rank: 'Novice', quote: 'I read the board.' }], emit, { c: true });
    const offer = Object.values(s.offers).find(o => o.stock === 'manuals'); assert.ok(offer);
    const money = s.entities.pc.sheet.gold;
    s.scene.present = ['pc'];
    resolveCommands(s, c, [{ seq: 2, type: 'offer.accept', offer: offer.id, lines: ['mend'], qty: 1, quote: 'I buy the Primer of Mend for 120 gold.' }], emit, { c: true });
    assert.equal(s.entities.pc.sheet.gold, money); assert.equal(offer.status, 'open');
    const absent = state(); absent.scene.present = ['pc'];
    resolveCommands(absent, c, [{ seq: 1, type: 'board.read', rank: 'Novice', quote: 'I read the board.' }], e => applyEvent(absent, e), { c: true });
    assert.equal(Object.values(absent.offers).some(o => o.stock === 'manuals'), false);
});

test('F progression: P2 display and a real Bolt agree at exactly nine available MP', async () => {
    const g = await campaign(c, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward', fProgression: true });
    const s = g.state(), sheet = copy(s.entities.pc.sheet);
    sheet.skills['mage.arcane_bolt'] = { prof: 2, pp: 0 }; sheet.mp = 9;
    inject(g, [{ t: 'entity.sheet_set', d: { id: 'pc', sheet } },
        { t: 'entity.created', d: { entity: { id: 'mon.cost_wolf', kind: 'creature', anchor: 'wolf', species: 'wolf', descriptors: ['wolf'], status: 'alive', location: s.scene.location, profile: scaleCreature(c.anchors.get('wolf'), 1, 'normal', c) } } },
        { t: 'scene.entered', d: { id: 'mon.cost_wolf', band: 'SHORT' } }]);
    assert.match(runCommands(g.state(), c, '#skill Arcane Bolt').panels.join('\n'), /Cost: 9 MP/);
    await say(g, 'I cast Arcane Bolt at the wolf.', { type: 'use_skill', skill: 'mage.arcane_bolt', target: 'mon.cost_wolf' });
    const attack = outcomeOf(g).records?.find(r => r.actor === 'pc' && r.kind === 'attack');
    assert.ok(attack, JSON.stringify(outcomeOf(g))); assert.equal(attack.cost.amount, 9);
    assert.equal(g.state().entities.pc.sheet.mp, 0);
});

test('a retired merchant with established E experience keeps profession, fixed sheet and trained skill across PC levels',()=>{
    const make=level=>{
        const s=state();s.entities.pc.sheet.level=level;
        s.last.outcome={c:true,auth:{c:true,timeCap:0},expected_keys:{}};
        const d={seq:1,type:'person.new',ref:'retired smith',role:'smith',name:'Rovan',desc:['retired veteran archer'],present:true,relevant:true,threat:false,band:'SHORT',individual_rank:'E'};
        const r=applyWorld(s,c,{scene:s.scene.at,expected:{},deltas:[d]},{msg:99});
        const ev=r.events.find(e=>e.t==='entity.created' && e.d.entity.kind==='npc');
        assert.ok(ev,JSON.stringify(r.record?.rejected));
        return {s:r.state,n:r.state.entities[ev.d.entity.id]};
    };
    const {s,n}=make(1);
    assert.deepEqual(make(25).n.sheet,n.sheet);
    assert.ok(n.sheet.level>=15 && n.sheet.level<=29);
    assert.equal(n.sheet.template,'experienced_adventurer');
    assert.ok(Object.keys(n.sheet.skills).some(id=>s.skill_defs[id]?.rank==='E'),JSON.stringify(n.sheet.skills));
});
