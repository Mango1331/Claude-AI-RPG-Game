import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const sets=['basis','kandidat'].map(prefix=>[1,2,3].map(i=>JSON.parse(readFileSync(prefix+i+'.json'))));
for(const set of sets)for(const run of set){
    assert.equal(run.status,'');
    assert.equal(run.commit,set[0].commit);
    assert.deepEqual(run.errors,[]);
    for(const key of ['browser','viewport','opts','gpu','cpuMax','node'])assert.deepEqual(run[key],sets[0][0][key]);
}
const dec=n=>n===null?'–':String(Math.round(n*100)/100).replace('.',',');
const med=a=>a.toSorted((x,y)=>x-y)[1];
const pair=f=>sets.map(s=>dec(med(s.map(f)))).join(' → ');
const span=f=>sets.map(s=>{
    const a=s.map(f),min=Math.min(...a),max=Math.max(...a);
    return dec(med(a))+(dec(min)===dec(max)?'':' ('+dec(min)+' bis '+dec(max)+')');
}).join(' → ');
const row=(...values)=>console.log('| '+values.join(' | ')+' |');
const table=(...head)=>{console.log();row(...head);row(...head.map(()=>'---'));};
const scenes={watch:'Gespräch',gate:'Reise',duel:'Duell',company:'Gruppe'};
const labels={play:'Start',stream:'10 Textteile',narration:'Abgleich',release:'Freigabe',travel:'unterwegs',resume:'Rückkehr',atlas:'Atlas',skip:'Überspringen',adopt:'Übernehmen',select:'Vormerken'};
console.log('Verglichen werden `'+sets[0][0].commit.slice(0,9)+'` und `'+sets[1][0].commit.slice(0,9)+'`. Die Pfeile führen vom Ausgangsstand zum Kandidaten. Pro Zahl steht der Median der drei Einzelwerte, in Klammern die jeweilige Spannweite.');
table('Szene beim Laden','Bereit in ms','Neue Teilbäume in #avs-scene','Neu geschriebene Wertefelder','Ressourcen','MB übertragen');
for(const [id,title] of Object.entries(scenes)){
    const load=f=>x=>f(x.scenes[id].load);
    row(title,span(load(x=>x.ready)),pair(load(x=>x.writes['avs-scene']||0)),pair(load(x=>x.writes['avs-pools']||0)),pair(load(x=>x.resources)),pair(load(x=>x.bytes/1e6)));
}
table('Abschnitt','Reaktion in ms','rAF/s','P95 in ms','Abstände ≥ 50 ms','Lange Tasks');
const cost=[];
for(const [id,title] of Object.entries(scenes)){
    for(const entry of sets[0][0].scenes[id].segments){
        const value=f=>pair(x=>f(x.scenes[id].segments.find(v=>v.name===entry.name)));
        row(title+' · '+labels[entry.name],value(x=>x.response),value(x=>x.frame.fps),value(x=>x.frame.p95),
            value(x=>x.frame.over50),value(x=>x.long.length));
        cost.push([title+' · '+labels[entry.name],value(x=>x.work.LayoutCount/x.frame.n),
            value(x=>100*x.work.TaskDuration/x.work.Timestamp),value(x=>(x.work.LayoutDuration+x.work.RecalcStyleDuration)/x.frame.n),
            value(x=>x.work.ScriptDuration/x.frame.n)]);
    }
}
console.log('\nIm verdeckten Reisetab liefen in etwa 2,4 Sekunden '+span(x=>x.scenes.gate.hidden.TaskDuration)+' ms Tasks und '+pair(x=>x.scenes.gate.hidden.LayoutCount)+' Layouts. Der erste Renderdurchgang nach Sichtbarkeit folgte nach '+span(x=>x.scenes.gate.visibility.focused)+' ms.');
table('Abschnitt','Layouts pro rAF','Taskzeit in %','Stil + Layout in ms pro rAF','JS in ms pro rAF');
for(const values of cost)row(...values);
table('Duellzyklen','JS-Heap in MB','Knoten','Listener','Elemente im Dokument','Animationen im Dokument');
const memory=(i,f)=>pair(x=>f(x.repeated.measurements[i].afterGC));
for(const [i,{count}] of sets[0][0].repeated.measurements.entries()){
    row(count,...[x=>x.jsMB,x=>x.Nodes,x=>x.JSEventListeners,x=>x.live[0],x=>x.live[1]].map(f=>memory(i,f)));
}
const growth=k=>span(x=>x.repeated.measurements.at(-1).afterGC[k]-x.repeated.measurements[0].afterGC[k]);
console.log('\nZwischen Runde 2 und 30 veränderten sich Heap um '+growth('jsMB')+' MB, Knoten um '+growth('Nodes')+' und Listener um '+growth('JSEventListeners')+'.');
