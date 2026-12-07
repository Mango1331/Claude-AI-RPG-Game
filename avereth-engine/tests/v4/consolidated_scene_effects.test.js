// R2: the published two-leg counterexample. Archived User24 prefix through M60; the
// player, planner, prose, report and Bren are synthetic (T4, movement_chain.test.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { playTurn, observe, PLAN, EXTRACT, assertAK1, assertAK2 } from '../helpers/movement_chain.js';
import { sceneSteps } from '../../src/v4/extract.js';
import { foldChat } from '../../src/host.js';
import { engineAt, loadRun } from '../../tools/replay/replay.mjs';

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
    assert.equal(bowlIn(await take(turn)), undefined, 'the guessed original object ID cannot be taken');
    const follow = await playTurn(turn.chat, '*i take the blue ceramic bowl*', 'He found nothing to pick up.', {
        plan: [PLAN([{seq:1,type:'take',object:{new:bowl},quote:'i take the blue ceramic bowl'}])],
        extract: [EXTRACT({scene:null,expected:{1:{taken:false}},deltas:[]})]
    });
    assert.equal(bowlIn(foldChat(follow.chat).state), undefined);
    assert.equal(foldChat(turn.chat,turn.u).state.scene.at, bath);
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
});

test('a later bare TAKE receipt cannot recreate the rejected second-stop prop; an actual local namesake and unrelated new goods remain available', async () => {
    const report = withoutSecond();
    report.deltas.at(-1).scene = physiker;
    const { turn } = await run(report);
    const bareTake = async (chat, name, deltas = []) => {
        const words = 'i take the ' + name;
        const t = await playTurn(chat, '*' + words + '*', 'Alaric reaches down to pick it up.', {
            plan: [PLAN([{seq:1,type:'take',object:{new:name},quote:words}])],
            extract: [EXTRACT({scene:null,expected:{1:{taken:true}},deltas})]
        });
        return { t, state: foldChat(t.chat).state };
    };
    const again = await bareTake(turn.chat, bowl);
    assert.equal(bowlIn(again.state), undefined, 'an unsupported yes cannot grant the second-stop object');
    const unrelated = await bareTake(again.t.chat, 'broken stave');
    assert.ok(Object.values(unrelated.state.objects).some(o=>o.name==='broken stave' && o.holder.entity==='pc'));
    assert.equal(bowlIn((await bareTake(unrelated.t.chat, bowl)).state), undefined, 'an intervening turn is no new source');
    const physical = await bareTake(turn.chat, bowl, [
        {seq:1,type:'object.new',holder:'here',scene:lantern,kind:'resource',name:bowl,qty:1},
        {seq:2,type:'object.move',object:{new:bowl},to:'pc',qty:1}
    ]);
    assert.deepEqual(bowlIn(physical.state)?.holder,{entity:'pc'}, 'a separate object actually recorded here');
    const found = await playTurn(turn.chat, '*i look around the counter*', 'Another blue ceramic bowl rests on this counter.', {
        plan: [PLAN([{seq:1,type:'look',quote:'i look around the counter'}])],
        extract: [EXTRACT({scene:lantern,expected:{},deltas:[{seq:1,type:'object.new',holder:'here',scene:lantern,name:bowl,qty:1,kind:'resource'}]})]
    });
    const local = bowlIn(foldChat(found.chat).state);
    assert.deepEqual(local?.holder,{loc:lantern});
    const held = await playTurn(found.chat, '*i take the blue ceramic bowl*', 'Alaric takes the bowl from this counter.', {
        plan: [PLAN([{seq:1,type:'take',object:local.id,quote:'i take the blue ceramic bowl'}])],
        extract: [EXTRACT({scene:null,expected:{},deltas:[]})]
    });
    assert.deepEqual(foldChat(held.chat).state.objects[local.id].holder,{entity:'pc'});
    const before = turn.chat.slice(0,turn.u);
    const clean = await bareTake(before, bowl);
    assert.deepEqual(bowlIn(clean.state)?.holder,{entity:'pc'}, 'removing the rejected reply also removes its constraint');
});

test('conflicting co-presence fields cannot place a merchant or make its offer available, including a departure', async () => {
    for (const departure of [true,false]) {
        const report = structuredClone(original);
        const actor = report.deltas.find(d=>d.type==='person.new');
        const id = 'npc.the_physiker';
        const offer = {type:'offer',seller:actor.ref,lines:[{what:'blue ink',kind:'goods',qty:1,price_cp:4,said:'four coppers'}]};
        if (departure) {
            report.deltas = [{...actor,at:bath,scene:physiker},offer,...report.deltas.filter(d=>d!==actor)];
            report.deltas.forEach((d,i)=>{d.seq=i+1;});
        } else {
            actor.at=physiker;
            actor.scene=lantern;
            report.deltas.push({...offer,seq:6});
        }
        const {output}=await run(report);
        assert.equal(output.reloaded.scene.at,physiker);
        assert.equal(output.reloaded.entities[id],undefined);
        assert.ok(output.record.rejected.some(r=>r.type==='person.new' && r.rule==='scene_context'));
        assert.ok(output.record.rejected.some(r=>r.type==='offer' && r.rule==='npc_continuity'),
            JSON.stringify(output.record.rejected));
        assert.ok(!Object.values(output.reloaded.offers).some(o=>o.seller===id));
    }
});

// Original Batch 17 #192. His journey succeeded; a failed introduction of Pimm can only
// block Pimm's perception. Independent evidence in the timber yard remains available.
test('a rejected subject at the reached wharves cannot cancel an independent quest report', async () => {
    const E = await engineAt();
    const run = loadRun('b17-warrior');
    for (const freshEvidence of [false,true]) {
        const chat = run.chat.slice(0,193);
        chat[192] = structuredClone(chat[192]);
        delete chat[192].extra.avereth;
        const report = JSON.parse(run.answers[192][0].content);
        if (freshEvidence) report.deltas.find(d=>d.type==='quest.progress').objective = 'Fresh chewings visible on the far face of the log';
        E.runtime.processReplyAny(chat,192,E.content,{});
        await E.runtime.runExtraction(chat,192,E.content,async () => JSON.stringify(report));
        const record = E.host.rec(chat[192]);
        assert.ok(record.rejected.some(r=>r.type==='aware' && r.rule==='npc_continuity'));
        assert.ok(!record.rejected.some(r=>r.type==='quest.progress'),JSON.stringify(record.rejected));
        assert.equal(record.events.some(e=>e.t==='quest.progressed' && e.d.id==='quest.wharf_wasp_cull_at_the_timber_yards'),freshEvidence,
            'the archived objective is already open; a newly reported independent observation is booked');
    }
});

// Original Quill .244 #86: one confirmed arrival at the Guild hall, then an unconfirmed
// second GO to its manual counter. The clerk is already present at the confirmed visit.
test('Quill #86 keeps the known clerk’s price at the reached hall, and keeps the remaining way open', async () => {
    const E = await engineAt();
    const archive = file => JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../replay/modern/'+file+'.json.gz',import.meta.url))));
    const run = archive('openrouter-20261127-quill-244');
    const messages = archive('messages');
    const original = JSON.parse(run.cases[86][0].content);
    const guild = original.scene;
    const clerk = original.deltas.find(d=>d.type==='offer').seller;
    async function replay(report) {
        const chat = run.messages.slice(0,87).map(id=>messages[id]);
        chat[86] = structuredClone(chat[86]);
        delete chat[86].extra.avereth;
        let supplied = false;
        E.runtime.processReplyAny(chat,86,E.content,{});
        await E.runtime.runExtraction(chat,86,E.content,async ()=>{
            if (supplied) throw new Error('there is no recorded repair');
            supplied = true;
            return JSON.stringify(report);
        });
        const record = E.host.rec(chat[86]);
        const state = foldChat(chat).state;
        assert.equal(state.scene.at,guild);
        assert.ok(state.scene.present.includes(clerk));
        assert.ok(record.rejected.some(r=>r.rule==='arrival_evidence' && r.seq===2));
        return record;
    }
    const booked = await replay(original);
    const offered = booked.events.find(e=>e.t==='offer.created')?.d.offer;
    assert.equal(offered?.seller,clerk);
    assert.equal(offered?.at,guild);
    assert.ok(booked.events.some(e=>e.t==='offer.closed' && e.d.status==='repriced'));
    assert.ok(booked.events.some(e=>e.t==='fact.asserted' && e.d.fact.s===clerk));
    assert.ok(!booked.rejected.some(r=>['enter','offer','fact'].includes(r.type)));
    // The global setting alone is not local authority, even when it names a confirmed visit.
    const withoutSeller = structuredClone(original);
    withoutSeller.deltas.find(d=>d.type==='offer').seller = 'npc.npcbonetrader'; // known away, at the market square
    withoutSeller.deltas.push({seq:5,type:'object.new',holder:'here',kind:'resource',name:'blue ceramic bowl',qty:1});
    const refused = await replay(withoutSeller);
    assert.ok(refused.rejected.some(r=>r.type==='offer' && r.rule==='scene_context'));
    assert.ok(refused.rejected.some(r=>r.type==='object.new' && r.rule==='scene_context'));
    const elsewhere = await replay({...original,scene:'loc.alderwatch'});
    assert.ok(elsewhere.rejected.some(r=>r.type==='offer' && r.rule==='scene_context'));
});

test('a reached visit admits its local effects when an absent companion is refused', async () => {
    const source = structuredClone(prefix);
    const potter = 'npc.absent_potter';
    source.at(-1).extra.avereth.events.push({
        t: 'entity.created',
        d: { entity: {
            id: potter, kind: 'npc', name: 'Potter', descriptors: ['potter'], traits: '',
            status: 'alive', at: bath, created: { turn: 1, minute: 0 }, card: {}
        } }
    });
    const report = structuredClone(original);
    report.deltas.find(d => d.seq === 3).with = [potter];

    const turn = await playTurn(source, player, prose, {
        plan: [PLAN(plan)],
        extract: [EXTRACT(report), { ...EXTRACT(report), purpose: 'extract_repair' }]
    });
    const output = await observe(turn.chat, turn.x);
    assertAK1(output);
    assertAK2(output);
    const state = output.reloaded;
    assert.equal(state.scene.at, physiker);
    assert.ok(output.record.rejected.some(r => r.type === 'arrive' && r.rule === 'world_rule'));
    assert.ok(!state.scene.present.includes(potter));
    assert.equal(state.entities[potter].at, bath);
    assert.equal(bowlIn(state)?.holder.loc, physiker);
    assert.ok(state.scene.present.some(id => state.entities[id]?.descriptors?.includes('lean man in spectacles')));
});

test('Thornhollow #74: keep only the words actually heard in the village while the lodging remains unreached', async () => {
    const E = await engineAt();
    const run = loadRun('b19-warrior'), index = 74;
    const original = JSON.parse(run.answers[index][0].content);
    // The full old-format extract is retained. The variants alter only the source evidence.
    const { rec } = E.host;
    async function replay(change, barred = false) {
        const chat = run.chat.slice(0,index + 1);
        chat[index] = structuredClone(chat[index]);
        delete chat[index].extra.avereth;
        if (barred) {
            chat[index - 1] = structuredClone(chat[index - 1]);
            const player = rec(chat[index - 1]);
            const town = 'loc.thornhollow', room = 'loc.thornhollow.guest_room';
            const since = { turn: 1, minute: 0 };
            player.events.unshift(
                {t:'place.created',d:{place:{id:town,name:'Thornhollow',kind:'settlement',parent:'realm.valedorn_crown'}}},
                {t:'place.created',d:{place:{id:room,name:'Guest room',kind:'interior',parent:town}}},
                {t:'feature.set',d:{feature:{id:'feat.bolt',name:'Bolted door',at:room,kind:'obstacle',status:'active',hidden:false,since,history:[]}}},
                {t:'link.set',d:{link:{id:'link.door',name:'Bolted door',a:town,b:room,both:true,hidden:false,feature:'feat.bolt',by:'reply',since}}});
            Object.assign(player.events.find(e=>e.t==='outcome.recorded').d.outcome.auth.gos[1], {to:room,newName:null});
        }
        const report = structuredClone(original);
        chat[index].mes = change?.(chat[index].mes, report) || chat[index].mes;
        E.runtime.processReplyAny(chat,index,E.content,{});
        await E.runtime.runExtraction(chat,index,E.content,async () => JSON.stringify(report));
        const record = rec(chat[index]);
        const state = foldChat(JSON.parse(JSON.stringify(chat))).state;
        assert.equal(state.places[state.scene.at].name, 'Thornhollow');
        assert.ok(!state.scene.present.includes('npc.npcthornhollow_water_woman'));
        return record.events.find(e => e.t === 'thread.set' && e.d.thread.text.includes('fourth one this season'))?.d.thread;
    }
    const heard = await replay();
    assert.equal(heard?.kind,'rumor');
    assert.match(heard.text,/fourth one this season/);
    assert.doesNotMatch(heard.text,/argument|boots scraped/,'no invented knowledge from the annotation around the actual words');
    for (const change of [
        p => p.replace("From the inn's doorway a man's voice carried out mid-argument", 'Behind the shut door, where nobody outside heard them, two men spoke quietly'),
        p => p.replace("From the inn's doorway a man's voice carried out mid-argument", 'He imagined that a voice carried out of the doorway'),
        p => p.replace("From the inn's doorway a man's voice carried out mid-argument", 'From the doorway a man said that earlier a voice carried out'),
        (p, r) => {r.deltas.at(-1).scene = r.deltas.find(d=>d.type==='place.reported').place; return p;},
        (p, r) => {r.deltas.at(-1).text = '“fourth one this season and tomorrow the guild will pay twenty.”'; return p;},
        (p, r) => {r.expected[2].arrived = true; return p;},
    ]) assert.equal(await replay(change),undefined,String(change));
    assert.equal(await replay(null, true), undefined, 'a mechanically blocked next threshold supplies no source');
    // The same evidence structure in another voice need not describe a doorway or a man.
    assert.equal((await replay(p => p.replace("From the inn's doorway a man's voice carried out mid-argument", 'At the pump Alaric heard a woman say')))?.kind,'rumor');
});
