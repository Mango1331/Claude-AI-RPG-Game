import {stageClock} from '../../src/ui/stage/animation-clock.js';
import {show} from '../../src/ui/stage/world/view.js';
import {indexSheets,projectAtlas} from '../../src/ui/stage/world/projection.js';
import {followRoad} from '../../src/ui/stage/world/navigator.js';
import {playTrail} from '../../src/ui/stage/voyage.js';
import {dialogue} from '../../src/ui/stage/dialogue.js';
import {battleScore} from '../../src/ui/stage/combat-timeline.js';
import {createScene} from '../../src/ui/stage/combat-scene.js';
import {playbackOptions} from '../../src/ui/stage/scene-model.js';
import {phaseAt} from '../../src/ui/stage/combat-recipes.js';
import {composeParts,illuminate} from '../../src/ui/stage/combat-parts.js';

const $=id=>document.getElementById(id);
const {study}=window;
const urls=new Map();
window.plate=id=>{
    if(!urls.has(id)){
        const bytes=Uint8Array.from(atob(study.plates[id]),c=>c.charCodeAt(0));
        urls.set(id,URL.createObjectURL(new Blob([bytes],{type:'image/webp'})));
    }
    return urls.get(id);
};
const index=indexSheets(study.world,study.blocks);
const content={rules:study.rules};
const town=projectAtlas(study.town,content,index);
const road=projectAtlas(study.from,content,index);
const note=text=>$('note').textContent=text;
let stop=()=>{},generation=0;
function mount(html,sky){
    stop();generation++;
    const host=document.createElement('div');
    $('viewer').replaceChildren(host);
    if(!html)return host;
    const root=host.attachShadow({mode:'open'});
    root.innerHTML='<style>'+study.css+`
    #avs-stage{position:absolute;inset:0;background:#14241d center / cover;--avs-ink:#ffebc5;--avs-gold:#ffdb97}
    #avs-field{position:absolute;inset:0;container:field / size;background:transparent}
    #avs-stage .ac-report{animation:none}
    #avs-stage .avs-voice{width:min(86%,805px);bottom:11%;font-size:clamp(20px,2.4vw,32px);border-radius:100px 12px 12px 100px;padding:12px 16px 12px 6px}
    #avs-stage .avs-voice canvas{width:clamp(130px,18vw,220px);margin:-22px 10px -22px -12px}
    #avs-stage .avs-voice strong{font-size:20px}
    #prose{position:absolute;top:7%;left:5%;padding:20px 28px;width:min(78%,760px);font:23px/1.36 AvStory,serif;background:#0a1a22ee;border-left:3px solid #ffe2a3;white-space:pre-line}
    #prose strong{display:block;color:#ffde9a;font:600 16px AvDisplay,serif;margin-bottom:8px}
    #path{position:absolute;right:1.5%;top:4%;width:23%;border:2px solid #f7d084;background:#0b2831;box-shadow:0 6px 24px #150e17a1}
    .avv-journey{pointer-events:none}
    #paid{position:absolute;bottom:15%;right:3%;background:#10232df5;padding:16px 22px;font:22px AvStory,serif;border:1px solid #ecb674}
    </style><section id="avs-stage" data-motion="full"><div id="avs-field">`+html+'</div></section>';
    root.getElementById('avs-stage').style.backgroundImage='url("'+study.images[sky]+'")';
    return root;
}
function button(label,fn,host=$('controls')){
    const b=document.createElement('button');b.textContent=label;b.onclick=fn;
    host.append(b);return b;
}
function choose(labels,fn){
    const choices=labels.map((n,i)=>button(n,()=>{
        choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
        fn(i);
    }));
    choices[0].click();
}
function menu(list,label){
    const el=document.createElement('select');el.setAttribute('aria-label',label);
    for(const entry of list)el.add(new Option(...entry));
    $('controls').append(el);
    return el;
}
function atlas(){
    const places=Object.values(town.db).filter(o=>o.role&&o.t==='service'&&town.reverse.has(o.id));
    const guild=places.find(o=>o.role==='guild');
    const door=places.find(o=>o.role==='inn')||places.at(-1);
    choose(['Schmiede','Gilde',door.n,'Weltkarte','Weg nach Matwick'],i=>{
        const host=mount();
        const place=[study.address,town.reverse.get(guild.id),town.reverse.get(door.id),{target:'world'},'town.matwick'][i];
        const api={chat:[],state:i===4?study.from:study.town,content,placeId:place,memory:{},motion:'full',
            go(){note('Die Adresse wurde an die Reiseplanung übergeben. In dieser Sichtung wird nichts gesendet.')},
            open(){note('Das Auftragsbuch ist im Spiel erreichbar.')}};
        stop=show(host,api,index);
        const root=host.shadowRoot;
        if(i!==4)root.querySelector('button[data-mode=relief]').click();
        else root.querySelector('.waylist summary')?.click();
        note(i===4?'Vorschau der drei Abschnitte. Unter „Reise“ lässt sich der bestätigte Halt abspielen.':
            'Kartenstile oben links wechseln. Über den Ortspfad zurückgehen, Nachbarn anklicken oder eine andere Adresse suchen.');
    });
}
function journey(){
    let halt;
    choose(['Kronstraße · Tag','Lichtstudie · Nacht'],i=>{
        const root=mount('<div id="journey"></div><svg id="path" viewBox="0 0 240 148"></svg><div id="paid" hidden></div>',i?'road-night':'road');
        const svg=root.getElementById('path'),paid=root.getElementById('paid');
        let follow=followRoad(svg,study.route,road,performance.now());
        const plan=i?{...study.plan,part:'night'}:study.plan;
        note('Alderwatch → Matwick · 60 + 55 + 60 Minuten. Die laufende Ansicht zeigt Bewegung, keine Ankunft.');
        let ended=false;
        const trail=playTrail(root.getElementById('journey'),{...study.cast,plan,motion:'full',pace:1,
            phase:'Unterwegs',onDone(){
                if(!ended){follow();svg.hidden=true;note('Reisebild übersprungen. Es wurde kein Ort gebucht.')}
                ended=true;
            }});
        halt=()=>{
            if(ended)return;
            ended=true;follow();
            follow=followRoad(svg,{...study.halt,stopped:true},road,performance.now());
            trail.finish(study.result,study.pulse);
            paid.textContent='PULSE · '+study.result.location+' · 87 / 175 Min.';paid.hidden=false;
            note('Gesicherter Zwischenhalt aus der lokalen Probe. Der Marker bleibt auf dem zweiten Abschnitt.');
        };
        stop=()=>{trail.cancel();follow()};
    });
    button('Bestätigten Halt zeigen',()=>halt());
}
function talk(){
    const names=['join','accept','hand','buy','sell','service'];
    const prose='Sera fragt: „Hörst du das auch?“\n»Nur den Regen«, sagt Dann Weaver.\nEine Stimme aus dem Saal ruft: „Die Lampen flackern!“';
    let count=0;
    choose(['Erzählstrom','Gilde','Annahme','Abgabe','Kauf','Verkauf','Dienstleistung'],i=>{
        const root=mount('<div id="prose"><strong></strong><span></span></div>',i>=4?'market':'guild-night');
        const field=root.getElementById('avs-field');
        const voice=dialogue(field);
        const own=generation;
        const paper=root.querySelector('#prose span');
        root.querySelector('#prose strong').textContent=i?'Lokaler Buchungsbeleg':'Erzählung · simuliertes Streaming';
        note(i?'Erneut anklicken für eine andere Formulierung zum selben Beleg. Die Sätze sind reine Darstellung.':
            'Der vollständige Text bleibt sichtbar. Zwei benannte Stimmen, dann eine unklare Zuordnung. Mit × die Sprechblasen beenden.');
        const line=i&&study.lines[names[i-1]][count++%3];
        let frame;
        voice.start({alive:()=>own===generation,line,animate:true});
        if(i){
            paper.textContent=['','Registrierung in der Gilde','Gildenauftrag angenommen','Gildenauftrag abgegeben','Ration gekauft','Ration zurückverkauft','Übernachtung gebucht'][i];
        }else{
            let time=0,last,n=0;
            function stream(now){
                time+=last?Math.min(96,now-last):0;last=now;
                const end=Math.min(prose.length,Math.floor(time/45)+3);
                if(n!==end){
                    n=end;paper.textContent=prose.slice(0,n);
                    voice.update(()=>({text:prose.slice(0,n),cast:study.castNPC,partial:n<prose.length}));
                }
                if(n<prose.length)frame=stageClock.request(stream);
            }
            frame=stageClock.request(stream);
        }
        stop=()=>{stageClock.cancel(frame);voice.clear()};
    });
}

function battle(){
    const scene=menu([['Flammenlanze · F',0],['Arkanwelle · F',1],['Grundangriff · F',2],['Eisbogen · Testrezept',3]],'Fähigkeit');
    const decor=menu([['Originalrezept',''],['Feuervogel · Studie','fire'],['Eklipse · Studie','shadow'],['Prismen · Studie','ice']],'Stil');
    const echo=menu([['Nachhall · Auto',''],['Blüten','petals'],['Kristalle','prisms'],['Keiner','off']],'Nachhall');
    let seek,toggle;
    const play=button('Pause',()=>toggle());
    const slider=document.createElement('input');slider.type='range';slider.min=0;slider.max=1000;
    slider.setAttribute('aria-label','Moment der Aktion');slider.oninput=()=>seek(+slider.value/1000);
    $('controls').append(slider);
    function start(){
        const root=mount('<div id="avs-motion" class="ac-playing"><div class="avs-combat ac-results" data-battle="actor"><div class="ac-cinema"><div class="ac-report"></div></div></div></div>','forest');
        const cinema=root.querySelector('.ac-cinema'),el=root.querySelector('.avs-combat');
        const example=study.encounters[scene.value],score=battleScore(example),beat=score[0];
        const {contact,duration,recipe}=beat;
        if(decor.value){
            recipe.element=decor.value;
            illuminate(recipe.parts,recipe.element,1.21);
            if(recipe.parts.core!=='off')recipe.parts=composeParts(recipe.parts,{trail:{ice:'frost',shadow:'smoke',fire:'flame'}[decor.value],core:decor.value==='ice'?'shard':recipe.parts.core});
        }
        if(echo.value)recipe.parts=composeParts(recipe.parts,{echo:echo.value});
        el.dataset.duel=String(beat.hits.length===1);el.dataset.pose=beat.pose;el.dataset.phase=beat.e.kind;
        root.querySelector('.ac-report').textContent=beat.e.text;
        note((decor.value||echo.value?'Stilprobe auf demselben Beleg. ':'Bühnenrezept. ')+
            (recipe.area?'Eine Front für die Gruppe. ':'')+'Ziele und Kontakt bleiben gleich. Mit dem Regler einzelne Momente betrachten.');
        let stage,frame,last,elapsed=-1,playing=true;
        function draw(ms){
            if(!stage||ms<elapsed){
                stage?.remove();elapsed=-1;
                stage=createScene(cinema,playbackOptions({motion:'full',pace:1,battle:'actor'}),example,score,'actor');
                stage.begin(beat,0);
            }
            for(const step of [contact,contact+430])if(elapsed<step&&ms>step)stage.draw(beat,step,step);
            el.dataset.fx=phaseAt(beat,ms);
            elapsed=ms;stage.draw(beat,ms,ms);
            slider.value=Math.round(ms/duration*1000);
        }
        function tick(now){
            const ms=elapsed+(last==null?0:Math.min(96,now-last));last=now;
            draw(ms>=duration?0:ms);
            frame=stageClock.request(tick);
        }
        function update(){
            play.textContent=playing?'Pause':'Weiter';
            stageClock.cancel(frame);last=null;
            if(playing)frame=stageClock.request(tick);
        }
        toggle=()=>{playing=!playing;update()};
        seek=f=>{playing=false;update();draw(f*(duration-1))};
        draw(0);update();
        stop=()=>{stageClock.cancel(frame);stage?.remove()};
    }
    scene.onchange=decor.onchange=echo.onchange=start;
    start();
}
const chapters=[['Atlas IV',atlas],['Reise',journey],['Magie',battle],['Gespräche',talk]];
const tabs=chapters.map(([name,open],i)=>button(name,()=>{
    tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    $('controls').replaceChildren();open();
},$('tabs')));
tabs[0].click();
