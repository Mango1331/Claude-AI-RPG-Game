import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { actionPrefix, registrationClerks, validateActionSelection } from '../../src/action_input.js';
import { naturalText } from '../../src/action_text.js';
import { PLATE_ID, SLIP_DONE, slipId } from '../../src/v4/guild.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';

import { campaign, say, GO, ALDERWATCH } from './patch8_lib.js';
import { PERSON, whole } from './chain_lib.js';
import { registration } from '../../src/ui/stage/guild.js';
import { staffGuildDesk } from '../../src/v4/shop_staff.js';
import { portrait } from '../../src/ui/stage/portraits.js';
import { rig } from '../../src/ui/stage/rig.js';

const content = await loadProductContent();
const city = JSON.parse(gunzipSync(readFileSync(new URL('../ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios.s01_stadt.chat;
const clerk = 'npc.npcguild_clerk_ashbridge';
const quest = 'quest.clear_mossback_warrens_level_1';
const register = { kind: 'guild.register', clerk, fee: 20 };
const accept = { kind: 'quest.accept', quest };
const turnIn = { kind: 'quest.turn_in', quest };

function prefix(n) { return structuredClone(city.slice(0, n)); }

async function run(chat, selection, { open = false, ...change } = {}) {
    const rules = structuredClone(content);
    if (open) rules.rules.pulse.force = { open, kind: 'life' };
    const input = {
        selection: { id: 'selection', ...selection }, mode: 'hud_roleplay', base_revision: actionPrefix(chat),
        text: naturalText(selection, foldChat(chat).state, rules), generated: true, guildRoutine: true, ...change,
    };
    chat.push({ is_user: true, mes: input.text, extra: { avereth_action_input: input } });
    const calls = [];
    const opts = { llm: async ({ purpose }) => { calls.push(purpose); return ''; } };
    const result = await prepareGenerationAsync(chat, rules, opts);
    assert.deepEqual(calls, []);
    const events = rec(chat.at(-1)).events;
    const { state, errors } = foldChat(JSON.parse(JSON.stringify(chat)));
    assert.deepEqual(errors, []);
    if (result.action === 'panels') {
        chat.at(-1).is_system = true;
        const before = structuredClone(chat);
        const repeat = await prepareGenerationAsync(chat, rules, opts);
        assert.equal(repeat.action, 'abort');
        assert.equal(repeat.dirty, false);
        assert.deepEqual(chat, before);
        assert.equal(events.filter(e => e.t === 'turn.begun').length, 1);
    }
    return { result, events, state };
}

test('Stage Guild · a clerk takes the one canon fee and learns his name, no planner, narration or extraction', async () => {
    const { result, events, state } = await run(prefix(7), register);
    assert.ok(!events.some(e=>e.t==='pulse.rolled'));
    assert.equal(result.action, 'panels');
    assert.match(result.panels[0], /-20 Gold.*Novice.*Power Rank F.*Guild Plate/);
    assert.equal(state.entities.pc.sheet.gold, 30);
    assert.equal(state.guild.membership.rank, 'Novice');
    assert.equal(state.objects[PLATE_ID].holder.entity, 'pc');
    assert.equal(events.filter(e => e.t === 'transaction.completed').length, 1);
    assert.deepEqual(events.filter(e => e.t === 'knowledge.gained' && e.d.about === 'f.pc.name').map(e => e.d.who), [clerk]);
    assert.equal(validateActionSelection({ id: 'again', ...register }, state, content).ok, false);
});

test('Stage Guild · registration needs fresh permission, a living clerk, a hall and enough gold', async () => {
    const s = () => foldChat(prefix(7)).state;
    for (const edit of [st => { st.scene.awareness[clerk] = 'unaware'; }, st => { st.entities[clerk].status = 'dead'; },
        st => { st.entities.pc.sheet.gold = 19; }, st => { st.scene.present = []; }, st => { st.pending_combat = ['foe']; }]) {
        const state = structuredClone(s());
        edit(state);
        assert.equal(validateActionSelection({ id: 'check', ...register }, state, content).ok, false);
    }
    for (const [selection, change] of [[{ ...register, fee: 1 }], [{ ...register, clerk: 'pc' }],
        [register, { text: 'What does it cost?' }], [register, { generated: false }], [register, { guildRoutine: false }],
        [register, { base_revision: 'stale' }]]) {
        const { result, state } = await run(prefix(7), selection, change);
        assert.equal(result.action, 'not_executed');
        assert.equal(state.entities.pc.sheet.gold, 50);
        assert.equal(state.guild.membership, null);
    }
});

test('Stage Guild · a witnessed acceptance, a personal payout, XP, level and the final slip seal', async () => {
    const taken = await run(prefix(13), accept);
    assert.equal(taken.result.action, 'panels');
    assert.equal(taken.state.quests[quest].status, 'active');
    assert.equal(taken.state.objects[slipId({ id: quest })].holder.entity, 'pc');
    assert.ok(taken.events.some(e => e.t === 'knowledge.gained' && e.d.who === clerk && e.d.about === 'f.pc.accepted.' + quest));
    const paid = await run(prefix(67), turnIn);
    assert.equal(paid.result.action, 'panels');
    assert.match(paid.result.panels[0], /180 Gold.*900 XP.*Level 7/);
    assert.equal(paid.state.quests[quest].status, 'completed');
    assert.equal(paid.events.filter(e => e.t === 'quest.status' && e.d.id === quest && e.d.to === 'completed').length, 1);
    assert.deepEqual(paid.events.filter(e => e.t === 'transaction.completed' && e.d.quest === quest)
        .map(e => [e.d.from, e.d.to, e.d.gold]), [['guild', 'pc', 180]]);
    assert.equal(paid.state.entities.pc.sheet.gold, 224);
    assert.equal(paid.state.entities.pc.sheet.level, 7);
    assert.equal(paid.state.objects[slipId({ id: quest })].marks.at(-1).text, SLIP_DONE);
    assert.equal(validateActionSelection({ id: 'again', ...turnIn }, paid.state, content).ok, false);
});

test('Stage Guild · PULSE opening, authored prose and classic actions stay narrated', async () => {
    for (const [n, selection] of [[7, register], [13, accept], [67, turnIn]]) {
        const { result, events } = await run(prefix(n), selection, { open: true });
        assert.equal(result.action, 'context');
        assert.match(result.context.text, /PULSE/);
        assert.equal(events.filter(e => e.t === 'pulse.rolled' && e.d.open).length, 1);
        assert.equal(events.filter(e => e.t === 'turn.begun').length, 1);
    }
    assert.equal((await run(prefix(13), accept, { text: 'Could you tell me more?' })).result.action, 'context');
    assert.equal((await run(prefix(13), accept, { guildRoutine: false })).result.action, 'context');
});

const hall='loc.glassmere.guild_hall';
const arrival='The clerk looked up, finished her stamp, and set it down. “Morning. Registering, taking work, or turning something in?”';
const report=[{type:'answer',step:'1',with:null,met:null},
    {type:'place',ref:hall,name:'Guild hall',kind:'site',known:'here',alaric_here:true,function:'guild_hall'}]
    .map(x=>JSON.stringify(x)).join('\n');
const travel=g=>say(g,'I walk to the Glassmere Guild hall.',GO(hall,'I walk to the Glassmere Guild hall'));
async function glassmere(){
    const g=await campaign(content,{greeting:ALDERWATCH.replace('Alderwatch','Glassmere'),skills:'Waybinder: Flame Lance + Arcane Wave',seed:42});
    g.start=50;
    return g;
}

test('U39 · Glassmere, two place deltas, one visible clerk and one explicit payment',async()=>{
    const g=await glassmere();
    await travel(g);
    assert.deepEqual(g.state().scene.present,['pc']);
    assert.equal(registration({state:g.state(),content}),null);
    const {record}=await g.reply(arrival,report);
    assert.deepEqual(record.extraction.raw.expected,{1:{with:null,met:null}});
    assert.deepEqual(record.extraction.raw.deltas.map(d=>[d.type,d.seq,d.place]),[['place.reported',2,hall],['guild.branch',2,hall]]);
    assert.equal(record.events.at(-1).d.rejected,0);
    const s=g.state(),[id]=registrationClerks(s,content);
    assert.equal(s.scene.at,hall);
    assert.equal(Object.keys(s.quests).length,5);
    assert.ok(id);
    assert.deepEqual(s.scene.present,['pc',id]);
    assert.equal(s.entities.pc.sheet.gold,50);
    assert.equal(s.guild.membership,null);
    const npc=portrait(s,g.chat,{id,kind:'npc'},content);
    assert.match(npc.role,/clerk/i);
    assert.match(rig(npc),/data-joint="arm"/);
    whole(g,'arrival');
    let choice;
    const action=registration({state:s,content,typed:sel=>{choice=sel;}},id);
    assert.equal(action.disabled,false);
    action.run();
    assert.deepEqual(choice,{...register,clerk:id});
    const {events,state}=await run(g.chat,choice);
    assert.equal(state.entities.pc.sheet.gold,30);
    assert.equal(events.filter(e=>e.t==='guild.registered').length,1);
    assert.equal(events.filter(e=>e.t==='object.created'&&e.d.object.id===PLATE_ID).length,1);
    assert.equal(registration({state,content}),null);
    assert.equal(validateActionSelection({...choice,id:'again'},state,content).ok,false);
});

test('U39 · a folded synthetic .323 visit heals on free interaction and keeps the clerk across a name and a return',async()=>{
    const g=await glassmere();
    // Captured with the same scripted visit on cd2985d28. No personal chat.
    g.chat=JSON.parse(gunzipSync(readFileSync(new URL('../ui/fixtures/glassmere-323.json.gz',import.meta.url))));
    const old=structuredClone(g.chat);
    assert.deepEqual(g.state().scene.present,['pc']);
    await say(g,'I introduce myself at the counter.');
    await g.reply('The clerk nods.');
    const [id]=registrationClerks(g.state(),content);
    assert.ok(id);
    assert.deepEqual(g.chat.slice(0,old.length),old);
    await say(g,'I greet the registrar.');
    await g.reply('The registrar nods.',PERSON({ref:'registrar',role:'Guild registrar'}));
    assert.deepEqual(registrationClerks(g.state(),content),[id]);
    await say(g,'What is your name?');
    await g.reply('The clerk introduces herself as Mara.',PERSON({ref:'clerk',role:'Guild clerk',name:'Mara'}));
    assert.equal(g.state().entities[id].name,'Mara');
    await say(g,'I leave to the road.',GO('loc.glassmere.verge','I leave to the road'));
    await g.reply('You step outside.');
    assert.deepEqual(g.state().scene.present,['pc']);
    await travel(g);
    await g.reply(arrival,report);
    assert.deepEqual(registrationClerks(g.state(),content),[id]);
    assert.deepEqual(Object.keys(g.state().entities),['pc',id]);
    whole(g,'return');
});

test('U39 · supplied staff take precedence, no substitute for hidden, absent or unavailable people',async()=>{
    const g=await glassmere();
    await travel(g);
    await g.reply(arrival,report+'\n'+PERSON({ref:'clerk',role:'Guild clerk',name:'Mara'}));
    const s=g.state(),[id]=registrationClerks(s,content);
    assert.equal(s.entities[id].name,'Mara');
    assert.equal(Object.keys(s.entities).length,2);
    for(const edit of [x=>x.scene.concealed=[id],x=>x.scene.awareness[id]='unaware',
        x=>x.entities[id].status='dead',x=>x.pending_combat=['enemy'],x=>x.scene.at='loc.glassmere.verge',
        x=>{x.scene.present=['pc'];x.entities[id].at=hall;x.entities[id].away={where:null,since:0};},
        x=>{x.scene.present=['pc'];x.entities[id].at='loc.glassmere.verge';}]){
        const state=structuredClone(s);
        edit(state);
        staffGuildDesk(state,()=>assert.fail('created or exposed staff'),true);
        assert.equal(registration({state,content}),null);
    }
});
