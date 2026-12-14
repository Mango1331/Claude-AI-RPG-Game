// Ported from K3 (ac67d8aa, tests/v4/consolidated_search.test.js) with Arch-Paket 3 (§13.4.5, §13.9): the hunt's quarry
// (quarry.js, simplified: rolled before the reply, the animal with its id in the area, or a trail), on the area model.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { availableActions } from '../../src/action_input.js';
import { foldChat, rec } from '../../src/host.js';
import { defeatTally } from '../../src/v4/guild.js';
import { persistView } from '../../src/v4/persist_view.js';
import { content, playTurn, PLAN, EXTRACT } from '../helpers/movement_chain.js';
import { areaChat } from '../helpers/area_model.js';

const original = JSON.parse(gunzipSync(readFileSync(new URL('./fixtures/user26_286_originals.json.gz', import.meta.url))));
// ADAPTED (Arch-P3, area model): User26 was recorded before the area model (the serpents a population of the verge site, no
// Umland around Ashbridge); the prefix is the recording carried over to it (tests/helpers/area_model.js areaChat): the
// verge lies in Ashbridge's countryside, the area its serpents live in, and the population is named by its key there
const prefix = areaChat(original.chat, (c) => foldChat(c), 23).slice(0,23);
const full = JSON.parse(original.answers[33].content);
const clock = { ...full, deltas:full.deltas.filter(d => d.type === 'time') };
const culvert = 'loc.ashbridge.verge.culvert_where_the_ditch_deepens';
const umland = 'loc.ashbridge.umland';
const serpents = `${umland}#ditch serpent`;
const hall = 'loc.ashbridge.guild_hall';
const hunt = 'quest.thin_the_ditch_serpents_by_the_verge';
const step = (what, quote, seq = 1) => ({seq, type:'activity', kind:'search', what, quote});
const go = (to, quote) => ({seq:1, type:'go', to, quote});
const arrive = (at, evidence) => ({seq:1,type:'arrive',at,evidence,step:1,open:true});
const state = chat => foldChat(chat).state;
const saved = chat => {
    const reloaded = foldChat(JSON.parse(JSON.stringify(persistView(chat))));
    assert.deepEqual(reloaded.errors,[]);
    assert.deepEqual(reloaded.state, state(chat));
    return reloaded.state;
};
const row = s => s.searches?.findLast(x => x.turn === s.turn);
const targets = s => availableActions(s,content).targets.map(a => a.id);
const trySearch = (what, quote, report=clock, chat=prefix, story=original.chat[24].mes) =>
    playTurn(chat,quote,story,{plan:[PLAN([step(what,quote)])],extract:report ? [EXTRACT(report)] : []});
async function scores(moderate, fn) {
    const was = content.rules.checks.difficulty_scores.moderate;
    content.rules.checks.difficulty_scores.moderate = moderate;
    try { return await fn(); } finally { content.rules.checks.difficulty_scores.moderate = was; }
}

test('User26: an actual hunt contact survives missing X, remains attackable, and contributes no passive PER, fight or quest kill',async()=>{
    for (const report of [clock,full,null]) {
        const t=await playTurn(prefix,original.chat[23],original.chat[24],{plan:[original.answers[31]],extract:report?[EXTRACT(report)]:[]});
        const s=saved(t.chat), r=row(s);
        assert.equal(r.result?.kind,'contact');
        assert.equal(r.quarry.population,serpents); // ADAPTED (Arch-P3, area model): the population's key in its area
        assert.deepEqual(targets(s),[r.result.ref]);
        assert.equal(s.entities[r.result.ref].source.why,'hunt');
        assert.equal(s.entities[r.result.ref].habitat,umland); // ADAPTED (Arch-P3, area model): its habitat, the area
        assert.equal(defeatTally(s,content,s.quests[hunt])[0].done,1);
        assert.equal(s.encounter,null);
        assert.ok(!s.deeds?.some(d=>d.thing===r.result.ref));
        assert.equal(s.clock.minute-state(prefix).clock.minute,report?10:15);
        assert.equal(rec(t.chat[t.u]).events.filter(e=>e.t==='entity.created').length,1);
        assert.equal(rec(t.chat[t.x]).events.filter(e=>e.t==='entity.created').length,0);
        assert.equal(state(t.chat.slice(0,t.u)).entities[r.result.ref],undefined);
    }
});

test('no English "for" required: the quoted action and its direct object select the animal; avoiding it or investigating its tracks grants no individual',async()=>{
    const positive=saved((await trySearch('the next ditch serpent','I search out the next ditch serpent')).chat);
    assert.equal(row(positive).result?.kind,'contact');
    const sign={seq:2,type:'thread',kind:'sign',status:'open',text:'Fresh ditch serpent tracks wind along the culvert edge.'};
    const observed=await trySearch('tracks of the ditch serpent','I examine the ditch serpent tracks',{...clock,deltas:[...clock.deltas,sign]});
    const s=saved(observed.chat);
    assert.equal(row(s).result?.kind,'trail');
    // ADAPTED (Arch-P3, simplified quarry): the trail is the engine's, decided with the roll before the reply (quarry.js
    // quarryTrail), not the sign the story tells afterwards; the story's sign stays a real thread of its own
    assert.equal(s.threads[row(s).result.ref].quarry,serpents);
    assert.ok(Object.values(s.threads).some(x => x.text === sign.text));
    assert.deepEqual(targets(s),[]);
    for (const quote of ['I avoid the ditch serpent','I wait for the ditch serpent','I scan its tracks','I search the tracks of the ditch serpent']) {
        const negative=saved((await trySearch('the ditch serpent',quote)).chat);
        assert.ok(!row(negative)?.result);
        assert.deepEqual(targets(negative),[]);
    }
});

test('the first search needs local evidence beyond a contract: an absent animal, a missing or ambiguous source cannot create a new participant',async()=>{
    const source=structuredClone(prefix);
    // Remove the recorded local kill only; a still living member outside this visit also cannot be pulled back.
    const msg=source.at(-1), before=state(source);
    // ADAPTED (Arch-P3, area model): the recorded kill is the serpent whose habitat is the area (no population_at)
    const dead=Object.values(before.entities).find(e=>e.habitat===umland && /ditch serpent/.test(e.species||'') && e.status==='dead');
    assert.ok(dead);
    msg.extra.avereth.events.push({t:'entity.status',d:{id:dead.id,status:'alive'}},{t:'scene.left',d:{id:dead.id}});
    const t=await trySearch('the ditch serpent','I search out the ditch serpent',clock,source);
    // ADAPTED (User30 .289 B2, C30-05; user decision: those of a population that got away are found again, as they were):
    // the living member outside this visit is the one his hunt comes upon – the same individual, never a new participant
    // (until .289 no animal at all). No new one is made while it lives
    const s=saved(t.chat);
    assert.deepEqual(targets(s),[dead.id]);
    assert.equal(Object.keys(s.entities).length,Object.keys(before.entities).length,'nobody new');
});

test('a later search has no right at the departure: the same winning destination die only materialises its animal after arrival',async()=>{
    const back=await playTurn(prefix,'I go to the guild hall','I walked into the guild hall.',{plan:[PLAN([go(hall,'I go to the guild hall')])],extract:[EXTRACT({scene:hall, expected:{1:{arrived:true}},deltas:[arrive(hall,'walked into the guild hall')]})]});
    assert.equal(state(back.chat).scene.at,hall);
    const cmd=[go(culvert,'I walk to the culvert'),step('the ditch serpent','I search out the ditch serpent',2)];
    const text=cmd.map(c=>c.quote).join(', then ');
    const run=report=>playTurn(back.chat,text,'I walked to the culvert and searched the bank.',{plan:[PLAN(cmd)],extract:[EXTRACT(report)]});
    const empty=saved((await run({scene:null,expected:{1:{arrived:false},2:{minutes:10}},deltas:[]})).chat);
    assert.equal(empty.scene.at,hall);
    assert.ok(!row(empty));
    assert.deepEqual(targets(empty),[]);
    const yes=saved((await run({scene:culvert,expected:{1:{arrived:true},2:{minutes:10}},deltas:[arrive(culvert,'walked to the culvert')]})).chat);
    assert.equal(yes.scene.at,culvert);
    assert.equal(row(yes).result?.kind,'contact');
    assert.ok(targets(yes).includes(row(yes).result.ref));
    // ADAPTED (Arch-P3): K3's pulse.sought_at is not ported (not named by the spec); the search held for the arrival
    // and resolved on it carries its quarry and result in its check record
    assert.equal(row(yes).quarry.population,serpents);
});

test('an unrelated local sign remains a real thread and is never the requested population trail', async () => {
    const sign = { seq:2, type:'thread', kind:'sign', status:'open', text:"Fresh badger tracks wind along the culvert edge." };
    const t = await trySearch('tracks of the ditch serpent', 'I examine the ditch serpent tracks',
        { ...clock, deltas:[...clock.deltas,sign] }, prefix, sign.text);
    const s = saved(t.chat);
    assert.ok(Object.values(s.threads).some(x => x.text === sign.text));
    assert.equal(row(s).quarry.goal, 'evidence');
    // ADAPTED (Arch-P3, simplified quarry): the successful search's trail is the engine's own of the serpents (decided
    // before the reply), never the story's badger sign
    assert.equal(row(s).result?.kind, 'trail');
    assert.equal(s.threads[row(s).result.ref].quarry, serpents);
    assert.notEqual(s.threads[row(s).result.ref].text, sign.text);
    assert.deepEqual(targets(s), []);
});

test('one GO to a hunt habitat tells the narrator its precise arrival condition, even without a search', async () => {
    const back = await playTurn(prefix, 'I go to the guild hall', 'I walked into the guild hall.',
        { plan:[PLAN([go(hall,'I go to the guild hall')])], extract:[EXTRACT({scene:hall, expected:{1:{arrived:true}}, deltas:[arrive(hall,'walked into the guild hall')]})] });
    const text = 'I go to the culvert';
    const onlyGo = [PLAN([go(culvert,text)])];
    for (const reached of [false, true]) {
        const t = await playTurn(back.chat,text,reached ? 'I walked to the culvert.' : 'I remain at the hall.',
            {plan:onlyGo, extract:[EXTRACT({ scene:reached ? culvert : null, expected:{1:{arrived:reached}}, deltas:reached ? [arrive(culvert,'walked to the culvert')] : [] })]});
        const s = saved(t.chat);
        assert.equal(s.scene.at,reached ? culvert : hall);
        // ADAPTED (Arch-P3): K3's pulse.sought_at is not ported (not named by the spec); the GO seeks the population of
        // the area it leads into (pulse.sought, by its key)
        assert.ok(s.last.outcome.auth.pulse.sought.some(x=>x.population === serpents));
        // ADAPTED (Arch-P3, area model): the population is the area's (Ashbridge's countryside), and this GO is a local
        // step inside it, no travel leg: the exception holds where he actually is. K3's per-destination arrival condition
        // (pulse sought_at) is not ported; a travel leg still says "only once he has actually reached" (envelope.js)
        assert.match(t.prep.context.text, /ditch serpent of Ashbridge countryside he is seeking, where he actually is/i);
        assert.equal(row(s), undefined);
        assert.deepEqual(targets(s), []);
    }
});

// ADAPTED (N10-01, ENT-443): until N9 this case was "a failed hunt finds no animal" – an ordinary hunt has no roll any more,
// so it cannot fail. What stays protected: the engine fixes the one quarry (its id, its values), the story's own serpent
// of the same population is no second one, and finding it opens no fight (no auto-attack, no auto-defeat)
test('an ordinary hunt rolls nothing: where every check would fail it still finds its quarry, one animal, and no fight opens', async () => {
    const pulse = content.rules.pulse.force;
    content.rules.pulse.force = { open:false };
    try {
        await scores(100000, async () => {
            const animal = { ...full.deltas.find(d=>d.type === 'creature.new'), seq:2 };
            delete animal.population;
            const t = await trySearch('the ditch serpent','I search out the ditch serpent',
                {...clock, deltas:[...clock.deltas,animal]});
            const s = saved(t.chat);
            const check = rec(t.chat[t.u]).events.filter((e) => e.t === 'check.recorded').map((e) => e.d);
            assert.deepEqual(check.map((c) => [c.hunt, c.stat, c.roll]), [[true, null, null]], 'a hunt record, no roll');
            assert.equal(row(s).success,true);
            assert.equal(row(s).quarry.population,serpents);
            assert.equal(row(s).result?.kind,'contact');
            assert.equal(s.encounter,null);
            assert.equal(Object.values(s.entities).filter((e) => e.kind === 'creature' && e.status !== 'dead' && s.scene.present.includes(e.id)).length, 1, 'one serpent');
        });
    } finally { content.rules.pulse.force = pulse; }
});

test('after a local kill the whole utterance can select the known next quarry without a verb; an extractor/planner substring cannot choose it', async () => {
    const target = 'The next ditch serpent.';
    const positive = saved((await trySearch('the next ditch serpent',target)).chat);
    assert.equal(row(positive).result?.kind,'contact');
    assert.deepEqual(targets(positive),[row(positive).result.ref]);
    assert.equal(positive.encounter,null);
    assert.equal(defeatTally(positive,content,positive.quests[hunt])[0].done,1);
    const negative = 'I wait for the next ditch serpent to leave.';
    for (const quote of [negative, 'for the next ditch serpent', 'the next ditch serpent']) {
        const t = await playTurn(prefix,negative,'He waits quietly.',{
            plan:[PLAN([step('the next ditch serpent',quote)])], extract:[EXTRACT(clock)] });
        const s = saved(t.chat);
        assert.equal(row(s).result,undefined,quote);
        assert.deepEqual(targets(s),[]);
    }
});
