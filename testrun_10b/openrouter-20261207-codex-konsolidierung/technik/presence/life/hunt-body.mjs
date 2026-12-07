// Run at the integrated product. Sources are archived User26 (quarry) and User24 (no hunt).
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
const engine = process.argv[2];
const load = name => import(pathToFileURL(path.resolve(engine, name)));
const fixture = file => JSON.parse(gunzipSync(readFileSync(path.resolve(engine, 'tests/v4/fixtures', file))));
const { PLAN, EXTRACT, content, playTurn } = await load('tests/helpers/movement_chain.js');
const { foldChat, rec } = await load('src/host.js');
const { persistView } = await load('src/v4/persist_view.js');
const { peopleModel } = await load('src/ui/model/people.js');
const { availableActions } = await load('src/action_input.js');
const { defeatTally } = await load('src/v4/guild.js');
const archive = fixture('user26_286_originals.json.gz');
const prefix = archive.chat.slice(0, 23);
const answer = JSON.parse(archive.answers[33].content);
const time = answer.deltas.find(d => d.type === 'time');
const animal = answer.deltas.find(d => d.type === 'creature.new');
const hunt = 'quest.thin_the_ditch_serpents_by_the_verge';
const folded = chat => {
    const live = foldChat(chat), persisted = foldChat(JSON.parse(JSON.stringify(persistView(chat))));
    assert.deepEqual(persisted.errors, []);
    assert.deepEqual(persisted.state, live.state);
    return live.state;
};
const targets = state => availableActions(state,content).targets.map(a => a.id);
const tally = state => defeatTally(state, content, state.quests[hunt])[0];
const bodies = state => Object.values(state.entities).filter(e => e.source?.found_dead).map(e => e.id);
const withHunt = (message, deltas) => playTurn(prefix, archive.chat[23], message, {plan:[archive.answers[31]], extract:[EXTRACT({...answer,deltas})]});
const control = await withHunt(archive.chat[24], [time]);
const booked = folded(control.chat);
const quarry = booked.searches.findLast(s => s.turn === booked.turn).result.ref;
const before = folded(prefix);
const quote = 'A dead ditch serpent lay on the bank.';
const body = { ...animal, across:null, stronger:null, found_dead:quote, desc:['a rigid coil in the reeds'] };
const outcomes = {};
for (const [variant, ref] of Object.entries({canonical:quarry, extracted_alias:'mon.unfamiliar_river_snake'})) {
    const report = [{ ...body, ref }, {seq:3,type:'fact', s:ref, p:'status', o:'dead'}];
    const turn = await withHunt(`${time.evidence}. ${quote}`, [time, ...report]);
    const state = folded(turn.chat), receipt = rec(turn.chat[turn.x]);
    const playerEvents = rec(turn.chat[turn.u]).events;
    assert.deepEqual(state.entities[quarry], booked.entities[quarry]);
    assert.deepEqual(Object.keys(state.entities).sort(), Object.keys(booked.entities).sort());
    assert.deepEqual(targets(state), [quarry]);
    assert.equal(state.encounter,null);
    assert.deepEqual(tally(state),tally(before));
    assert.deepEqual(bodies(state),bodies(before));
    assert.equal(playerEvents.filter(e => e.t === 'entity.created').length,1);
    assert.ok(!receipt.events.some(e => ['entity.created','entity.status','quest.progressed','xp.awarded'].includes(e.t)));
    assert.ok(receipt.rejected.some(r => r.seq === 2 && r.rule === 'hunt_contact'));
    outcomes[variant] = {extractorRef:ref, quarry, rawStatus:state.entities[quarry].status, bornTo:state.entities[quarry].source.why,
      actorTargets:targets(state), localNewBodies:bodies(state), previousTally:tally(before), finalTally:tally(state),
      createdByPlayer:playerEvents.filter(e=>e.t==='entity.created').length, createdByReply:receipt.events.filter(e=>e.t==='entity.created').length,
      rejected:receipt.rejected, encounter:state.encounter, persisted:true};
}
const otherCampaign = fixture('user24_originals.json.gz').chat.slice(1,62);
const separate = await playTurn(otherCampaign, '*I look around*', quote, {plan:[PLAN([])], extract:[EXTRACT({scene:null,expected:{},deltas:[{...body,seq:1, scene:null,ref:'mon.separate_ditch_serpent',population:'independent'}]})]});
const free = folded(separate.chat);
const found = bodies(free);
assert.equal(found.length,1);
const corpse = free.entities[found[0]];
assert.equal(corpse.status,'dead');
assert.equal(corpse.at,free.scene.at);
const card = peopleModel(free,content).find(c => c.id === corpse.id);
assert.ok(card?.dead && Object.values(card.actions).every(ok => !ok));
outcomes.outsideHunt = {id:corpse.id, status:corpse.status, place:corpse.at, card, persisted:true};
console.log(JSON.stringify(outcomes,null,2));
