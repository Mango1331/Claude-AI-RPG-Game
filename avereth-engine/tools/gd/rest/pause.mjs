import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {c} from '../bench/craft/game.mjs';
import {begin,sites,travel} from '../bench/hunt/game.mjs';
import {campaign,walk,delve,CATA,hero,fightAll} from '../../../tests/v4/patch8_lib.js';
import {applyEvent} from '../../../src/state.js';
import {deriveCharacter} from '../../../src/derived.js';
import {playerTurnV4} from '../../../src/v4/turn.js';
import {nativeAction} from '../../../src/v4/native_actions.js';
import {pauseSafety} from '../../../src/v4/pulse.js';
import {wanderSlot} from '../../../src/v4/living.js';
import {tradeOpenNow} from '../../../src/v4/settlement.js';
import {recoveryEvents} from '../../../src/v4/commands.js';
import {travelTimeEvents} from '../../../src/v4/arrival.js';

const w=begin(sites[1],1,'shield');
const wild=structuredClone(w.s);
travel(w,'loc.alderwatch');
const city=w.s;
const g=await campaign(c,{seed:7});
await walk(g,CATA,{text:'*I go to the Old Crown Catacombs*'});
await delve(g,'First gallery',{bring:false});
const heldState=g.state();hero(g);await fightAll(g);const dungeon=g.state();
assert.ok(wanderSlot(dungeon,CATA,1));
assert.equal(pauseSafety(dungeon,c),'dungeon');
const pc=s=>s.entities.pc.sheet;
const town='loc.alderwatch',guild=town+'.guild_hall',smith='loc.town.alderwatch.at11',inn='loc.town.alderwatch.at12';
const base={wild,street:city,guild:city,smith:city,inn:city,bed:city,den:dungeon,spent:dungeon};
const t0={street:town,guild,smith,inn,bed:inn};
const fixture=(place,start,seed)=>{
    const s=structuredClone(base[place]||wild);
    // Matched boundary states, no claim of walking to a room or paying for it here.
    s.turn=9; s.clock.minute=2880+start; s.rng.seed=s.meta.seed=seed;s.rng.n=0;
    s.inputs=[];s.pulse={counts:{},recent:[]};
    if(t0[place])s.scene.at=t0[place];
    if(place==='bed')applyEvent(s,{t:'service.granted',d:{service:'lodging',by:'npc.test',at:inn}});
    if(place==='spent'){
        for(const x of s.dungeons[CATA].run.floors[1].slots)if(x.role==='minion')x.taken=true;
        assert.equal(wanderSlot(s,CATA,1),null);
    }
    if(place==='pack')s.places[s.scene.at].populations=[{species:'peat boar',anchor:'boar',levels:[8,11],group:[1,3]}];
    if(place==='cover')s.places[s.scene.at].name='Rock overhang';
    if(place==='guard'){
        s.entities.pal={...structuredClone(wild.entities.pc),kind:'npc',id:'pal',name:'Ada'};
        s.party={members:{pal:{who:'pal',mode:'follow',watch:true}}};
        s.scene.present.push('pal');
        Object.assign(s.entities.pal.sheet,{hp:10,mp:0,sta:0});
    }
    s.entities.pc.sheet=structuredClone(pc(wild));
    Object.assign(pc(s),{hp:10,mp:0,sta:0});
    return s;
};
const stats=s=>['hp','mp','sta'].map(x=>pc(s)[x]);
const max=deriveCharacter(pc(wild),c);
const R=(s,events)=>{const copy=structuredClone(s);for(const e of events)applyEvent(copy,e);return copy;};
const spell=(kind,minutes)=>({type:'activity',kind,minutes});
const rc=m=>spell('rest',m),wait=m=>spell('wait',m);
const make=(place='wild',start=1320,chain=[rc(480)],mode='typed')=>({place,start,chain,mode});
const tests={
 pack:make('pack'),day:make('wild',480),night:make(),sleep:make('wild',1320,[spell('sleep',480)]),
 watch:make('wild',1320,[{...wait(480),watch:true}]),wait:make('wild',1320,[wait(480)]),
 guard:make('guard'),cover:make('cover'),den:make('den'),spent:make('spent'),
 street:make('street'),hall:make('guild'),shop:make('smith'),taproom:make('inn'),room:make('bed'),
 native:make('wild',1320,[rc(480)],'native'),dawn:make('wild',1320,[rc(480)],'dawn'),
 halves:make('wild',1320,[rc(240),rc(240)]),hours:make('wild',1320,Array.from({length:8},()=>rc(60))),
 exact:make('wild',1320,Array.from({length:8},()=>rc(60)),'native'),
 change:make('wild',1320,[rc(60),rc(60),rc(360)],'native'),
 short:make('wild',1320,[rc(15),rc(465)]),multi:make('wild',1320,[rc(15),rc(465)],'same'),
 tail:make('wild',1110,[rc(465)]),evening:make('wild',1095),prefix:make('wild',1095,[rc(15),rc(465)]),
 hold:make('wild',1095,[wait(15),rc(465)]),together:make('wild',1095,[wait(15),rc(465)],'same'),
 midnight:make('wild',1395),cross:make('wild',1395,[rc(45),rc(435)]),
 edge29:make('wild',1320,[rc(29)]),edge30:make('wild',1320,[rc(30)]),
};
function run({place,start,chain,mode},seed){
    let s=fixture(place,start,seed);
    const t=s.clock.minute,rolls=[];
    let i=0,blocks=0,stopped=0,paid=0;
    for(const part of mode==='same'?[chain]:chain.map(x=>[x])){
        i++;
        const commands=part.map((a,j)=>({...a,seq:j+1,quote:'I '+a.kind+' for '+a.minutes+' minutes, part '+(i+j)}));
        const msg=18+2*i;
        const turn=['native','dawn'].includes(mode)?nativeAction(s,c,mode==='dawn'?'#rest until dawn':'#rest '+part[0].minutes,msg)
            :playerTurnV4(s,c,commands.map(a=>a.quote).join(' then '),{msg,c:true,commands});
        const list=turn.events,ev=list.filter(e=>e.t==='pulse.rolled');
        assert.ok(ev.length<=1);
        rolls.push(...ev.map(e=>e.d));
        blocks+=list.filter(e=>e.t==='pulse.pause').length;
        if(seed<=3||ev[0]?.d.interrupt){
            const replay=R(s,list);
            for(const k of ['clock','pulse','rng','dungeons','scene'])assert.deepEqual(replay[k],turn.state[k]);
            assert.deepEqual(stats(replay),stats(turn.state));
        }
        let minutes=0;
        const shadow=structuredClone(s);
        for(const {d} of list.filter(e=>e.t==='time.advanced')){
            minutes+=d.minutes;
            if(['rest','sleep'].includes(d.why)){
                paid+=d.minutes;
                for(const e of recoveryEvents(shadow,c,d.minutes,d.why).events)applyEvent(shadow,e);
            }
        }
        assert.equal(minutes,turn.state.clock.minute-s.clock.minute);
        assert.deepEqual(stats(shadow),stats(turn.state));
        s=turn.state;
        if(place==='guard')assert.deepEqual([s.entities.pal.sheet.hp,s.entities.pal.sheet.sta],[10,0]);
        if(ev[0]?.d.interrupt){
            stopped=list.filter(e=>e.t==='cmd.resolved'&&e.d.status==='refused').length;
            assert.equal(minutes,ev[0].d.interrupt.after_min);
            break;
        }
    }
    const last=rolls.at(-1),cut=last?.interrupt,book=s.clock.minute-t;
    if(!cut)assert.equal(book,chain.reduce((v,k)=>v+k.minutes,0));
    return {seed,place,start,end:start+book,book,paid,inputs:i,rolls:rolls.length,blocks,
        safety:rolls[0]?.safety,phase:rolls[0]?.phase,p:rolls[0]?.p,roll:rolls[0]?.roll,
        kinds:rolls.map(x=>x.kind||'-').join('/'),open:+rolls.some(x=>x.open),danger:+rolls.some(x=>x.kind==='danger'),
        cut:+!!cut,atEnd:+!!cut?.at_end,stopped,slot:+!!last?.wander,seen:+!!cut?.watch?.seen,
        hp:pc(s).hp,mp:pc(s).mp,sta:pc(s).sta};
}
const n=128,rows=[],summary={};
for(const [id,test] of Object.entries(tests)){
    const set=Array.from({length:n},(_,i)=>({id,...run(test,i+1)}));
    rows.push(...set);
    const sum=k=>set.reduce((v,x)=>v+x[k],0);
    summary[id]={safety:set[0].safety,phase:set[0].phase,p:set[0].p,
        ...Object.fromEntries(['rolls','blocks','open','danger','cut','atEnd','stopped','slot','seen'].map(k=>[k,sum(k)])),
        ...Object.fromEntries(['book','hp','mp','sta','inputs'].map(k=>[k,+(sum(k)/n).toFixed(2)]))};
}
const first=rows.filter(x=>x.id==='night');
for(const row of rows){
    const ref=first[row.seed-1];
    assert.equal(row.roll,ref.roll,row.id);
    if(['native','sleep','dawn','guard'].includes(row.id))
        for(const k of ['cut','kinds','book','hp','mp','sta'])assert.equal(row[k],ref[k]);
    if(row.id==='cover'||row.id==='watch')assert.equal(row.danger,ref.danger);
    if(row.id==='den')assert.equal(row.danger,row.slot);
    if(row.id==='spent')assert.equal(row.danger,0);
}
assert.ok(summary.guard.seen>0);
const route=fixture('wild',480,1);
const held=nativeAction(heldState,c,'#rest 480',12);
const facts={held:{reason:held.outcome.auth.pulse?.reason,minutes:held.state.clock.minute-heldState.clock.minute},n,max:[max.maxHp,max.maxMp,max.maxSta],recovery:c.rules.recovery,
 travel60:stats(R(route,travelTimeEvents(route,c,60))),shop:[359,360,1139,1140,1320].map(minute=>[minute,...['smith','inn'].map(k=>tradeOpenNow({clock:{minute}},k))])};
const keys=Object.keys(rows[0]);
writeFileSync(new URL('pause.tsv',import.meta.url),[keys,...rows.map(x=>keys.map(k=>x[k]))].map(x=>x.join('\t')).join('\n')+'\n');
writeFileSync(new URL('pause.json',import.meta.url),JSON.stringify({facts,summary},null,2)+'\n');
console.log(facts);
console.table(summary);
