import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { availableActions } from '../../src/action_input.js';
import { foldChat, rec } from '../../src/host.js';
import { defeatTally } from '../../src/v4/guild.js';
import { persistView } from '../../src/v4/persist_view.js';
import { content, playTurn, PLAN, EXTRACT } from '../helpers/movement_chain.js';

const original = JSON.parse(gunzipSync(readFileSync(new URL('./fixtures/user26_286_originals.json.gz', import.meta.url))));
const prefix = original.chat.slice(0,23);
const full = JSON.parse(original.answers[33].content);
const clock = { ...full, deltas:full.deltas.filter(d => d.type === 'time') };
const culvert = 'loc.ashbridge.verge.culvert_where_the_ditch_deepens';
const verge = 'loc.ashbridge.verge';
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

test('User26: an actual hunt contact survives missing X, remains attackable, and contributes no passive PER, fight or quest kill',async()=>{
    for (const report of [clock,full,null]) {
        const t=await playTurn(prefix,original.chat[23],original.chat[24],{plan:[original.answers[31]],extract:report?[EXTRACT(report)]:[]});
        const s=saved(t.chat), r=row(s);
        assert.equal(r.result?.kind,'contact');
        assert.equal(r.quarry.population,verge);
        assert.deepEqual(targets(s),[r.result.ref]);
        assert.equal(s.entities[r.result.ref].source.why,'hunt');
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
    assert.equal(s.threads[row(s).result.ref].text,sign.text);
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
    const dead=Object.values(before.entities).find(e=>e.population_at===verge && e.status==='dead');
    assert.ok(dead);
    msg.extra.avereth.events.push({t:'entity.status',d:{id:dead.id,status:'alive'}},{t:'scene.left',d:{id:dead.id}});
    const t=await trySearch('the ditch serpent','I search out the ditch serpent',clock,source);
    assert.deepEqual(targets(saved(t.chat)),[]);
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
    assert.ok(yes.last.outcome.auth.pulse.sought_at.some(x=>x.search===2&&x.at===culvert && x.population===verge));
});

test('an unrelated local sign remains a real thread and is never the requested population trail', async () => {
    const sign = { seq:2, type:'thread', kind:'sign', status:'open', text:"Fresh badger tracks wind along the culvert edge." };
    const t = await trySearch('tracks of the ditch serpent', 'I examine the ditch serpent tracks',
        { ...clock, deltas:[...clock.deltas,sign] }, prefix, sign.text);
    const s = saved(t.chat);
    assert.ok(Object.values(s.threads).some(x => x.text === sign.text));
    assert.equal(row(s).quarry.goal, 'evidence');
    assert.equal(row(s).result, undefined);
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
        assert.ok(s.last.outcome.auth.pulse.sought_at.some(x=>x.go === 1 && x.at === culvert && x.population === verge));
        assert.match(t.prep.context.text, /ditch serpent[^\n]*only once he has actually reached[^\n]*culvert[^\n]*never on the way there/i);
        assert.equal(row(s), undefined);
        assert.deepEqual(targets(s), []);
    }
});

test('a failed hunt rejects the same reported population by its accepted species alias as by its canonical place ID', async () => {
    const was = content.rules.checks.difficulty_scores.moderate;
    const pulse = content.rules.pulse.force;
    content.rules.pulse.force = { open:false };
    content.rules.checks.difficulty_scores.moderate = 100000;
    try {
        for (const population of [verge, 'ditch serpent']) {
            const animal = { ...full.deltas.find(d=>d.type === 'creature.new'), population, seq:2 };
            const t = await trySearch('the ditch serpent','I search out the ditch serpent',
                {...clock, deltas:[...clock.deltas,animal]});
            const s = saved(t.chat);
            assert.equal(row(s).success,false);
            assert.equal(row(s).quarry.population,verge);
            assert.equal(row(s).result,undefined);
            assert.deepEqual(targets(s),[],population);
            assert.equal(s.encounter,null);
            assert.ok(rec(t.chat[t.x]).rejected.some(d=>d.rule === 'hunt_contact'),population);
        }
    } finally { content.rules.checks.difficulty_scores.moderate = was; content.rules.pulse.force = pulse; }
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
