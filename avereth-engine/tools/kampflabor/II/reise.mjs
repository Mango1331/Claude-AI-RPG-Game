// Bundle recorded turns only. No fallback yields artificial combat or recovery.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const file = name=>new URL(name,import.meta.url);
function table(name,sep) {
    const [head,...lines]=readFileSync(file('abenteuer/'+name),'utf8').trim().split(/\r?\n/);
    const keys=head.split(sep);
    return lines.map(l=>{
        const values=l.split(sep);
        assert.equal(values.length,keys.length,name);
        return Object.fromEntries(keys.map((k,i)=>[k,values[i]]));
    });
}
const summaries=['ergebnisse.csv','rast.csv'].flatMap(n=>table(n,','));
const cases=[
    [6110,'Am Eingang','Du hast einen Heiltrank und 20 Pfeile. Wie gehst du in die Katakomben?',[
        ['belt','Leise · Trank und Schuss'],['room','Leise · Trank aufheben'],
        ['leave','Leise · fliehen'],['flee','Direkt · fliehen'],['returnRest','Nach direkter Flucht · neu aufbrechen']]],
    [6129,'Zwei Wege','Derselbe Auftrag. Wie verändert der Einstieg die Gefechte und den Pfeilverbrauch?',[
        ['direct','Direkt hineingehen'],['sneak','Hineinschleichen']]],
    [6134,'Im Gewölbe','Der erste Raum ist geräumt. Die Rast soll zwei Stunden dauern.',['camp','Im Raum rasten']],
    [6116,'Zurück am Tor','Nach der Flucht bleibt der Auftrag aktiv. Kommst du erneut hinein?',['returnRest','In der Halle rasten']],
    [6149,'Ein Lebenspunkt','Mit 1 HP zurück in der Halle. Lohnt es sich, den Auftrag noch einmal anzugehen?',['returnRest','Rasten und zurückkehren']],
].map(([seed,title,question,options])=>{
    if(typeof options[0]==='string') options=[options];
    const paths=options.map(([id,label])=>{
        const rows=table(seed+'-'+id+'.tsv','\t');
        const end=summaries.find(s=>+s.seed===seed && s.policy===id);
        assert.ok(end);
        for(const [k,v] of Object.entries({hp:'HP',sta:'STA',gold:'Gold',minute:'Minute',level:'Level',proof:'Präzision'}))
            assert.equal(end[k],rows.at(-1)[v]);
        return {id,label,rows,end};
    });
    const pivot=paths.length>1 ? 8 : paths[0].rows.findIndex(r=>r.Eingabe.startsWith('#rest'))-1;
    assert.ok(pivot>=0);
    for(const p of paths) assert.deepEqual(p.rows.slice(0,pivot+1),paths[0].rows.slice(0,pivot+1));
    if(seed===6110) {
        for(const p of paths.slice(1,3)) assert.deepEqual(p.rows.slice(0,12),paths[0].rows.slice(0,12));
        assert.deepEqual(paths[3].rows.slice(0,16),paths[4].rows.slice(0,16));
    }
    const compare=summaries.filter(r=>+r.seed===seed && ['stay','returnWait','returnNow'].includes(r.policy));
    return {seed,title,question,paths,pivot,compare};
});
function viewer(cases) {
    const $=id=>document.getElementById(id);
    const safe=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
    const time=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
    const outcome=s=>({paid:'Auftrag bezahlt',withdrawn:'Auftrag aufgegeben',dead:'Gefallen'})[s.result];
    const place=t=>({'loc.alderwatch.verge':'Stadtrand','loc.alderwatch.guild_hall':'Gildenhalle',
        'loc.town.alderwatch.at10':'Alchemie','loc.old_crown_catacombs':'Eingang','realm.valedorn_crown':'Unterwegs'})[t]
        || (t.includes('_s')?'Kammer '+t.split('_s').at(-1):'Unterwegs');
    const action=r=>({'Go inside':'Direkt eintreten','Go on':'Weitergehen','Sneak inside':'Hineinschleichen','Sneak on':'Leise weiter',
        'quest.turn_in':'Belohnung abholen','quest.abandon':'Auftrag aufgeben','guild.register':'Registrieren','board.read':'Aufträge ansehen',
        'Flee':'Fliehen','#rest 120':'120 Minuten Rast versuchen','#quiver recover':'Pfeile bergen'})[r.Eingabe] ||
        (r.Eingabe.startsWith('Go ')?'Reise · '+place(r.Ort):r.Eingabe.startsWith('I buy')?'Heiltrank kaufen':
        r.Eingabe.replace('Drink + ','Trank + ').replace('ranger.power_shot','Power Shot ·').replace('Restless Skeleton','Skelett').replace('Skeletal Gravekeeper','Grabwächter').replace(/ (unaware|aware|unknown)$/,''));
    const button=(txt,fn,pressed=false)=>{
        const b=document.createElement('button');b.textContent=txt;b.onclick=fn;
        b.setAttribute('aria-pressed',String(pressed));return b;
    };
    let c,p,i;
    function open(index) {
        c=cases[index]; p=c.paths[0]; i=c.pivot;
        $('cases').replaceChildren(...cases.map((v,k)=>button(v.seed+' · '+v.title,()=>open(k),k===index)));
        $('question').textContent=c.question;
        $('compare').open=false;
        $('rows').innerHTML=[...c.paths,...c.compare.map(end=>({end,label:({stay:'Gleich lang warten',returnWait:'120 Min. warten',returnNow:'Sofort zurück'})[end.policy]+' *'}))]
            .map(({label,end:e})=>'<tr>'+[label,outcome(e),time(e.minute),e.hp,e.sta,e.shots,e.ambushes,e.gold].map(t=>'<td>'+safe(t)+'</td>').join('')+'</tr>').join('');
        $('aside').textContent=({
            6110:'Nur die drei leisen Wege teilen den Zustand mit 24 HP. Direkt bleiben 25 HP. Die beiden direkten Wege stimmen bis zur Rückkehr in die Halle überein.',
            6129:'Der leise Weg dauert zwei Minuten länger. Fünf Hinterhalte lassen den Schützen bei 80 HP, trotz der höheren Zahl einzelner Gefechte.',
            6134:'Die Unterbrechung kommt nach 54 Minuten. Gleich langes Warten führt zum selben Endzeitpunkt mit 8 HP und 45 STA weniger.',
            6116:'Das Tor ist bei der Rückkehr ausgelastet. Selbst die sofortige Rückkehr scheitert in diesem Verlauf.',
            6149:'Mit Rast bleiben 20 HP. Warten oder sofortige Rückkehr reichen hier jeweils mit 1 HP.'
        })[c.seed]+(c.compare.length?'  * Nur Endwerte aus der Vergleichsreihe.':'');
        draw();
    }
    function draw() {
        const a=p.rows, r=a[i], last=i===a.length-1, prev=a[i-1];
        $('paths').replaceChildren(...c.paths.map(v=>button(v.label,()=>{
            p=v;i=c.seed===6110?(v.id==='returnRest'?16:12):c.pivot+1;draw();
        },p===v && i>c.pivot)));
        $('stamp').textContent='Zug '+r.Zug+' · '+time(r.Minute)+' Uhr · '+place(r.Ort);
        $('now').textContent=action(r);
        $('status').textContent=last?outcome(p.end):i<=c.pivot?'Vor der Wahl':p.label;
        $('pools').innerHTML=['HP','STA','Pfeile','Gold','Level','Präzision'].map(k=>{
            const d=prev && (r[k]-prev[k]);
            return '<div><small>'+k+'</small><strong>'+(r[k]||'–')+'</strong>'+(d?'<em class="'+(d<0?'minus':'')+'">'+(d>0?'+':'')+d+'</em>':'')+'</div>';
        }).join('');
        $('events').innerHTML=(r.Kampf==='—'?[r.Eingabe]:r.Kampf.split(' / ')).map(t=>'<div>'+safe(t.replace(/mon\.old_crown_catacombs_c1_l1_e1_(\d)/g,(_,n)=>'Skelett '+String.fromCharCode(64+Number(n))).replaceAll('mon.old_crown_catacombs_c1_l1_e2','Grabwächter').replaceAll('mon.old_crown_catacombs_c1_l1_e3','Wächter').replace(/^(\d+) /,'R$1 · ').replace(/\bpc\b/g,'Du'))+'</div>').join('');
        $('raw').textContent=r.Eingabe+' · '+r.Ort+' · '+r.Kampf;
        $('before').disabled=i===0; $('next').disabled=last; $('end').disabled=last;
        $('bar').max=a.length-1; $('bar').value=i;
        $('trace').replaceChildren(...a.map((v,j)=>button(time(v.Minute)+'   '+(j<=i?action(v):'· · ·'),()=>{i=j;draw();},j===i)));
        const active=$('trace').children[i];
        $('trace').scrollTop=active.offsetTop-$('trace').clientHeight/2+20;
        $('next').textContent=i===c.pivot?'Weiter · '+p.label:'Weiter →';
    }
    $('home').onclick=()=>{i=0;draw();};
    $('back').onclick=()=>{i=c.pivot;draw();};
    $('end').onclick=()=>{i=p.rows.length-1;draw();};
    $('bar').oninput=e=>{i=+e.target.value;draw();};
    $('before').onclick=()=>{i--;draw();};
    $('next').onclick=()=>{i++;draw();};
    open(0);
}
const html=`<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Avereth · Der Weg zum Wächter</title><style>
*{box-sizing:border-box}body{margin:0;color:#f1ece0;background:radial-gradient(ellipse at 30% 0,#203b38,#0d191b 75%);font:15px/1.5 system-ui;min-height:100vh}
main{width:min(1110px,94%);margin:auto;padding:22px 0}header,nav,.row,#paths{display:flex;align-items:center;gap:8px;flex-wrap:wrap}header,.row{justify-content:space-between}
header b{font:23px Georgia;letter-spacing:.21em;color:#e9c17b}a,summary,#stamp{color:#e9c17b}
h1,h2,p{margin:0 0 8px}h1{font:36px Georgia}h2{font:25px Georgia}small,p,#status,footer{color:#b4c9c4}header,nav,section,details{margin-bottom:14px}
button{color:#e1ece7;background:#13272a;border:1px solid #435c58;border-radius:6px;cursor:pointer;padding:9px 13px;font:14px system-ui}
button:hover,button[aria-pressed=true]{border-color:#e9c17b;color:#ffe1a0;background:#304137}
:focus-visible{outline:2px solid #e9c17b}button:disabled{opacity:.5}
#next{font-weight:bold;background:#e9c17b;color:#142427}.grid{display:grid;grid-template-columns:2fr 1fr;gap:14px}
section,details{background:#142427;border:1px solid #36524d;padding:18px;border-radius:10px;min-width:0}
#decision{background:linear-gradient(100deg,#204441,#172f32)}#decision p{color:#eff1dd}
#paths button{flex:1;min-width:130px}#paths button:last-child:nth-child(5){border-style:dashed}
#trace{position:relative;max-height:300px;overflow:auto;scrollbar-color:#50645e transparent}
#trace button{display:block;width:100%;text-align:left;white-space:pre-wrap;margin:2px 0}
#pools{display:grid;grid-template-columns:repeat(6,1fr);margin:14px 0;border-block:1px solid #36524d}
#pools>div{padding:10px 0}strong{font:24px Georgia;display:block;color:#a6e2c6}em{font:13px system-ui;color:#a6e2c6}.minus{color:#ffb194}
#events{min-height:80px;font-size:14px;overflow-wrap:anywhere}input{width:100%;accent-color:#e9c17b}
summary{cursor:pointer}details{overflow:auto}td,th{text-align:left;padding:6px 12px;border-bottom:1px solid #36524d;white-space:nowrap}table{width:100%;border-collapse:collapse}
#raw{overflow-wrap:anywhere;font:13px monospace}#aside{margin-top:12px}
@media(max-width:780px){.grid{grid-template-columns:1fr}#pools{grid-template-columns:repeat(3,1fr)}h1{font-size:29px}#trace{max-height:180px}}
</style><main><header><b>AVERETH</b><a href="Spielprobe.html">Zur Kampfprobe an der Furt →</a></header>
<h1>Der Weg zum Wächter</h1><p>Reedwatch · Kopfgeld in Alderwatch · Zehn aufgezeichnete Spielverläufe</p>
<nav id="cases" aria-label="Versuchsreihe"></nav><section id="decision"><p id="question"></p><div id="paths"></div></section>
<div class="grid"><section><div class="row"><small id="stamp"></small><small id="status"></small></div>
<h2 id="now" aria-live="polite"></h2><div id="pools"></div><div id="events"></div>
<input type="range" min="0" id="bar" aria-label="Zeitachse"><div class="row"><button id="before">← Zurück</button><button id="next">Weiter →</button><button id="end">Zum Ausgang</button></div>
</section><section><div class="row"><h2>Reiseverlauf</h2><button id="home">Start</button><button id="back">Zur Wahl</button></div><div id="trace"></div></section></div>
<details id="compare"><summary>Ausgänge vergleichen · enthält Spoiler</summary><table><thead><tr><th>Weg</th><th>Ausgang</th><th>Uhr</th><th>HP</th><th>STA</th><th>Schüsse</th><th>Hinterhalte</th><th>Gold</th></tr></thead><tbody id="rows"></tbody></table><p id="aside"></p></details>
<details><summary>Originaleintrag der Engine</summary><p id="raw"></p></details>
<footer>Die Tasten wechseln zwischen protokollierten Entscheidungen. Gleiche Seeds können nach anderen Aktionen zu anderen Würfen führen. Mehrere Einträge desselben Zugs zeigen etwa die Punktevergabe. Präzision zählt Laufbahnbelege.</footer>
</main><script>(${viewer})(${JSON.stringify(cases).replaceAll('<','\\u003c')})</script></html>`;
writeFileSync(file('Reise.html'),html);
