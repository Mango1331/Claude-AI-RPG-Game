// R2: the published two-leg counterexample. Archived User24 prefix through M60; the
// player, planner, prose, report and Bren are synthetic (T4, movement_chain.test.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { playTurn, observe, PLAN, EXTRACT, assertAK1, assertAK2 } from '../helpers/movement_chain.js';
import { sceneSteps } from '../../src/v4/scene_effects.js';
import { foldChat } from '../../src/host.js';

const fixture = new URL('./fixtures/user24_originals.json.gz', import.meta.url);
const prefix = JSON.parse(zlib.gunzipSync(fs.readFileSync(fixture))).chat.slice(1, 62);

const bath = 'loc.glassmere.bathhouse_by_the_old_laundry_weir';
const lantern = 'loc.glassmere.lantern_stone_sellers_shop';
const physiker = 'loc.glassmere.physikers_shop_on_tanners_row';
const bowl = 'blue ceramic bowl';
prefix.at(-1).extra.avereth.events.push(
    { t: 'entity.created', d: { entity: { id: 'npc.bren', kind: 'npc', name: 'Bren', descriptors: ['porter with a pack frame'], traits: '', status: 'alive', at: bath, created: { turn: 1, minute: 0 }, card: {} } } },
    { t: 'scene.entered', d: { id: 'npc.bren', band: 'SHORT' } },
    { t: 'party.member', d: { who: 'npc.bren', mode: 'follow', standard: true, combat: false, watch: false, at: bath, previous: 0 } }
);
const player = '*i walk with Bren to the lantern-stone seller, then i go on alone to the physiker*';
const plan = [
    { seq: 1, type: 'go', to: lantern, quote: 'i walk with Bren to the lantern-stone seller' },
    { seq: 2, type: 'go', to: physiker, quote: 'then i go on alone to the physiker' }
];
const prose = "Alaric walked with Bren up the lane to the lantern-stone seller's shop. He left Bren at the counter and went on alone down Tanner's Row to the physiker's shop, where a lean man in spectacles looked up from his mortar. A blue ceramic bowl rested at the physiker’s feet.";
const original = { scene: null, expected: { 1: { arrived: true }, 2: { arrived: true } }, deltas: [
    { seq: 1, type: 'arrive', at: lantern, with: ['Bren'], evidence: "walked with Bren up the lane to the lantern-stone seller's shop", step: 1 },
    { seq: 2, type: 'time', during: 'travel', minutes: 10, evidence: "went on alone down Tanner's Row" },
    { seq: 3, type: 'arrive', at: physiker, evidence: "went on alone down Tanner's Row to the physiker's shop", step: 2 },
    { seq: 4, type: 'person.new', ref: 'the physiker', name: null, role: 'physiker', desc: ['lean man in spectacles'], present: true, evidence: 'a lean man in spectacles looked up from his mortar' },
    { seq: 5, type: 'object.new', name: bowl, kind: 'resource', qty: 1, holder: 'here' }
] };
const bowlIn = state => Object.values(state.objects).find(object => object.name === bowl);
async function run(report) {
    const turn = await playTurn(prefix, player, prose, {
        plan: [PLAN(plan)], extract: [EXTRACT(report), { ...EXTRACT(report), purpose: 'extract_repair' }]
    });
    const output = await observe(turn.chat, turn.x);
    assertAK1(output);
    assertAK2(output);
    return {turn, output};
}
const withoutSecond = () => ({ ...structuredClone(original), deltas: structuredClone(original.deltas.filter(d => d.seq !== 3)) });
const takeId = 'obj.t62.blue_ceramic_bowl';
async function take(turn) {
    const follow = await playTurn(turn.chat, '*i take the blue ceramic bowl*', 'Alaric reached for the bowl.', {
        plan: [PLAN([{seq: 1, type: 'take', object: takeId, quote: 'i take the blue ceramic bowl'}])],
        extract: [EXTRACT({scene: null, expected: {}, deltas: []})]
    });
    return foldChat(follow.chat).state;
}

test('two chosen walks: the actual second stop enables TAKE, an absent second stop cannot feed TAKE at the first one', async () => {
    const full = await run(original);
    assert.equal(full.output.reloaded.scene.at, physiker);
    assert.equal(bowlIn(full.output.reloaded).holder.loc, physiker);
    assert.equal(full.output.reloaded.scene.present.includes('npc.bren'), false);
    assert.deepEqual(bowlIn(await take(full.turn)).holder, {entity:'pc'});

    const partial = withoutSecond();
    partial.expected[2].arrived = false;
    const acknowledged = await run(partial);
    assert.equal(acknowledged.output.state.scene.at, lantern);
    assert.equal(bowlIn(acknowledged.output.state), undefined, 'an honest missed receipt does not place the bowl');
    const {turn, output} = await run(withoutSecond());
    assert.equal(output.reloaded.scene.at, lantern);
    assert.ok(output.reloaded.scene.present.includes('npc.bren'));
    assert.equal(bowlIn(output.reloaded), undefined);
    assert.equal(output.record.end.dropped['object.new'], 1);
    assert.deepEqual(output.record.end.missed.map(m => m.to), [physiker]);
    assert.deepEqual(turn.asked.extract, ['extract', 'extract_repair']);
    // The attempted same TAKE by id is absent from the planner's catalogue and can't transfer
    // the missing prop. Its planner may request its ordinary repair on the now-invalid id.
    const follow = await playTurn(turn.chat, '*i take the blue ceramic bowl*', 'He found nothing to pick up.', {
        plan: [PLAN([{seq:1,type:'take',object:{new:bowl},quote:'i take the blue ceramic bowl'}])],
        extract: [EXTRACT({scene:null,expected:{1:{taken:false}},deltas:[]})]
    });
    assert.equal(bowlIn(foldChat(follow.chat).state), undefined);
    assert.equal(foldChat(turn.chat,turn.u).state.scene.at, bath);
});

test('missing leg preserves a marked independent effect at the previous visit, rejects a nonexistent stop and an inconsistent place', async () => {
    for (const [stop, scene, kept] of [[1,null,true],[1,physiker,false],[3,null,false],[0,null,false]]) {
        const report = withoutSecond();
        Object.assign(report.deltas.at(-1), { stop, scene });
        const {output} = await run(report);
        assert.equal(output.reloaded.scene.at, lantern);
        assert.equal(bowlIn(output.reloaded)?.holder.loc ?? null, kept ? lantern : null);
    }
});

test('observations follow the subject across its one reported visit; ambiguous repetitions, money, time and remote sightings retain their order', () => {
    const s = {scene:{at:'a'},places:Object.fromEntries(['a','b','c'].map(id=>[id,{id,name:id,kind:'site',parent:null}]))};
    const at = {seq:4,type:'arrive',at:'b'};
    const person = {seq:2,type:'person.new',ref:'n',at:'b',present:true};
    const range = {seq:1,type:'position',who:'n'};
    const aware = {seq:3,type:'aware',who:'n'};
    const order = ds => sceneSteps(ds,'a',s,null,true).map(row=>row.d.seq);
    assert.deepEqual(order([range,person,aware,at]), [4,2,1,3]);
    assert.deepEqual(order([person,{seq:3,type:'coin.gift'},at]),[2,3,4]);
    assert.deepEqual(order([person,{seq:3,type:'time'},at]),[2,3,4]);
    assert.deepEqual(order([{...person,present:false},at]),[2,4]);
    const returnVisit = [at,{seq:5,type:'arrive',at:'c'},{seq:6,type:'arrive',at:'b'}];
    assert.deepEqual(order([person,...returnVisit]),[2,4,5,6]);
    assert.deepEqual(order([{...person,stop:4},...returnVisit]),[4,2,5,6]);

    const wrong = sceneSteps([{...person,stop:4},{...aware,stop:0},at],'a',s,null,true);
    assert.match(wrong.find(row=>row.d.seq===3).error,/different stops/);
    const duplicated = sceneSteps([{...person,stop:4},at,{...at}],'a',s,null,true);
    assert.match(duplicated[0].error,/unique sequence/);
});
