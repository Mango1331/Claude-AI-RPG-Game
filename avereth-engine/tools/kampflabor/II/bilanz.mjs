import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';

function csv(file) {
    const [head,...lines]=readFileSync(new URL(file+'.csv',import.meta.url),'utf8').trim().split(/\r?\n/);
    const names=head.split(',');
    return lines.map(line=>{
        const values=line.split(',');
        assert.equal(names.length,values.length,file);
        return Object.fromEntries(names.map((k,i)=>[k,/^-?\d+$/.test(values[i])?Number(values[i]):values[i]]));
    });
}
const sum=(rows,k='n')=>rows.reduce((n,r)=>n+r[k],0);
const joint=files=>files.flatMap(csv);
const fields=(rows,keys)=>Object.fromEntries(keys.split(' ').map(k=>[k,sum(rows,k)]));
const totals={};
const river=csv('ufer'),pilot=csv('pilot');
function print(rows,keys,condition) {
    const groups=Object.groupBy(rows,condition);
    for(const [k,g] of Object.entries(groups)) console.log(k,JSON.stringify(fields(g,keys)));
}
for(const batch of [river,pilot]){
    const groups=Object.groupBy(batch,r=>[r.site,r.hero,r.quality,r.mode].join('/'));
    assert.equal(Object.keys(groups).length,576);
    for(const group of Object.values(groups)){
        const base=group.find(r=>r.policy==='routine');
        for(const row of group) {
            assert.equal(row.n,row.win+row.death+row.flight+row.escape+row.surrender);
            assert.equal(row.win-base.win,row.gain-row.loss);
            assert.equal(row.delivered-base.delivered,row.saved-row.lost);
            assert.ok(row.delivered<=row.win);
            if(row.mode==='plain') assert.equal(row.blocks,0);
        }
    }
}
const forks=csv('weiche');
assert.equal(new Set(forks.map(r=>r.key)).size,forks.length);
for(const row of forks) {
    const [,,,mode]=row.key.split('/');
    row.n=1;
    row.gain=+(row.before_win>row.after_win);
    row.loss=+(row.before_win<row.after_win);
    if(mode==='plain') for(const k of ['win','hp','round','sta','mp','arrows']) assert.equal(row['before_'+k],row['after_'+k]);
}
const boss=csv('boss'),combo=csv('bossfolge');
for (const r of [...boss,...combo]){
    assert.equal(r.n,r.results.length);
    assert.equal(r.delivery,r.results.split('S').length-1);
    assert.equal(r.win,r.n-r.results.split('D').length+1);
    assert.ok(r.stolen<=r.warning);
}
for (const r of combo) {
    const base=boss.find(b=>['site','hero','quality','mode','policy'].every(k=>b[k]===r[k]));
    r.won=r.lost=r.saved=r.missed=0;
    for (const [i,v] of [...r.results].entries()) {
        const old=base.results[i];
        if(v!=='D' && old==='D')r.won++;
        if(v==='D' && old!=='D')r.lost++;
        if(v==='S' && old!=='S')r.saved++;
        if(v!=='S' && old==='S')r.missed++;
    }
}
const faden=joint(['faden','per','agil']);
totals.ufer=sum(river)+sum(pilot)+forks.length*2+sum(faden)+sum(boss)+sum(combo);
const gear=joint(['pilot','thresholds','main','reserve'].map(k=>'arsenal/'+k));
for(const r of gear){
    assert.equal(r.n,r.results.length);
    assert.equal(r.n,r.wins+r.death+r.flight+r.escape+r.surrender);
}
const surprised=csv('arsenal/shaman').flatMap(r=>['approach_reload','approach_draw','hold_draw','hold_reload'].map(k=>r[k]));
assert.ok(surprised.every(s=>/^[WD]{24}$/.test(s)));
totals.arsenal=sum(gear)+surprised.join('').length;
totals.schwarm=sum(joint(['schwarm/results','schwarm/finish']));
const rescue=joint(['rettung/pilot','rettung/main','rettung/revision']);
for (const r of rescue) {
    assert.equal(r.n,r.cleared+r.fled+r.fallen);
    assert.ok(r.together<=r.delivered);
}
totals.rettung=sum(rescue);
const links=csv('synergie/results');
const cells=new Set(links.map(r=>[r.build,r.passive,r.foes,r.stock].join('/')));
assert.equal(cells.size,120);
totals.synergie=sum(links)+sum(csv('synergie/reserve'))+cells.size*6*4; // separately simulated calibration
const host=joint(['abenteuer/ergebnisse','abenteuer/reihenfolge','abenteuer/rast']);
assert.equal(new Set(host.map(r=>[r.seed,r.policy].join('/'))).size,host.length);
assert.equal(new Set(host.map(r=>r.seed)).size,18);
assert.equal(sum(host,'fights'),673);
assert.equal(host.length,223);
const total=Object.values(totals).reduce((a,b)=>a+b,0);
console.log({totals,total,adventures:host.length,encounters:sum(host,'fights')});
assert.equal(total,281784);
if (process.argv.includes('--details')) {
    print(river,'n win delivered stock hp round sta mp arrows blocks self call high weak miss sweep gain loss saved lost',r=>r.mode+'/'+r.policy);
    print(forks,'n before_win after_win gain loss before_delivered after_delivered',r=>r.key.split('/').slice(3,5).join('/'));
    print(boss,'n win delivery warning stolen heal sprint hp round sta mp',r=>r.mode+'/'+r.policy);
    print(combo,'n win delivery won lost saved missed',r=>r.policy);
    print(combo.filter(r=>r.policy==='spare'),'n win delivery won lost saved missed',r=>r.hero);
    for(const file of ['faden','per','agil']) print(csv(file),'n win delivery doses hp arrows sta round bypass',r=>[file,r.mode,r.priority,r.after].join('/'));
}
