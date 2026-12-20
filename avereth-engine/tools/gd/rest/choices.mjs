import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {begin,sites,travel} from '../bench/hunt/game.mjs';
import {c} from '../bench/craft/game.mjs';
import {applyEvent} from '../../../src/state.js';
import {arrivalFloor,travelTimeEvents} from '../../../src/v4/arrival.js';
import {recoveryEvents} from '../../../src/v4/commands.js';
const raw=readFileSync(new URL('pause.tsv',import.meta.url),'utf8').trim().split('\n');
const keys=raw.shift().split('\t');
const records=raw.map(x=>Object.fromEntries(x.split('\t').map((v,i)=>[keys[i],isNaN(+v)?v:+v])));
const w=begin(sites[1],1,'shield'); travel(w,'loc.alderwatch');
const guild='loc.alderwatch.guild_hall',inn='loc.town.alderwatch.at12';
const walk=arrivalFloor(w.s,c,guild,inn);
const health=(parts,travel=0)=>{
    const s=structuredClone(w.s),a=s.entities.pc.sheet;
    Object.assign(a,{hp:10,mp:0,sta:0});
    if(travel)for(const e of travelTimeEvents(s,c,travel))applyEvent(s,e);
    for(const m of parts)for(const e of recoveryEvents(s,c,m,'rest').events)applyEvent(s,e);
    return {hp:a.hp,mp:a.mp,sta:a.sta};
};
// Shadow only. One original draw, cumulative phase rises day -> night.
// Retain a previous open result. If the threshold rises, only the missed band
// can become newly eligible. The tail has the same seed, first turn, night
// phase and 465 remaining minutes. Never shorten the first booked segment.
const sample=id=>records.filter(x=>x.id===id);
const renewal=sample('prefix').map((a,i)=>{
    const b=sample('tail')[i];
    assert.equal(a.roll,b.roll);assert.equal(a.seed,b.seed);
    const add=!a.open&&!!b.open;
    assert.equal(add,a.roll>=15&&a.roll<20);
    const x=add?b:a;
    return {seed:a.seed,add:+add,open:x.open,danger:x.danger,cut:x.cut,
        book:add?15+b.book:a.book,inputs:a.inputs,...health([15,...(a.cut?[]:[add?b.book:465])])};
});
const sum=k=>renewal.reduce((n,x)=>n+x[k],0);
const averages=Object.fromEntries(Object.keys(renewal[0]).slice(1).map(k=>[k,k==='add'||['cut','open','danger'].includes(k)?sum(k):+(sum(k)/renewal.length).toFixed(2)]));
// Assumptions only: public hall with a day bench, shop closes at 19, personal
// lodging expires in 45 min. One chosen path each. No price or movement emitted.
const cases=[];
function compare(id,start,desired,available,cap,fee=null){
    const row=(how,rest,walked=0,gold=0,steps=1)=>cases.push({id,start,desired,how,rest,walked,gold,steps,
        end:start+rest+walked,...health([rest],walked)});
    row('current',desired);
    row('allOrNothing',available>=desired&&cap>=desired?desired:0);
    row('offeredPrefix',Math.min(desired,available,cap));
    if(fee!==null)row('knownInnUntil',desired-walk,walk,fee,2);
}
compare('guildBeforeDawn',599,1201,1320-599,120,2);
compare('guildNight',1320,480,0,120,2);
compare('guildShort',750,60,570,120);
compare('guildSplitBudget',780,120,540,30);
compare('shopBorder',1120,480,20,20);
compare('shopClosed',1140,480,0,20);
compare('validBed',1320,480,1440,1440);
compare('endsSoon',1320,480,45,1440);
assert.equal(cases.find(x=>x.id==='shopBorder'&&x.how==='offeredPrefix').end,1140);
assert.equal(cases.find(x=>x.id==='endsSoon'&&x.how==='offeredPrefix').rest,45);
assert.equal(cases.find(x=>x.id==='guildNight'&&x.how==='knownInnUntil').end,1800);
writeFileSync(new URL('choices.json',import.meta.url),JSON.stringify({averages,renewal,cases},null,2)+'\n');
console.log(averages,cases.filter(x=>x.how==='knownInnUntil'||x.id==='shopBorder'&&x.how==='offeredPrefix'));
