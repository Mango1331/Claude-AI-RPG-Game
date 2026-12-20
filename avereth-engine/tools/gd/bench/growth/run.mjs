import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {Run,approach,content as c,styles,rangeFor} from './lab.mjs';
import {classWindow,standardWindow,studyWindow,outlook,paths,widened,practicePlan} from './path.mjs';
import {classOffer,acceptClass} from '../../../../src/v4/class_growth.js';
import {acceptSkill} from '../../../../src/v4/skill_growth.js';
import {deriveCharacter} from '../../../../src/derived.js';
import {validateState} from '../../../../src/validate.js';
import {skillOf} from '../../../../src/content.js';
import {fingerprint} from '../../../sim/combat.mjs';

const seeds=Array.from({length:8},(_,i)=>7401+i);
const gate=[],routes=[],fights=[],other=[],reach=[];
const row=(f,data)=>writeFileSync(new URL(f,import.meta.url),data);
const ids=window=>window.offers.map(o=>o.id.slice(8));
const pp=trial=>trial.pp.reduce((n,[,x])=>n+x,0);
const sum=(list,f)=>list.reduce((n,x)=>n+f(x),0);
const mean=(list,f)=>+(sum(list,f)/list.length).toFixed(2);
const groups=(list,keys,fn)=>{
    const groups=Object.groupBy(list,x=>keys.map(k=>x[k]).join(' '));
    return Object.fromEntries(Object.entries(groups).map(([k,a])=>[k,fn(a)]));
};

// Single-encounter PP gate, no prior archetype chosen. Paired arms on the
// very same frame. Even the widened arm must hit, win and qualify its target.
for (const [rank,level,easy,regular] of [['F1',6,1,5],['F2',13,2,12],['E1',20,15,18],['E2',26,15,24]]) {
    const wide=widened(c,level);
    for(const style of ['quick','thrust','bolt','sword','stone']) for(const seed of seeds)
        for(const [kind,foe] of [['weak',easy],['near',regular]]) {
            const g=new Run(style,seed,level);
            const challenge=g.fork(), wider=g.fork();
            const sid=g.primary, band=rangeFor(sid), anchor=kind==='weak'?'rat':'boar';
            const a=challenge.strike(sid,band,foe,{anchor});
            const b=wider.strike(sid,band,foe,{anchor,c:wide});
            for(const key of ['actions','won','xp','outcome','hp','sta','mp']) assert.deepEqual(a[key],b[key]);
            assert.deepEqual(challenge.s.rng,wider.s.rng);
            const exercise=style==='sword'||!a.won?null:challenge.practice(sid);
            if(exercise)assert.equal(exercise.minutes,60);
            assert.deepEqual(validateState(challenge.s,c),[]);
            assert.deepEqual(validateState(wider.s,c),[]);
            gate.push({rank,style,seed,kind,a,wide:b.pp,wideMarks:b.marks,practice:exercise?.pp??null});
        }
}
console.log('Gate:',2*gate.length,'fights');

// Twelve deliberately trivial fights: does the relaxed gate allow mastery
// without opposition? Native guard against duplicate #practice on the same day.
const farm=[];
for(const wide of [false,true]) {
    const g=new Run('quick',7401,13);
    for (let i=0;i<12;i++) {
        const f=g.strike(g.primary,'SHORT',1,{c:wide?widened(c,g.sh.level):c,anchor:'rat'});
        assert.ok(f.won);
        farm.push({wide,level:g.sh.level,prof:g.sh.skills[g.primary],...f});
        g.recover();
    }
    g.replay();
}

function select(g,window,dir) {
    g.book(window.events);
    const before=structuredClone(classOffer(g.s));
    const later=g.native('#class later');
    assert.equal(later.events.length,0);
    assert.deepEqual(classOffer(g.s),before);
    g.replay();
    assert.deepEqual(classOffer(g.s),before);
    const selected='class.e.'+dir;
    g.native('#class choose '+selected);
    assert.equal(g.sh.evolution?.direction,dir);
    assert.ok(acceptClass(g.s,c,selected).refuse);
    assert.equal(classWindow(g.s,c).events.length,0);
}
function exercise(g) {
    const log=[], sid=g.primary;
    if(sid==='weapon.strike')return log;
    while(g.sh.skills[sid].prof<5) {
        const p=g.practice(sid);
        assert.equal(p.minutes,60);
        assert.ok(p.pp>0&&log.length<30);
        if (!log.length) {
            const probe=g.fork();
            assert.equal(probe.practice(sid).pp,0);
        }
        log.push([p.day,p.pp]);
        // Advance the clock by a whole day incl. one hour of #practice.
        // Fixed protected downtime, not a town itinerary or an extra award.
        g.recover(1380);
    }
    return log;
}
function accept(g,prefer) {
    const win=studyWindow(g.s,c,prefer);
    g.book(win.events);
    const offered=win.offers.find(x=>g.s.growth.evidence[
        g.s.decisions.find(y=>y.id===x.decision).evidence].skill===g.primary);
    if(!offered) return {sid:g.primary,step:null};
    const d=g.s.decisions.find(x=>x.id===offered.decision);
    const proof=g.s.growth.evidence[d.evidence];
    assert.ok(proof.fights.every(id=>g.s.growth.marks[g.primary].some(m=>m.fight===id)));
    if (proof.step!=='rank') assert.ok(proof.fights.every(id=>g.s.growth.marks[g.primary]
        .some(m=>m.fight===id&&m.patterns.includes(proof.step))));
    assert.deepEqual(studyWindow(g.s,c,!prefer).events,[]);
    g.replay();
    const held=g.fork();
    held.native('#skills decline '+offered.decision);
    assert.ok(held.s.growth.evidence[d.evidence].status==='declined');
    assert.deepEqual(held.sh.skills,g.sh.skills);
    const again=studyWindow(held.s,c,prefer);
    const quiet=studyWindow(held.s,c,prefer,{quiet:true});
    assert.ok(quiet.offers.length<=again.offers.length);
    if(prefer && !quiet.offers.length) assert.deepEqual(quiet.suggestions,[]);
    assert.deepEqual(studyWindow(held.s,c,prefer),again);
    // Four old marks can support two offers, two marks each. A new one must
    // be backed by disjoint fights even after a decline.
    for(const e of again.events.filter(e=>e.t==='growth.evidence'&&e.d.evidence.skill===proof.skill))
        assert.ok(!e.d.evidence.fights.some(id=>proof.fights.includes(id)));
    const sid=g.learn(offered.decision);
    assert.ok(acceptSkill(g.s,c,offered.decision).refuse);
    const skill=skillOf(c,sid,g.s);
    if(d.replaces) {
        assert.equal(g.sh.skills[sid].prof,5);assert.ok(!g.sh.skills[g.primary]);
        assert.deepEqual(skill.weapon_families,skillOf(c,g.primary,g.s).weapon_families);
    }
    return {sid,step:proof.step,name:skill.name,kind:proof.kind,proof:proof.fights,rank:skill.rank,cost:skill.cost.amount,moreAfterDecline:again.offers.length,quiet:quiet.offers.length};
}
function follow(g,arm,skill,seed) {
    for(const [band,level] of [['E1',15],['E2',26]]) {
        const h=g.fork();
        if (level!==15) h.jump(level);
        else h.recover();
        assert.equal(h.sh.level,level);
        for(const tactic of ['personal','press']) {
            const branch=h.fork(),n=branch.s.rng.n;
            const f=branch.strike(tactic==='personal'?skill:null,'MEDIUM',level,{anchor:'bear',type:'elite'});
            assert.deepEqual(validateState(branch.s,c),[]);
            if(seed===seeds[0])branch.replay();
            fights.push({style:g.style,seed,arm,bracket:band,tactic,n,skill,used:f.actions.filter(a=>a===skill).length,...f});
        }
    }
}
for(const style of Object.keys(styles)) {
    for(const seed of seeds) {
        const g=new Run(style,seed);
        const first=paths(g.s,c);
        assert.ok(first.every(x=>x.n===0));
        const trail=[];
        for(let i=0;i<4;i++) {
            const sid=approach(style,i,g);
            const event=g.strike(sid,rangeFor(sid),12,{anchor:'boar'});
            assert.ok(event.won,JSON.stringify([style,seed,i,event]));
            g.recover();
            trail.push(event);
            if(i===0) assert.ok(paths(g.s,c).every(x=>x.n<2));
        }
        assert.equal(g.sh.level,15);
        const std=standardWindow(g.s,c),test=classWindow(g.s,c);
        const before=ids(std), after=ids(test);
        assert.ok(after.includes(g.target),style+seed+after);
        if(['bolt','stone'].includes(style))assert.ok(before.includes('offense')&&!after.includes('offense'));
        if(style==='stone')assert.ok(outlook(g.s,c).some(x=>x.includes('Thunderstone')));
        if(style==='sword')assert.ok(g.s.career.style.Strike>=2&&!g.sh.skills[g.primary]);
        // An open offer is immutable. No copying a revised class into an old save.
        const existing=g.fork();existing.book(std.events);
        assert.deepEqual(classWindow(existing.s,c).events,[]);
        const h=g.fork();select(h,test,g.target);
        // Current autonomous alternative, chosen on the same combat and gear history.
        const a=g.fork();
        const foil={stone:'offense',quick:'offense',lunge:'precision',bolt:'offense',blend:'arcane',knight:'arcane'}[style]||before[0];
        select(a,std,foil);
        for(const [arm,r] of [['other',a],['untrained',h]]) {
            const probe=r.fork();probe.recover();
            const d=deriveCharacter(probe.sh,c);
            const f=probe.strike(probe.primary,'MEDIUM',15,{anchor:'bear',type:'elite'});
            other.push({style,seed,arm,dir:r.sh.evolution.direction,quality:r.sh.evolution.quality,maxSta:d.maxSta,
                spent:d.maxSta-f.sta,cursor:r.s.rng.n,...f});
        }
        const plan=practicePlan(h.s,c,h.primary);
        const log=exercise(h);
        assert.equal(plan?.days||0,log.length);
        const opt=studyWindow(h.s,c,true).suggestions||[];
        const rank=h.fork(),special=h.fork();
        const ordinary=accept(rank,false),selected=accept(special,true);
        const summary={style,seed,trail,before,after,primary:h.primary,proof:outlook(h.s,c),
            progress:g.sh.skills[g.primary],plan,log,ordinary,selected,opt};
        routes.push(summary);
        rank.replay();special.replay();
        follow(rank,'standard',ordinary.sid,seed);follow(special,'personalized',selected.sid,seed);
        if(['bow','quick','thrust'].includes(style)) {
            const startBand=style==='bow'?'LONG':'MEDIUM';
            assert.equal(rank.s.rng.n,special.s.rng.n);
            for (const [arm,run,sid] of [['standard',rank,ordinary.sid],['personalized',special,selected.sid]]) {
                const f=run.strike(sid,startBand,15,{anchor:'goblin_shaman',type:'elite'});
                const log=run.events.findLast(e=>e.t==='encounter.updated')?.d.encounter.log;
                const first=log?.find(r=>r.actor==='pc');
                const opening=log.filter(r=>r.actor==='pc'&&r.round===first.round);
                const firstMove=sum(opening,r=>r.kind==='move'?Math.abs(r.to-r.from):r.move?.bands||0);
                reach.push({style,seed,arm,sid,firstSkill:opening.find(r=>r.skill)?.skill||first.kind,firstMove,...f});
            }
        }
    }
    console.log(style, 'OK');
}
for(let i=0;i<fights.length;i+=8)for(let k=0;k<4;k++){
    const a=fights[i+k], b=fights[i+4+k];
    for(const key of ['seed','n','style','level','anchor','tactic','band','bracket']) assert.equal(a[key],b[key]);
}
for(let i=0;i<other.length;i+=2)assert.equal(other[i].cursor,other[i+1].cursor);

// Real Giant Slayer, no forged rarity: compare Swift vs Keen with the same
// Long Lunge in both qualities, plus the Quick Slash path without Mobility cost.
const swift=[];
for(const style of ['lunge','quick']) for(const rare of [false,true]) for(const seed of seeds) {
    const g=new Run(style,seed);
    for(const [anchor,level] of (rare?[['rat',18],['boar',12]]:Array(4).fill(['boar',12]))) {
        const entry=g.strike(g.primary,'SHORT',level,{anchor});
        assert.ok(entry.won);g.recover();
    }
    const test=classWindow(g.s,c);
    for(const dir of ['later','mobility',style==='lunge'?'precision':'offense']) {
        const branch=g.fork();
        if(dir==='later') branch.book(test.events); else select(branch,test,dir);
        const quality=branch.sh.evolution?.quality||classOffer(branch.s).options[0].quality;
        assert.equal(quality,rare?'rare':'normal');
        branch.recover();
        const d=deriveCharacter(branch.sh,c);
        const f=branch.strike(g.primary,'MEDIUM',15,{anchor:'bear',type:'elite'});
        const attacks=branch.events.findLast(e=>e.t==='encounter.updated').d.encounter.log.filter(r=>r.actor==='pc'&&r.skill===g.primary);
        swift.push({style,dir,seed,quality,maxSta:d.maxSta,def:d.def,cost:attacks[0]?.cost?.amount,...f});
    }
}
const summarise=list=>({n:list.length,wins:sum(list,x=>+x.won),hp:mean(list,x=>x.hp),sta:mean(list,x=>x.sta),
    mp:mean(list,x=>x.mp),turns:mean(list,x=>x.actions.length)});
const differences=[];
for(let i=0;i<fights.length;i+=8)for(let k=0;k<4;k++){
    const a=fights[i+k], b=fights[i+4+k];
    differences.push({style:a.style,bracket:a.bracket,tactic:a.tactic,
        win:+b.won-(+a.won),hp:b.hp-a.hp,sta:b.sta-a.sta,mp:b.mp-a.mp});
}
const summaries={
    contrasts:groups(differences,['style','bracket','tactic'],a=>({
        plus:sum(a,x=>+(x.win>0)),minus:sum(a,x=>+(x.win<0)),
        hp:mean(a,x=>x.hp),sta:mean(a,x=>x.sta),mp:mean(a,x=>x.mp)
    })),
    source_sha256:fingerprint(),engine:'A0 .326',node:process.version,seeds,
    counts:{gate:gate.length*2,farm:farm.length,build:routes.length*4,follow:fights.length,
        other:other.length,swift:swift.length,reach:reach.length,swiftSetup:2*seeds.length*6},
    gate:groups(gate,['rank','kind','style'],a=>({n:a.length,xp:sum(a,x=>x.a.xp),wins:sum(a,x=>+x.a.won),
        baseline:sum(a,x=>pp(x.a)),wide:sum(a,x=>pp({pp:x.wide})),practice:sum(a,x=>x.practice||0)})),
    repeat:groups(routes.map(x=>x.selected),['kind'],a=>({n:a.length,again:sum(a,x=>x.moreAfterDecline),quiet:sum(a,x=>x.quiet)})),
    routes:groups(routes,['style'],a=>({before:a[0].before,after:a[0].after,
        hours:mean(a,x=>x.log.length),steps:groups(a.map(x=>x.selected),['step'],x=>x.length),alternative:sum(a,x=>+!!x.opt.length),
        names:[...new Set(a.map(x=>x.selected.name))]})),
    rank:groups(fights,['style','bracket','tactic','arm'],a=>({...summarise(a),uses:mean(a,x=>x.used)})),
    distance:groups(reach,['style','arm'],a=>({...summarise(a),opens:sum(a,x=>+(x.firstSkill===x.sid)),steps:sum(a,x=>x.firstMove)})),
    class:groups(other,['style','arm','dir'],summarise),
    swift:groups(swift,['style','dir','quality'],a=>({...summarise(a),cost:a[0].cost,maxSta:a[0].maxSta,def:a[0].def})),
};
const raw={gate,routes,fights,other,swift,farm,reach};
row('results.json.gz',gzipSync(JSON.stringify(raw),{level:9}));
row('summary.json',JSON.stringify(summaries,null,2)+'\n');
row('examples.json',JSON.stringify(routes.filter(x=>x.seed===seeds[0]),null,2)+'\n');
console.log(summaries.counts);
