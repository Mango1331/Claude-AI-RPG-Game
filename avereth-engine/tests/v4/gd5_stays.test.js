import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProductContent} from '../helpers.js';
import {campaign,walk} from './patch8_lib.js';
import {nativeAction} from '../../src/v4/native_actions.js';
import {staffGuildDesk} from '../../src/v4/shop_staff.js';
import {recoveryEvents} from '../../src/v4/commands.js';
import {playerTurnV4,replyTurnV4} from '../../src/v4/turn.js';
import {counterOffers,tradePartners,tradeDraft} from '../../src/trade_input.js';
import {validateActionSelection} from '../../src/action_input.js';
import {pausePlan} from '../../src/v4/stays.js';
import {applyEvent} from '../../src/state.js';
const c = await loadProductContent();
const town='loc.alderwatch', inn='loc.town.alderwatch.at12';
const game=await campaign(c,{seed:7});
await walk(game,town);
const city=game.state();
const hall=town+'.guild_hall', shop='loc.town.alderwatch.at11';
function here(at,minute=1320) {
    const s=structuredClone(city);
    s.clock.minute=minute;
    s.scene.at=at;
    s.scene.present=['pc'];
    s.entities.pc.sheet.hp=1;
    return s;
}
const plan=(s,...steps)=>playerTurnV4(s,c,'I walk, work and sleep.',{c:true,commands:steps.map((x,i)=>({
    type:'activity',quote:'I walk, work and sleep.',seq:i+1,...x
}))});
const reply=(s,minutes=5,expected={})=>replyTurnV4(JSON.parse(JSON.stringify(s)),c,{expected,deltas:[
    {seq:1,type:'time',during:'scene',minutes,evidence:'He slept for five minutes.'},
    {seq:2,type:'recover',who:'pc',hp:4,evidence:'He slept for five minutes.'}
]},{prose:'He slept for five minutes.'});

test('Denied time and recovery, including old pending, a valid partial stay and elapsed wake-up',()=>{
    const sleep={kind:'sleep',until:'dawn'};
    const r=plan(here(hall),sleep);
    assert.deepEqual(r.state.last.outcome.auth.stayDenied,[1]);
    for(const old of [false,true]) {
        if (old) delete r.state.last.outcome.auth.stayDenied;
        for(const m of [5,120,480]) {
            const a=reply(r.state,m);
            assert.equal(time(a),0);
            assert.ok(a.events.some(e=>e.t==='delta.rejected' && e.d.rule==='time_authority'));
            assert.ok(a.events.some(e=>e.t==='delta.rejected' && e.d.item.type==='recover'));
            assert.equal(a.state.entities.pc.sheet.hp,1);
        }
    }
    const partial=plan(here(hall,1315),{kind:'wait',minutes:5},sleep);
    assert.equal(time(partial),5);
    assert.deepEqual(partial.outcome.auth.stayDenied,[2]);
    assert.equal(time(reply(partial.state,10)),0);
    const other=plan(here(hall,1300),{kind:'work'},sleep);
    assert.equal(time(reply(other.state,5,{1:{done:true,minutes:5}})),5);
    for(const [t,to,reason] of [[1798,town,'target passed'],[1320,inn,'stay']]) {
        const walk=plan(here(hall,t),{type:'go',to},sleep);
        assert.equal(time(walk),5);
        assert.equal(walk.outcome.resolutions.at(-1).reason,reason);
        assert.equal(time(reply(walk.state,10)),0);
    }
});
test('Stationary hours include work, errands, craft and practice, covered guests and actual public service',()=>{
    for(const [at,close] of [[shop,1140],[hall,1320]]) {
        const s=here(at);
        if(at===shop)s.places[at].open=false;
        for(const kind of ['gather','search']) assert.equal(time(plan(s,{kind,minutes:480})),0);
        const skill=Object.keys(s.entities.pc.sheet.skills)[0];
        assert.equal(time(act(s,'#practice '+skill+' 60')),0);
        for(const kind of ['work','craft','errand','wait','train','study']) {
            s.clock.minute=1320;
            assert.equal(time(plan(s,{kind,minutes:480})),0,kind);
            s.clock.minute=close-5;
            assert.equal(time(plan(s,{kind,minutes:6})),0);
            assert.equal(time(plan(s,{kind,minutes:5})),5);
            s.clock.minute=360;
            assert.equal(time(plan(s,{kind,minutes:5})),5);
        }
        assert.equal(time(act(s,'#practice '+skill+' 60')),60);
        s.clock.minute=close-4;
        const task=plan(s,{kind:'craft'});
        assert.equal(time(reply(task.state,5,{1:{done:true,minutes:5}})),0);
        s.clock.minute=1320;
        s.lodging={guest:true,holders:['pc'],at,until:1800};
        assert.equal(time(plan(s,{kind:'work',minutes:480})),480);
        assert.equal(time(plan(s,{kind:'craft',minutes:481})),0);
    }
    const s=here(hall);
    assert.equal(time(act(s,'#wait until dawn')),0);
    staffGuildDesk(s,e=>applyEvent(s,e),true);
    assert.equal(time(act(s,'#wait until dawn')),480);
    assert.equal(time(act(s,'#rest 30')),0);
    s.entities[s.scene.present.at(-1)].away=true;
    assert.equal(time(act(s,'#wait 10')),0);
});

test('Paired arrivals and standalone dangerous pauses, protected lodging and a real halt',()=>{
    const wild='loc.last_snows.bleak_halo';
    const rolls=r=>r.events.filter(e=>e.t==='pulse.rolled').map(e=>e.d);
    const force=c.rules.pulse.force;
    try {
        for(const seed of [7,21]) for(const danger of [false,true]) for(const to of [town,town+'.verge',inn,shop,wild]){
            const s=here(hall);
            s.meta.seed=s.rng.seed=seed;
            s.places[wild].known='visited';
            s.places[inn].known='visited'; s.places[inn].visited={turn:1,minute:590};
            s.lodging={at:inn,until:1800,holders:['pc']};
            c.rules.pulse.force=danger?{open:true,kind:[shop,wild].includes(to)?'danger':'trouble'}:{open:false};
            const sleep=to===wild?{kind:'sleep',minutes:480}:{kind:'sleep',until:'dawn'};
            const r=plan(s,{type:'go',to},sleep);
            assert.equal(rolls(r).length,1);
            const [d]=rolls(r);
            if(to===shop || to===wild) {
                assert.equal(d.exposure,'travel');
                assert.equal(r.state.entities.pc.sheet.hp,1);
                assert.ok(!r.events.some(e=>e.t==='time.advanced' && e.d.why==='sleep'));
                if(danger) {
                    assert.ok(d.halt);
                    assert.notEqual(r.state.scene.at,to);
                    assert.equal(r.outcome.resolutions.at(-1).reason,'road halted');
                    continue;
                }
                assert.equal(r.state.scene.at,to);
                assert.equal(r.outcome.resolutions.at(-1).reason,'pause after travel');
                const follow=plan(r.state,sleep);
                const [window]=rolls(follow);
                assert.equal(window.exposure,'pause');
                assert.equal(window.safety,to===shop?'street':'exposed');
                assert.equal(time(follow),to===shop?475:480);
            } else {
                assert.equal(d.exposure,'pause',to);
                assert.equal(d.phase,'night');
                assert.equal(d.safety,to===inn?'safe':'street');
                const slept=d.interrupt?.after_min ?? 475;
                assert.equal(time(r),5+slept);
                const hp=recoveryEvents(s,c,slept,'sleep').events.find(e=>e.d.resource==='hp');
                assert.equal(r.state.entities.pc.sheet.hp,hp?.d.value ?? 1);
                assert.equal(!!d.interrupt,danger && to!==inn,JSON.stringify(d));
            }
        }
    } finally { c.rules.pulse.force=force; }
});
const act=(s,text)=>nativeAction(s,c,text,12);
const time=r=>r.events.filter(e=>e.t==='time.advanced').reduce((n,e)=>n+e.d.minutes,0);
test('The Guild bench is cumulative, limited to waking hours and never a bed',()=>{
    let s=structuredClone(city);
    s.scene.at=town+'.guild_hall';
    assert.equal(time(act(s,'#rest until dawn')),0);
    assert.ok(!pausePlan(s,c,'sleep',10).ok);
    for(let i=0;i<4;i++) s=act(s,'#rest 30').state;
    assert.equal(time(act(s,'#rest 1')),0);
    assert.equal(time(act(s,'#wait 1')),1);
    s.clock.minute=1440+1310;
    assert.ok(pausePlan(s,c,'rest',10).ok);
    assert.ok(!pausePlan(s,c,'rest',11).ok);
});
test('Arrival, real innkeeper, confirmed service and sleep with inclusive last minute',async()=>{
    await walk(game,inn);
    const s=game.state();
    assert.equal(time(act(s,'#rest 480')),0);
    const party=tradePartners(s)[0],o=counterOffers(s,c,party).find(o=>o.lines[0].service==='lodging');
    const d=tradeDraft(s,c,{kind:'trade.accept',party,offer:o.id,rows:[{id:o.lines[0].id,units:1}]});
    assert.ok(d.ok,d.reason);
    const v=validateActionSelection({id:'buy.room',...d.selection},s,c);
    assert.ok(v.ok,v.reason);
    const r=playerTurnV4(s,c,'I book the room.',{c:true,commands:v.mapped.commands});
    const t=r.state;
    assert.equal(t.entities.pc.sheet.gold,s.entities.pc.sheet.gold-o.lines[0].price_gold);
    assert.equal(time(act(t,'#rest 480')),480);
    t.clock.minute=t.lodging.until-45;
    assert.equal(time(act(t,'#rest 480')),0);
    const full=act(t,'#rest 45');
    assert.equal(time(full),45);
    assert.equal(time(act(full.state,'#rest 1')),0);
    const copy=structuredClone(s);
    r.events.forEach(e=>applyEvent(copy,e));
    assert.deepEqual(t.lodging,copy.lodging);
});
test('Known shop inside, outside and immediate danger',()=>{
    const s=structuredClone(city);
    s.scene.at='loc.town.alderwatch.at11';
    const p=s.places[s.scene.at];
    s.clock.minute=1120;
    p.open=false;
    assert.ok(!pausePlan(s,c,'train',21).ok);
    assert.ok(!pausePlan(s,c,'rest',5).ok);
    assert.equal(time(act(s,'#wait 21')),0);
    p.open=true;
    assert.ok(pausePlan(s,c,'sleep',480).ok);
    s.entities.foe={kind:'creature',status:'alive'};
    s.scene.present.push('foe');
    assert.equal(time(act(s,'#rest 480')),0);
});
