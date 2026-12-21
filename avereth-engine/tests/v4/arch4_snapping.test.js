// Arch-Paket 4 (Fachplan §13.7.3, §13.8): snapping instead of rejection. A D/V/S line whose reference or place does not
// fit is applied to the nearest fitting state (snapped: a diagnostic, never a refusal of the rest); a P line is never
// snapped: what it cannot identify stays an OPEN booking with the hint `open_p_identity`. The default arrival is booked
// before the lines, so a P handover from a person who was with him at the START of the turn still applies (replay
// b17-warrior#244, the bread); nobody else gains that. The dead line books a death the story shows (source narration)
// and credits no kill. Real path: the planner campaign of patch8_lib; every extractor answer is SYNTHETIC and written in
// the line contract (no adapter).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, GO } from './patch8_lib.js';
import { applyWorld } from '../../src/v4/world.js';
import { ownershipViolation } from '../../src/v4/ownership.js';
import { parseExtraction } from '../../src/v4/extract.js';
import { defeatTally } from '../../src/v4/guild.js';
import { truth } from '../../src/knowledge.js';

const content = await loadProductContent();
const HALL = 'loc.alderwatch.guild_hall';
const J = (...xs) => xs.map((x) => JSON.stringify(x)).join('\n');
const byName = (s, name) => Object.values(s.entities).find((e) => e.name === name);
/** One answer in lines, applied to a copy of the state (variants of one reply; the chat untouched). */
function lines(s, text, prose) {
    const ids = { places: Object.keys(s.places), quests: Object.keys(s.quests), objects: Object.keys(s.objects) };
    const p = parseExtraction(text, content.deltaVocab, ids, s.last?.outcome?.expected_keys || {}, { state: s });
    return applyWorld(structuredClone(s), content, p.value, { msg: 99, prose, invalid: p.rejected });
}
const moved = (r) => r.events.filter((e) => e.t === 'object.moved').map((e) => e.d.to?.entity || e.d.to);

/** Alaric meets Brakk and Orla at the Guild hall; Orla walks off; he sets off back to the verge (the GO is booked). */
async function leaving() {
    const g = await campaign(content);
    const verge = g.state().scene.at;
    await say(g, '*I walk to the Guild hall*', GO(HALL, 'I walk to the Guild hall'));
    await g.reply('He walked into the Guild hall. Brakk, a scarred mercenary, sat by the board; Orla, a clerk, worked the counter.', J(
        { type: 'person', ref: 'brakk', name: 'Brakk', role: 'mercenary', desc: ['scarred mercenary'], here: true, relevant: true },
        { type: 'person', ref: 'orla', name: 'Orla', role: 'Guild clerk', desc: ['young clerk'], here: true, relevant: true }));
    await say(g, '*I watch the counter*');
    await g.reply('Orla gathered her ledgers and left through the back door.', J({ type: 'gone', who: byName(g.state(), 'Orla').id }));
    await say(g, '*I walk back out to the verge*', GO(verge, 'I walk back out to the verge'));
    return { g, verge, brakk: byName(g.state(), 'Brakk').id, orla: byName(g.state(), 'Orla').id };
}

test('Arch-P4 snapping (b17-warrior#244): a handover by one present at the start of the turn applies after the default arrival', async () => {
    const { g, verge, brakk } = await leaving();
    const s = g.state();
    assert.ok(s.scene.present.includes(brakk), 'Brakk is with him when the turn starts');
    const r = lines(s, J({ type: 'object', ref: 'bread', name: 'loaf of bread', kind: 'item', qty: 1, holder: brakk }, { type: 'object_moved', object: 'bread', to: 'pc' }),
        'Brakk tossed him a loaf of bread on his way out. "For the road." He walked out of town to the verge.');
    assert.equal(r.state.scene.at, verge, 'the default arrival is booked');
    assert.ok(!r.state.scene.present.includes(brakk), 'Brakk stays at the hall');
    assert.deepEqual(moved(r), ['pc'], 'the bread is his (until Arch-P4: lost, the giver was no longer here)');
    assert.ok(!(r.hints || []).length);
});

test('Arch-P4 snapping: a giver with him neither at the start nor now stays an open P booking (open_p_identity), never snapped', async () => {
    const { g, orla } = await leaving();
    const s = g.state();
    assert.ok(!s.scene.present.includes(orla));
    const r = lines(s, J({ type: 'object', ref: 'bread', name: 'loaf of bread', kind: 'item', qty: 1, holder: orla }, { type: 'object_moved', object: 'bread', to: 'pc' }),
        'Orla tossed him a loaf of bread. He walked out of town to the verge.');
    assert.deepEqual(moved(r).filter((x) => x === 'pc'), [], 'no handover to him');
    assert.ok((r.hints || []).some((h) => h.kind === 'open_p_identity' && h.type === 'object.move'), JSON.stringify(r.hints));
    assert.ok(r.rejected.some((x) => x.rule === 'open_p_identity'));
    assert.ok(!(r.snaps || []).some((x) => x.type === 'object.move'), 'a P line is never snapped');
});

test('Arch-P4 snapping: a home without home_change snaps to the established home; the rest of the line stands', async () => {
    const { g, orla } = await leaving();
    const s = g.state();
    const home = s.entities[orla].home;
    assert.equal(home, HALL);
    const r = lines(s, J({ type: 'person', id: orla, home: 'loc.alderwatch', armed: 'a letter knife' }), 'He thought of Orla and the letter knife she kept at the counter.');
    assert.equal(r.state.entities[orla].home, HALL, 'a home changes only with home_change');
    assert.ok((r.snaps || []).some((x) => x.rule === 'home'), JSON.stringify(r.snaps));
    assert.ok(!r.rejected.some((x) => ['person', 'person.new'].includes(x.d?.type ?? x.delta?.type)), 'nothing of the line is refused');
    // with home_change the move is real
    const moved = lines(s, J({ type: 'person', id: orla, home: 'loc.alderwatch', home_change: 'moved' }), 'Orla had moved to a room in town.');
    assert.notEqual(moved.state.entities[orla].home, HALL);
});

test('Arch-P4 snapping: a halted way keeps him at the halt point; a place line he "enters" there is known, not his position', async () => {
    const { g } = await leaving();
    const s = g.state();
    const r = lines(s, J({ type: 'halt', step: 1, reason: 'a cart blocks the gate', minutes: 10 },
        { type: 'place', ref: 'stall', name: 'Pie Stall', kind: 'site', known: 'here', alaric_here: true }),
    'He got no further than the gate: a cart had overturned there. He ducked under the awning of a pie stall to wait.');
    assert.notEqual(r.state.scene.at, Object.keys(r.state.places).find((id) => r.state.places[id].name === 'Pie Stall'), 'not inside the stall');
    assert.ok((r.snaps || []).some((x) => x.rule === 'halt'), JSON.stringify(r.snaps));
    assert.ok(Object.values(r.state.places).some((p) => p.name === 'Pie Stall'), 'the place is known');
});

test('Arch-P4 dead line: a death the story shows is booked (source narration) and credits no kill of his', async () => {
    const g = await campaign(content);
    await say(g, '*I look around*');
    await g.reply('A grey wolf slinks out of the brush at the edge of the verge.', J({ type: 'creature', life:'alive', ref: 'wolf', species: 'grey wolf', anchor: 'wolf', desc: ['grey wolf'], here: true, threat: true }));
    const wolf = Object.values(g.state().entities).find((e) => e.kind === 'creature').id;
    await say(g, '*I look around*');
    await g.reply('Then he sees it: the wolf lies dead in the ditch, a hunter\'s arrow in its flank.', J({ type: 'dead', who: wolf, how: 'shot by a hunter' }));
    const s = g.state();
    const status = truth(s, wolf, 'status')[0];
    assert.equal(status?.o, 'dead');
    assert.equal(status.source?.kind, 'narration');
    const q = { id: 'quest.test.wolf', kind: 'guild_contract', status: 'active', history: [{ status: 'active', turn: 0 }], objectives: [{ verb: 'DEFEAT', qty: 1, what: 'wolf' }] };
    assert.equal(defeatTally(s, content, q)[0].done, 0, 'no kill credit for a death the story only shows');
    // control: the same death booked by the engine (a fight) counts
    const fought = structuredClone(s);
    for (const f of Object.values(fought.facts)) if (f.s === wolf && f.p === 'status') f.source = { kind: 'combat' };
    assert.equal(defeatTally(fought, content, q)[0].done, 1);
    // a dead line for no known being is a snap, nothing else changes
    const r = lines(s, J({ type: 'dead', who: 'the old miller' }), 'They say the old miller died last winter.');
    assert.ok((r.snaps || []).some((x) => x.rule === 'dead'));
    assert.ok(!r.events.some((e) => e.t === 'entity.status'));
});


// T1, Mara M236: a find can end at an interior of the place where he
// already stands. Its GO meeting is still a separate entry decision.
test('A find in the same room admits only its expected visitor under the ordinary entry rules', async () => {
    const g = await campaign(content);
    await say(g, '*I walk to the Guild hall*', GO(HALL, 'I walk to the Guild hall'));
    await g.reply('Orla worked the counter.', J({ type: 'person', ref: 'orla', name: 'Orla', role: 'clerk', here: true, relevant: true }));
    const orla = byName(g.state(), 'Orla').id;
    await say(g, '*I watch the counter*');
    await g.reply('Orla left through the back door.', J({ type: 'gone', who: orla }));
    await say(g, '*I look for the writing desk*', GO({ new: 'writing desk' }, 'I look for the writing desk'));
    const s = g.state();
    assert.equal(s.scene.at, HALL);
    assert.ok(!s.scene.present.includes(orla));
    const place = { type: 'place', ref: HALL, known: 'here', alaric_here: true };
    const evidence = 'Orla sat by the writing desk in the Guild hall.';
    const answer = { type: 'answer', step: '1', met: [{ who: orla, evidence }] };
    const got = lines(s, J(answer, place), evidence);
    assert.equal(got.state.scene.at, HALL);
    assert.equal(got.events.filter(e => e.t === 'scene.entered' && e.d.id === orla).length, 1);
    assert.ok(!lines(s, J(place), evidence).state.scene.present.includes(orla));
    const dead = structuredClone(s);
    dead.entities[orla].status = 'dead';
    assert.ok(!lines(dead, J(answer, place), evidence).state.scene.present.includes(orla));
    const event = { t: 'scene.entered', d: { id: orla } };
    assert.match(ownershipViolation({ kind: 'delta', type: 'place.reported' }, event, s), /wrote scene/);
});

test('U41 · a departure contact is not carried through the default GO by a bare here flag or tactical line', async () => {
    const {g,verge,brakk}=await leaving();
    const start=g.state();
    const contact={type:'person',id:brakk,here:true};
    const evidence='Brakk stamped the permit and stayed at his desk. Alaric reached the verge.';
    const stayed=lines(start,J(contact,{type:'position',who:brakk,band:'SHORT',cover:'none'},
        {type:'aware',who:brakk,level:'aware'}),evidence);
    assert.equal(stayed.state.scene.at,verge);
    assert.equal(stayed.state.entities[brakk].at,HALL);
    assert.ok(!stayed.state.scene.present.includes(brakk));
    assert.ok(!stayed.events.some(e=>e.t==='scene.entered' && e.d.id===brakk));
    const joined=lines(start,J({type:'answer',step:'1',with:[brakk]},contact),'Brakk accompanied him to the verge.');
    assert.ok(joined.state.scene.present.includes(brakk));
    assert.equal(joined.events.filter(e=>e.t==='scene.entered' && e.d.id===brakk).length,1);
    const met=lines(start,J({type:'answer',step:'1',met:[{who:brakk,evidence:'Brakk met him at the verge.'}]},contact),'Brakk met him at the verge.');
    assert.ok(met.state.scene.present.includes(brakk));
});

test('U41 · a wayside find cannot be booked at the unreached destination',async()=>{
    const {g,verge}=await leaving();
    const r=lines(g.state(),J({type:'halt',step:1,reason:'a cart blocks the gate',minutes:10},
        {type:'object',ref:'box',name:'oak box',kind:'item',qty:1,at:verge}),
        'At the gate an overturned cart stopped him. An oak box lay in the road.');
    assert.notEqual(r.state.scene.at,verge);
    const box=Object.values(r.state.objects).find(o=>o.name==='oak box');
    assert.ok(box);
    assert.deepEqual(box.holder,{loc:r.state.scene.at});
});
