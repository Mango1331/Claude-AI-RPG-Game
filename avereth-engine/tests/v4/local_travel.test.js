import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec, turnBlock } from '../../src/host.js';
import { localTravel, familiarWay } from '../../src/v4/local_travel.js';
import { staffedDesk } from '../../src/v4/shop_staff.js';
import { deskStaff, promotion } from '../../src/v4/guild.js';
import { guildActions } from '../../src/ui/stage/guild.js';
import { atlasModel } from '../../src/ui/stage/atlas-model.js';
import { voyagePlan, voyageResult } from '../../src/ui/stage/voyage-plan.js';
import { route, playHud, hall } from './walk_route.js';
import { validateActionSelection } from '../../src/action_input.js';

const content = await loadProductContent();
const local = await route(content,'visited');
const settings = {combatStage:true,travelNarration:'visited'};
const walk = to => ({kind:'go',move:'go',to});
const stateAt = i => foldChat(local.chat,i).state;
const town = 'loc.glassmere';
const clone = x => JSON.parse(JSON.stringify(x));

test('Stage on · first visits told, known return local, same clerk and world through hand-in and reload', async () => {
    const told = await route(content,'always');
    assert.deepEqual(told.steps.filter(s => s.kind === 'go').map(s => s.calls.length), [2,2,2]);
    assert.deepEqual(local.steps.filter(s => s.kind === 'go').map(s => s.calls.length), [2,2,0]);
    assert.match(local.steps.at(-2).panel,/ARRIVED .*45 min on the way .*10:56/);
    assert.match(local.steps.at(-1).panel,/Turned in .*30 Gold .*115 XP .*Level 2/);
    const before = stateAt(23), after = stateAt(25), events = rec(local.chat[23]).events;
    const plan = voyagePlan({state:before,content,events},walk(hall));
    assert.equal(plan.route.minutes,45);
    assert.equal(voyageResult(plan,{state:after,events}).status,'moved');
    const atlas = atlasModel(after,content);
    assert.equal(atlas.here,hall);
    assert.deepEqual(atlas.recent.slice(-2),[before.scene.at,hall]);
    assert.ok(guildActions({state:after,content}).some(a => a.kind === 'turn_in'));
    assert.equal(events.filter(e => e.t === 'pulse.rolled').length,1);
    assert.equal(events.filter(e => e.t === 'pulse.outcome').length,1);
    assert.equal(events.filter(e => e.t === 'time.advanced').length,1);
    assert.equal(events.filter(e => e.t === 'scene.moved').length,1);
    const [clerk] = deskStaff(stateAt(9));
    assert.ok(clerk.startsWith('npc.guild_desk_'));
    assert.deepEqual(deskStaff(after),[clerk]);
    const next = [...local.chat,{is_user:true,mes:'What else is on offer?',extra:{}}];
    assert.match(turnBlock(next,next.length-1,content).context.text,/BOOKED SINCE .*walked to .*Guild hall.*45 min/);
    const reloaded = foldChat(clone(local.chat));
    assert.deepEqual(reloaded.errors,[]);
    assert.deepEqual(reloaded.state,local.state);
    // Only the narrated episode has a reply index. Compare everything else.
    const expected = clone(told.state);
    const memory = expected.memories.find(m => m.kind==='episode' && m.msg===24);
    memory.id = memory.id.replace('.m24.ep','.ep');
    memory.msg = null;
    assert.deepEqual(clone(local.state),expected);
});

test('Repeated visits · board, membership and public employee survive town walks. An eligible promotion books once', async () => {
    const chat = clone(local.chat);
    const rules = structuredClone(content);
    rules.rules.pulse.force = {open:false};
    for (const [i,to] of [town,hall,town,hall].entries()) {
        const {record,state} = await playHud(chat,rules,settings,walk(to));
        assert.equal(!!record.travel_local,i>0);
        assert.equal(state.scene.at,to);
        if(to===hall)assert.deepEqual(deskStaff(state),deskStaff(local.state));
    }
    const s = foldChat(chat).state;
    assert.equal(Object.keys(s.entities).length,Object.keys(local.state.entities).length);
    assert.equal(promotion(s,content).eligible,false);
    const member = preparePromotion(chat);
    const p = promotion(member,rules);
    assert.ok(p.eligible,p.reason);
    const choice = {kind:'guild.promote',rank:member.guild.membership.rank};
    const promoted = await playHud(chat,rules,settings,choice);
    assert.equal(promoted.state.guild.membership.rank,p.next);
    assert.equal(promoted.record.events.filter(e=>e.t==='guild.promoted').length,1);
    assert.equal(validateActionSelection({...choice,id:'again'},promoted.state,rules).ok,false);
});

test('Leave unsafe, new, interrupted, ambiguous and edited walks to narration without speculative bookings', async () => {
    const orig = rec(local.chat[23]);
    const before = stateAt(23);
    assert.ok(familiarWay(before,content,hall));
    const [id] = deskStaff(local.state);
    for(const edit of [
        p=>p.input.generated=false, p=>p.input.text+=' slowly', p=>p.input.narrate=true,
        p=>p.input.selection.stealth=true, p=>p.input.mode='hud_free',
        p=>p.outcome.auth.pulse.open=true, p=>p.outcome.auth.pulse.halt=true,
        p=>p.outcome.auth.go.enter={gate:true}, p=>p.outcome.auth.gos.push({}),
        p=>p.outcome.resolutions.push({type:'take'}), p=>p.before.pending_combat=['x'],
        p=>p.before.party={members:{friend:{mode:'follow'}}}, p=>p.before.encounter={},
        p=>p.before.scene.history=[hall,town], p=>p.before.scene.passage={to:hall},
        p=>p.before.places[hall].dungeon={real:true}, p=>p.before.places[hall].rooms=true,
        p=>p.before.places[before.scene.at].dungeon={real:true},
        p=>p.before.scene.place='On the way to Glassmere',
        p=>p.outcome.auth.journey='quest.escort', p=>p.outcome.auth.go.journey='escort',
        p=>p.outcome.auth.go.guild_candidate=true,
        p=>p.before.places[hall].danger='dangerous', p=>p.before.scene.threats=['npc.foe'],
        p=>p.before.entities[id].away=true, p=>p.before.entities[id].status='dead',
        p=>p.before.entities[id].left=true, p=>p.before.entities[id].at=town,
        p=>p.before.entities.second={...p.before.entities[id],id:'second'},
        p=>delete p.before.entities[id],
    ]) {
        const events = clone(orig.events.slice(0,orig.events.findIndex(e=>e.t==='outcome.recorded')+1));
        const args = {before:clone(before),content,settings,input:clone(orig.action_input),r:{events},outcome:events.at(-1).d.outcome};
        edit(args);
        const snapshot = clone(args.r);
        assert.equal(localTravel(args),false,String(edit));
        assert.deepEqual(args.r,snapshot);
    }
    const rules=structuredClone(content);
    rules.rules.pulse.force={open:true,kind:'danger'};
    const trip = await playHud(clone(local.chat.slice(0,23)),rules,settings,walk(hall));
    assert.ok(trip.record.events.some(e=>e.t==='pulse.rolled' && e.d.open));
    assert.equal(trip.result.action,'context');
    assert.ok(!trip.record.travel_local);
});

function preparePromotion(chat) {
    const s = foldChat(chat).state;
    // Seed existing progress without changing the product thresholds.
    const q = Object.values(s.quests).find(q => q.status === 'completed');
    const log = rec(chat.at(-2)).events;
    for(let i=1;i<content.rules.guild.promotion_contracts;i++)
        log.push({t:'quest.created',d:{quest:{...q,id:'quest.previous_'+i}}});
    log.push({t:'level.up',d:{id:'pc',level:15,free_points:0,favored:[],xp_after:0}});
    return foldChat(chat).state;
}

for (const [kind,index] of [['quest.turn_in',25],['quest.accept',13],['guild.promote',27],['board.read',11]]) {
    test('GPT-325-02 · Glassmere HUD, availability and public board · '+kind, async () => {
        const base = clone(local.chat.slice(0,index));
        const s = kind==='guild.promote' ? preparePromotion(base) : foldChat(base).state;
        const choice = kind==='guild.promote' ? {kind,rank:s.guild.membership.rank} : rec(local.chat[index]).action_input.selection;
        const [id] = deskStaff(s);
        const rules = structuredClone(content);
        rules.rules.pulse.force = {open:false};
        // Let the level-up's class offer run before testing the counter.
        if (kind==='guild.promote') await playHud(base,rules,settings,{kind:'board.read'});
        const update = set => ({t:'entity.updated',d:{id,set}});
        for (const [reason,event] of [
            ['named',update({name:'Mara'})],
            ['concealed',{t:'scene.concealed',d:{ids:[id]}}],
            ['away',update({away:true})],
            ['dead',{t:'entity.status',d:{id,status:'dead'}}],
            ['unaware',{t:'scene.awareness',d:{id,level:'unaware'}}],
            ['elsewhere',update({at:town})],
            ['ambiguous',{t:'entity.created',d:{entity:{...s.entities[id],id:'npc.second_clerk'}}}],
        ]) {
            const chat = clone(base);
            rec(chat.at(-2)).events.push(event);
            const {state:before,errors} = foldChat(chat);
            assert.deepEqual(errors,[]);
            assert.equal(staffedDesk(before),reason==='named',reason);
            const {calls,result,state,record} = await playHud(chat,rules,settings,choice);
            assert.deepEqual(Object.keys(state.entities),Object.keys(before.entities),reason);
            if (kind==='board.read' || reason==='named') {
                assert.equal(result.action,'panels',reason);
                assert.deepEqual(calls,[]);
                if (kind==='board.read') assert.ok(record.events.some(e=>e.t==='board.shown'));
            } else {
                assert.equal(result.action,'context',reason);
                assert.deepEqual(calls,['narrator','extract']);
                assert.match(result.context.text,/No contract, payment or promotion was booked/);
                assert.equal(state.entities.pc.sheet.gold,before.entities.pc.sheet.gold);
                assert.equal(state.entities.pc.sheet.xp,before.entities.pc.sheet.xp);
                assert.equal(state.guild.membership.rank,before.guild.membership.rank);
                if (choice.quest) assert.equal(state.quests[choice.quest].status,before.quests[choice.quest].status);
                assert.ok(!record.events.some(e=>['quest.status','guild.promoted','transaction.completed','xp.changed'].includes(e.t)));
            }
        }
    });
}
