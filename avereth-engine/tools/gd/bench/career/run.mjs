// .326 pilot. Scripted planner/extractor, no guild, no hand-outs or reload after death.
// Run from avereth-engine with the three API key variables unset.
// node tools/gd/bench/career/run.mjs > tools/gd/bench/career/results.json
import assert from 'node:assert/strict';
import {loadProductContent} from '../../../../tests/helpers.js';
import {startCampaign,playerTurn} from '../../../../src/engine.js';
import {fold,applyEvent} from '../../../../src/state.js';
import {chartedTrip} from '../../../../src/v4/atlas_access.js';
import {populationsOf} from '../../../../src/v4/population.js';
import {playerTurnV4,replyTurnV4} from '../../../../src/v4/turn.js';
import {validateActionSelection} from '../../../../src/action_input.js';
import {nativeAction} from '../../../../src/v4/native_actions.js';
import {combatClock} from '../../../../src/v4/combat_director.js';
import {classWindow,standardWindow,widened} from '../growth/path.mjs';
import {deriveCharacter} from '../../../../src/derived.js';
import {validateState} from '../../../../src/validate.js';
const c=await loadProductContent();
// Isolate D from spontaneous road, search and pause interruptions.
c.rules.pulse.force={open:false};

const styles={
    warrior:[['warrior.heavy_slash','warrior.quick_slash'],{STR:3,VIT:2},'offense'],
    rogue:[['rogue.piercing_thrust','rogue.long_lunge'],{AGI:2,PER:1,VIT:2},'precision'],
    mage:[['mage.arcane_bolt','mage.flame_lance'],{INT:3,VIT:2},'arcane'],
};
// Level for first and second relocation. Level 15 means staying until E.
const policies={
    specialist:{changes:[5,10],switchAt:null},
    switch:{changes:[5,10],switchAt:11},
    risk:{changes:[2,3],switchAt:11},
    river:{changes:[5,15],switchAt:11},
};
const route=[
    [null,'cider vole'],
    ['Three Banners','splitwater pike'],
    ['Split Gold','goldscale viper'],
];
const tally=(events,t,f)=>events.filter(e=>e.t===t).reduce((n,e)=>n+f(e.d),0);
const serial=x=>JSON.parse(JSON.stringify(x));
const sum=o=>Object.values(o).reduce((n,v)=>n+v,0);

export function play(style,seed,arm,policy) {
    const log=startCampaign(c,{seed,firstMessage:'Location: outside Alderwatch, Valedorn Crown'});
    let s=fold(log);
    const start=s.clock.minute, sh=()=>s.entities.pc.sheet;
    const book=events=>{for(const e of events){log.push(e); applyEvent(s,e);}};
    const replay=()=>{
        const loaded=fold(serial(log));
        assert.deepEqual(serial(loaded),serial(s));
        assert.deepEqual(validateState(loaded,c),[]);
        s=loaded;
    };
    const [skills,stats,desired]=styles[style];
    const {changes,switchAt}=policies[policy], main=skills[switchAt?1:0];
    const total={creation:0,go:0,search:0,attack:0,assign:0,rest:0,practice:0};
    // Count assignments against the fight which earned them. Freeze before post-E actions.
    const band={F1:{inputs:0,minutes:0,kills:0,xp:0,pp:0,practicePP:0},F2:{inputs:0,minutes:0,kills:0,xp:0,pp:0,practicePP:0}};
    let bucket=band.F1;
    const issue=kind=>{total[kind]++;bucket.inputs++;};
    for (const intent of [{kind:'creation.class',class:style},{kind:'creation.skills',skills}]) {
        issue('creation');
        const step=playerTurn(s,c,intent.class||skills.join(', '),{c:true,intent});
        assert.notEqual(step.outcome.kind,'creation.invalid');book(step.events);
    }
    assert.equal(sh().level,1); assert.equal(sh().xp,0); assert.equal(sh().class,style);
    const basic=Object.keys(sh().skills).find(k=>c.skills.get(k).basic);
    const gold=sh().gold, goods=sum(sh().inventory);
    // Only synthetic pieces here are the planner command and the narrator's report.
    function world(cmd,expected,deltas,prose) {
        issue(cmd.type==='go'?'go':'search');
        const turn=playerTurnV4(s,c,cmd.quote,{c:true,commands:[cmd]});
        assert.equal(turn.outcome.resolutions[0].status,'authorized',JSON.stringify(turn.outcome.resolutions));
        if (cmd.type==='activity') assert.ok(turn.outcome.search_checks[0].hunt);
        book(turn.events);
        const reply=replyTurnV4(s,c,{expected,deltas},{prose});
        assert.deepEqual(reply.rejected,[]);
        assert.deepEqual(reply.corrections,[]);
        book(reply.events);
    }
    function go(name) {
        const at=name?chartedTrip(s,c,name).id:'loc.alderwatch.umland';
        const choice=validateActionSelection({kind:'go',id:'depart',move:'go',to:name?{new:name}:at},s,c);
        assert.ok(choice.ok,choice.reason);
        world(choice.mapped.commands[0],{1:{arrived:true,at,with:null}},[],'He reaches '+(name||'Alderwatch countryside')+'.');
        assert.equal(s.scene.at,at);
    }
    function search(species) {
        const at=s.scene.at;
        const p=populationsOf(s,at).find(p=>p.species===species);
        assert.deepEqual(p.group,[1,1]);
        const ref=species+' '+(total.search+1);
        world({seq:1,type:'activity',kind:'search',what:species,quote:'I search for '+species},{},[
            {seq:1,type:'creature.new',ref,species,anchor:p.anchor,count:1,desc:['A '+species],present:true,band:'SHORT',threat:true,more:true,scene:at},
            {seq:2,type:'aware',who:ref,level:'aware'}
        ],'A new '+species+' spots him at short range.');
        const live=s.scene.present.filter(id=>s.entities[id].kind==='creature'&&s.entities[id].status!=='dead');
        assert.equal(live.length,1);
        const id=live[0], enemy=s.entities[id];
        assert.equal(s.scene.awareness[id],'aware');
        assert.equal(enemy.species,species);
        assert.ok(enemy.profile.level>=p.levels[0]&&enemy.profile.level<=p.levels[1]);
        return id;
    }
    function choose(content,target) {
        const lead=switchAt&&sh().level<switchAt?skills[0]:main;
        for(const skill of [lead,basic].filter(Boolean)) for(const approach of [false,true]) {
            const choice=validateActionSelection({kind:'attack',id:'fight',skill,target,approach},s,content);
            if(choice.ok&&!choice.preview?.approach_only) return choice.mapped.intent;
        }
        throw Error(JSON.stringify({style,seed,arm,target,basic,state:sh()}));
    }
    function fight(target) {
        const content=arm==='wide'?widened(c,sh().level):c;
        const at=log.length, actions=[];
        let last;
        do {
            assert.ok(actions.length<40);
            if(s.encounter) assert.equal(s.encounter.current,'pc');
            const intent=choose(content,target);
            const out=playerTurn(s,content,'I attack with '+intent.skill,{intent,c:true});
            assert.equal(out.outcome?.kind,'combat');
            assert.ok(!out.outcome.illegal&&!out.outcome.records.some(r=>r.illegal));
            issue('attack'); book(out.events); actions.push(intent.skill);
            last=out.outcome;
        } while (s.encounter);
        assert.ok(last.ended);
        book([combatClock(last)]);
        const killed=last.ended.defeated.includes(target);
        assert.ok(killed||last.ended.pc_dead||last.ended.escaped.includes(target));
        const events=log.slice(at);
        const xp=tally(events,'xp.changed',d=>d.amount);
        assert.equal(xp,last.ended.xp_awarded);
        const pp=tally(events,'skill.progress',d=>d.skill===main?d.gained:0);
        bucket.pp+=pp; bucket.kills+=Number(killed); bucket.xp+=xp;
        return {level:s.entities[target].profile.level,xp,pp,actions:actions.length,basic:actions.filter(a=>a===basic).length,hp:sh().hp};
    }
    function points() {
        const n=sh().free_points;
        if(!n) return;
        const text='#assign '+Object.entries(stats).map(([k,v])=>k+' '+(n*v/5)).join(' ');
        book(playerTurn(s,c,text,{c:true}).events);
        assert.equal(sh().free_points,0);
        issue('assign');
    }
    function pause(type) {
        const minutes=type==='rest'?600:60;
        const command=type==='rest'?'#rest 600':'#practice '+main+' 60';
        const before=s.clock.minute;
        const result=nativeAction(s,c,command,s.turn+1);
        issue(type);book(result.events);
        assert.equal(s.clock.minute-before,minutes,JSON.stringify(result.command));
        const gain=tally(result.events,'skill.progress',d=>d.skill===main?d.gained:0);
        assert.ok(type==='rest'?gain===0:gain>0);
        bucket.practicePP+=gain;
        return gain;
    }
    const fights=[];
    let stage=-1, practised=-1,reloaded=false, previousZero=false;
    while(sh().level<15&&s.entities.pc.status!=='dead'&&fights.length<80) {
        const entry=sh().level,before=s.clock.minute;
        bucket=entry<8?band.F1:band.F2;
        if(entry>=8&&!reloaded) {replay();reloaded=true;}
        const next=changes.filter(n=>entry>=n).length;
        if(stage!==next) {stage=next;go(route[stage][0]);}
        const d=deriveCharacter(sh(),c);
        if(sh().hp<.7*d.maxHp||(style==='mage'?sh().mp<.25*d.maxMp:sh().sta<.25*d.maxSta)) pause('rest');
        // One native practice at the next opportunity after a dry fight, no day-skipping.
        const day=Math.floor(s.clock.minute/1440);
        let practice=0;
        if(arm==='practice'&&previousZero&&practised!==day&&sh().skills[main].prof<5&&s.clock.minute%1440<1380) {
            practice=pause('practice');
            practised=day;
        }
        const target=search(route[stage][1]);
        const result=fight(target);
        previousZero=(!switchAt||entry>=switchAt)&&!result.pp;
        bucket.minutes+=s.clock.minute-before;
        fights.push({entry,...result,practice,at:sum(total),elapsed:s.clock.minute-start});
        if(sh().level<15&&s.entities.pc.status!=='dead') points();
    }
    const stop=sh().level>=15?'E':s.entities.pc.status==='dead'?'death':'cap';
    const xp=tally(log,'xp.changed',d=>d.amount);
    assert.ok(log.filter(e=>e.t==='xp.changed').every(e=>e.d.id==='pc'&&e.d.reason.startsWith('Combat XP')));
    assert.equal(xp,band.F1.xp+band.F2.xp);
    assert.equal(xp,sh().level*(sh().level-1)/2*c.rules.progression.xp_to_next_per_level+sh().xp);
    const row={style,seed,arm,policy,stop,level:sh().level,inputs:sum(total),by:{...total},minutes:s.clock.minute-start,
        xp,lootUnits:sum(sh().inventory)-goods,goldChange:sh().gold-gold,band:serial(band),
        allPP:tally(log,'skill.progress',d=>d.gained),main,mainSkill:{...sh().skills[main]},pp:tally(log,'skill.progress',d=>d.skill===main?d.gained:0),
        fights:fights.length,zero:fights.filter(f=>(!switchAt||f.entry>=switchAt)&&!f.pp).length,basic:fights.reduce((n,f)=>n+f.basic,0),minHp:Math.min(...fights.map(f=>f.hp))};
    assert.equal(row.pp,band.F1.pp+band.F2.pp+band.F1.practicePP+band.F2.practicePP);
    assert.equal(row.minutes,band.F1.minutes+band.F2.minutes);
    assert.equal(row.inputs,band.F1.inputs+band.F2.inputs);
    if(stop==='E') {
        points();
        const opened=(arm==='base'?standardWindow:classWindow)(s,c);
        book(opened.events);
        const options=opened.offers.map(o=>o.id.split('.').at(-1));
        row.options=options;
        if(options.length) {
            const pick=Math.max(0,options.indexOf(desired));
            const chosen=nativeAction(s,c,'#class choose '+(pick+1),s.turn+1);
            book(chosen.events);
            row.chosen=sh().evolution.direction;
            assert.equal(row.chosen,options[pick]);
        }
        row.afterInputs=sum(total)+Number(!!options.length);
    }
    replay();
    row.events=log.length;
    return {row,fights};
}

// Use one control seed for specialists after exploration. Two held-out seeds for the switch routes.
if (import.meta.main) {
    const rows=[];
    for(const policy of Object.keys(policies)) {
        for(const seed of policy==='specialist'?[11]:[32607,32614]) {
            for(const style of Object.keys(styles)) {
                const arms=['base','practice','wide'].map(arm=>play(style,seed,arm,policy));
                const base=arms[0];
                for(const {row,fights} of arms) {
                    if(base.row.stop==='E'&&row.stop==='E') {
                        row.deltaInputs=row.inputs-base.row.inputs;
                        row.within10=Math.abs(row.deltaInputs)*10<=base.row.inputs;
                    }
                    row.sameOpponents=JSON.stringify(fights.map(f=>[f.entry,f.level]))===
                        JSON.stringify(base.fights.map(f=>[f.entry,f.level]));
                    // Full run detail, in encounter order. Relative time and input count at fight end.
                    row.log=fights.map(f=>[f.entry,f.level,f.actions,f.hp,f.xp,f.pp,f.practice,f.at,f.elapsed]);
                    rows.push(row);
                }
            }
        }
    }
    const header={policies,route,styles,logFields:['pc','enemy','attacks','hpAfter','xp','trackedCombatPP','priorPracticePP','inputs','elapsedMinutes']};
    console.log('{"config":'+JSON.stringify(header)+',"rows":[\n'+rows.map(x=>JSON.stringify(x)).join(',\n')+'\n]}');
}
