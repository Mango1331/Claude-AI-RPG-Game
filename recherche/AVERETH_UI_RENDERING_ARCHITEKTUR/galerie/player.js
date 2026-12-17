const by=id=>document.getElementById(id);
for(const plate of archive.models.sieg.plates){
    plate.special=plate.items[plate.highlight];
    delete plate.highlight;
}
const scenes=[
    ['zauber','Feuerlanze','Zweikampf · Magie','Flame Lance',
        'Der Wolf steht auf lange Distanz. Die Feuerlanze kostet 16 MP und die bestätigten 37 Schadenspunkte besiegen ihn.','Engineprobe · Mage'],
    ['klinge','Ausfallschritt','Zweikampf · Klinge','Long Lunge',
        'Alaric schließt die Lücke und stößt zu. Die Buchung enthält einen Schritt und genau einen Treffer für 24 Schaden.','Engineprobe · Rogue'],
    ['gruppe','Gruppe','Gruppenkampf · Magie','Arcane Wave',
        'Die Welle trifft Goblin A und B in mittlerer Entfernung. Goblin C steht näher und bleibt unversehrt.','Engineprobe · Mage'],
    ['gilde','Gespräch','Alltag · Gildenhalle','Am Schreibtisch',
        'Sprechen und Zuhören wechseln sich ab. Die Gesten geben der Unterhaltung einen Rhythmus und lassen die Antwort offen.','Kostümprobe · Zwei Gelenkfiguren'],
    ['markt','Handel','Alltag · Markt','Proviant für unterwegs',
        'Eine Ration wechselt für zwei Gold den Besitzer. Die Szene zeigt den bereits gebuchten Kauf am Marktstand.','s08_handel · Nachricht 23'],
    ['reise','Aufbruch','Reise · Ortswechsel','Von der Gilde zu den Warrens',
        'Im simulierten Übergang zeigt A0 kurz wieder die Gilde. Im Versuch bleibt die Reise bis zur bestätigten Antwort sichtbar.','s01_stadt · 15–16 · Phasenlücke 1,2 s bei 1 ×'],
    ['halt','Zwischenhalt','Reise · PULSE','Halt an der Oststraße',
        'Das Ziel liegt hinter der Stadt. Ein Ereignis hält die Reise an der Oststraße auf. Die Bühne zeigt den tatsächlich erreichten Ort.','s01_stadt · Nachrichten 83–84'],
    ['sieg','Sieg & PP','Mossback Warrens · Elitesieg','Der nächste Rang',
        'Basic Attack steigt von 36/50 PP auf P2 mit 4 PP Rest. Flame Lance bleibt auf P1 und liegt jetzt bei 18 von 75 PP.','s01_stadt · Nachricht 51']
];
const shell=`<section id="avs-stage"><div id="avs-field">
    <div id="avs-land"></div><div id="avs-body"></div><div id="avs-transit"></div>
    <div id="avs-motion"></div><div id="avs-rewards"></div></div></section>`;
const style=`
:host{--avs-serif:AvStory,Georgia,serif;--avs-ink:#faefdb;--avs-gold:#f1d09a}
#avs-stage,#avs-field,#avs-land,#avs-transit,#avs-body{position:absolute;inset:0}
#avs-field{container:field / size}
#avs-land{background:50% 48% / cover no-repeat}
#avs-body{flex-direction:row;align-items:end;justify-content:center;gap:2%;padding:0 6% 6%;background:linear-gradient(transparent 65%,#030f19a0)}
#avs-body>.avs-troupe{height:100%;padding:0;justify-content:space-evenly}
#avs-body .still{display:flex;flex-direction:column;align-items:center;justify-content:end;gap:8px;
    flex:1;min-width:0;max-width:290px;height:76%;filter:drop-shadow(0 10px 7px #03060799)}
#avs-body .still svg{display:block;width:100%;height:auto;max-height:88%;min-height:0;overflow:visible}
#avs-body .still span{padding:5px 10px;text-align:center;border:1px solid #bba273;border-radius:4px;
    font:600 clamp(12px,2.1cqw,17px) AvDisplay,serif;background:#0a1921df;color:#ffe4ad;max-width:100%;overflow-wrap:anywhere}
#avs-field:has(.avi-stall,.avr-champion) #avs-body{visibility:hidden}
#avs-stage .avr-cta,#avs-stage [data-ac-speed]{display:none}`;
const displays=[before,after].map((lib,i)=>{
    const box=document.querySelectorAll('figure')[i],root=box.querySelector('.mount').attachShadow({mode:'open'});
    const sheet=document.createElement('style');sheet.textContent=sheets[i]+style;
    root.append(sheet);
    box.querySelector('.hash').textContent=archive.versions[i];
    return {lib,i,box,root,status:text=>box.querySelector('.phase').textContent=text,el:id=>root.getElementById('avs-'+id)};
});
const sound=after.createStageSfx();
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const origin=by('status').textContent;
const hero={kind:'pc',id:'pc',role:'mage',label:'Alaric',weapon:'staff',armor:'robe',stowed:true};
let active=0,epoch=0,bindings=[],deliveries=[],current,visible;
function clear(){
    epoch++;
    for(const cancel of bindings.splice(0))cancel?.();
    deliveries=[];
    sound.stop();
    by('cue').hidden=true;
    by('stop').disabled=true;
    by('status').textContent=origin;
    for(const d of displays){
        for(const a of d.root.querySelector('#avs-stage')?.getAnimations({subtree:true})||[])a.cancel();
        d.el('stage')?.remove();
    }
}
function later(ms,fn){
    const t=setTimeout(fn,ms);
    bindings.push(()=>clearTimeout(t));
}
function rest(d,done=false){
    const {result,partner,plates}=current;
    const cast=result?.cast || (partner?[hero,partner]:[plates?.[d.i]?.hero||hero]);
    const defeated=new Set(done?result?.timeline.filter(e=>e.defeated || e.escaped).map(e=>e.target || e.actor):[]);
    const layer=d.lib.actorLayer?.(d.el('body'),['tableau',d.el('stage').dataset.motion,false]);
    const row=document.createElement('div');
    row.className='avs-troupe';
    for(const f of cast){
        if(defeated.has(f.id))continue;
        const el=document.createElement('div');
        el.className='still';el.dataset.continuity=f.id;
        const {html,basis}=layer?layer.add(f):d.lib.battleArt(f,{});
        if(!layer)el.innerHTML=html;
        const direction=f.side==='hostile'||f===partner?-1:1;
        el.dataset.flip=String(direction!==basis);
        el.dataset.label=f.label||'Alaric';row.append(el);
    }
    layer?.mount(row,'.still');
    for(const slot of row.children){
        const svg=slot.querySelector('svg');
        const label=document.createElement('span');
        label.textContent=slot.dataset.label;slot.append(label);
        svg.style.scale=slot.dataset.flip==='true'?'-1 1':'';
    }
    d.el('body').replaceChildren(row);
}
function setLand(d,name){d.el('land').style.backgroundImage='url("'+picture(name)+'")';}
function reset(){
    clear();
    by('play').querySelector('span').textContent='Abspielen';
    visible=displays.filter(d=>by('view').value==='both'||by('view').value===String(d.i));
    document.querySelector('.stage').classList.toggle('single',visible.length===1);
    for(const d of displays){
        d.box.hidden=!visible.includes(d);
        if(d.box.hidden)continue;
        const node=document.createElement('template');node.innerHTML=shell;
        d.root.append(node.content);
        d.el('stage').dataset.motion=reduce.matches?'reduced':'full';
        setLand(d,current.scene);
        rest(d);
        d.status('Bereit');
    }
}
function playScene(d,token){
    const {el,lib,status}=d;
    const {result,plan,arrival,land,counter,gesture,plates}=current;
    const motion=el('stage').dataset.motion;
    const audible=d===visible.at(-1)&&by('audio').checked;
    const rate=Number(by('pace').value);
    const scene=el('body');
    // Wie die Bühne startet die Galerie für die untere Ebene die Ruheposen.
    // Beim Überdecken lassen sich laufende und pausierte Spuren direkt zählen.
    function cover(){
        lib.breathe(scene,{motion});
        lib.restActors?.(scene,true);
        const tracks=scene.getAnimations({subtree:true}).filter(a=>a.effect.getTiming().iterations===Infinity);
        const running=tracks.filter(a=>a.playState==='running').length;
        if(tracks.length)status('Ruheposen · '+running+' von '+tracks.length+' aktiv');
    }
    const api={motion,pace:rate,battle:'actor',hero,phase:'Erzählung entsteht',
        state:{entities:{pc:{sheet:{class:'mage'}}}},
        sfx:audible?sound.scope():null,
        silence(){if(audible)sound.stop();},
        onReward(m){if(audible)sound.play(lib.rewardCue(m));},
        onDone(){if(token===epoch){lib.restActors?.(scene,false);status('Beendet');}}
    };
    status('Spielt');
    if(result){
        const framing=lib.camera(el('body'));
        rest(d,true);
        cover();
        const view={...api,framing,onBattleEnd:api.onDone};
        bindings.push(lib.playSequence(el('motion'),lib.playbackOptions?.(view)??view,result));
        const speed=d.root.querySelector('[data-ac-speed]');
        if(speed && rate===.5){
            speed.append(new Option('½ ×','0.5'));
            speed.value='0.5';
        }
    }else if(plates){
        bindings.push(lib.playPlate(el('rewards'),api,plates[d.i]));
        status('Sieg');
    }else if(gesture){
        const actor=motion==='full' && lib.stageBusiness(el('body'),gesture);
        if(actor)bindings.push(()=>actor.cancel());
        const ink=lib.playCounter(el('transit'),api,null);
        bindings.push(()=>ink.cancel());
        later(4700,()=>ink.update('Weltabgleich läuft'));
        later(7200,()=>{if(actor)actor.cancel();ink.finish();});
    }else if(counter){
        const ctrl=lib.playCounter(el('transit'),{...api,phase:'Kauf bestätigt'},counter);
        bindings.push(()=>ctrl.cancel());
        later(5250/rate,()=>ctrl.finish());
    }else if(plan){
        cover();
        if(current.stop){
            // Der reine Zeichenpfad der neuen Bühne braucht nur die sichtbare
            // Reisegruppe. Auch der Zwischenhalt ist vorab projiziert.
            const ctrl=lib.playTrail?lib.playTrail(el('transit'),{
                ...lib.voyageCast(api),plan,motion,pace:rate,phase:api.phase,sfx:api.sfx,onDone:api.onDone
            }):lib.playVoyage(el('transit'),{...api,plan});
            bindings.push(()=>ctrl.cancel());
            later(2650/rate,()=>{if(!by('cue').hidden)ctrl.update('Weltabgleich läuft');});
            deliveries.push(()=>{
                setLand(d,land);
                if(lib.playTrail)ctrl.finish(current.resultView,current.stop);
                else ctrl.finish(arrival);
            });
        }else{
            // Der gleiche synthetische Hostablauf trifft die Regie beider
            // Stände. Das Modul entscheidet selbst, ob der Vorhang hält.
            const chat=[{is_user:true,mes:'Aufbruch'}];
            const ctrl=lib.presentation(el('transit'),{voyage:{
                voyagePlan:()=>plan,playVoyage:lib.playVoyage
            },interlude:{}},{scope:()=>api.sfx});
            const view={...api,chat,update:api.onDone};
            ctrl.start(chat,0);
            ctrl.commit({chat,index:0,before:api.state,narrated:true});
            ctrl.update(view,api.phase);
            bindings.push(ctrl.cancel);
            let close;
            function handoff(){
                if(chat.length>1)return;
                chat.push({is_user:false,mes:'Reisebericht'});
                close=ctrl.accept?.(chat,1);
            }
            later(2020/rate,()=>{
                if(by('cue').hidden)return;
                handoff();ctrl.update(view,'');status('Übergabe');
            });
            later(3220/rate,()=>{
                if(by('cue').hidden)return;
                ctrl.update(view,'Weltabgleich läuft');
                status('Weltabgleich');
            });
            deliveries.push(()=>{
                handoff();
                ctrl.end(chat,1,{events:arrival.events,extraction:{status:'applied'}});
                close?.();
                setLand(d,land);
                ctrl.update({...view,state:arrival.state},'');
                api.onDone();
            });
        }
    }
}
function confirmJourney(){
    by('cue').hidden=true;
    for(const finish of deliveries.splice(0))finish();
}
async function play(){
    reset();
    const token=epoch;
    by('stop').disabled=false;
    if(by('audio').checked && !(await sound.unlock()) && epoch===token)
        by('status').textContent='Der Browser hat den Ton nicht freigegeben.';
    if(epoch!==token)return;
    for(const d of visible)playScene(d,token);
    if(deliveries.length){
        by('cue').hidden=false;
        later(5050/Number(by('pace').value),confirmJourney);
    }
    by('play').querySelector('span').textContent='Wiederholen';
}
function select(index,start=true){
    active=(index+scenes.length)%scenes.length;
    const [key,,category,title,description,source]=scenes[active];
    current=archive.models[key];
    by('category').textContent=category;
    by('title').textContent=title;
    by('description').textContent=description;
    by('origin').textContent=source;
    by('position').textContent=(active+1)+' / '+scenes.length;
    for(const [i,button] of [...by('rail').children].entries()){
        if(i===active)button.setAttribute('aria-current','true');
        else button.removeAttribute('aria-current');
    }
    const rail=by('rail'),chosen=rail.children[active];
    if(rail.scrollWidth>rail.clientWidth)
        rail.scrollLeft=chosen.offsetLeft-rail.offsetLeft-(rail.clientWidth-chosen.offsetWidth)/2;
    const pace=by('pace');
    pace.options[0].disabled=!current.result;
    pace.disabled=!!current.gesture;
    if(pace.disabled||(!current.result && pace.value==='0.5'))pace.value='1';
    if(start)play();else reset();
}
const plates=[
    ['atelier','Körper','Die Klingenwacht','Achte beim Schritt auf die Last über dem Standbein. Wechsle die Kleidung und die Waffe. Die Gelenke bleiben an derselben Stelle, während sich die Silhouette ändert.'],
    ['tusche','Kampf','Die Drachenfurt','Das Licht trennt die beiden Silhouetten. Die Kontur des Drachen folgt einer verformbaren Kurve. Bänder und Spiegelung antworten auf die Bewegung der Klinge.'],
    ['reise','Reise','Der Lauf des Coldwell','Die Landkarte übernimmt die ganze Bühne. Beobachte den Wechsel des Maßstabs und den Moment, in dem das Bild am Ziel die Karte ablöst.'],
    ['gasse','Stadt','Die Laternen von Alderwatch','Handgezeichnete Pixelphasen teilen sich die Straße. In der Dämmerung werden die beleuchteten Fenster und Spiegelungen zur zweiten Ansicht desselben Ortes.'],
    ['falz','Flügel','Der Sonnenfalke','Blende das Netz ein. Die Flügelflächen verteilen ihre Bewegung über mehrere Gelenke. Die äußeren Federn folgen zeitversetzt.']
];
let plate=0;
function mountPlate(i){
    plate=i;
    const [key,,title,note]=plates[i], frame=document.createElement('iframe');
    by('plateTitle').textContent=title;
    by('plateNote').textContent=note;
    for(const [j,btn] of [...by('plates').children].entries()){
        if(i===j)btn.setAttribute('aria-current','true');
        else btn.removeAttribute('aria-current');
    }
    frame.title=title;
    frame.srcdoc=archive.studies[key];
    by('mountArt').replaceChildren(frame);
}
for(const [i,[,label]] of plates.entries()){
    const btn=document.createElement('button'), number=document.createElement('span');
    number.textContent='0'+(i+1);
    btn.append(number,label);
    btn.onclick=()=>mountPlate(i);
    by('plates').append(btn);
}
by('large').hidden=!document.fullscreenEnabled;
by('large').onclick=()=>by('mountArt').firstElementChild?.requestFullscreen().catch(()=>{});
function openPanel(key){
    if(by(key).getAttribute('aria-pressed')==='true')return;
    clear();
    by('mountLab').replaceChildren();
    by('mountArt').replaceChildren();
    for(const [tab,section] of [['solo','gallery'],['mass','lab'],['art','studio']]){
        by(tab).setAttribute('aria-pressed',String(key===tab));
        by(section).hidden=key!==tab;
    }
    if(key==='mass'){
        const frame=document.createElement('iframe');
        frame.title='Synthetische Formationen · Renderlabor';
        frame.srcdoc=archive.lab;
        by('mountLab').append(frame);
    }else if(key==='art')mountPlate(plate);
    else reset();
}
for(const [i,[key,label]] of scenes.entries()){
    const btn=document.createElement('button');
    btn.style.setProperty('--art','url("'+picture(archive.models[key].scene)+'")');
    const number=document.createElement('span'),txt=document.createElement('strong');
    number.className='index';number.textContent=String(i+1).padStart(2,'0');txt.textContent=label;
    btn.append(number,txt);btn.onclick=()=>select(i);by('rail').append(btn);
}
const help=document.querySelector('dialog');
help.querySelector('pre').textContent=archive.license;
by('about').onclick=()=>help.showModal();
by('art').onclick=()=>openPanel('art');
by('mass').onclick=()=>openPanel('mass');
by('solo').onclick=by('return').onclick=()=>openPanel('solo');
by('play').onclick=play;
by('stop').onclick=reset;
by('prev').onclick=()=>select(active-1);
by('next').onclick=()=>select(active+1);
by('cue').onclick=confirmJourney;
by('view').onchange=by('pace').onchange=play;
by('audio').onchange=()=>{if(by('audio').checked)play();else sound.stop();};
document.addEventListener('keydown',e=>{
    if(help.open||by('gallery').hidden||e.target.matches('select,input')||e.ctrlKey||e.altKey||e.metaKey)return;
    if(e.key==='ArrowRight')select(active+1);
    else if(e.key==='ArrowLeft')select(active-1);
    else if(e.key==='Escape')reset();
    else if(e.code==='Space' && !e.target.matches('button'))play();
    else return;
    e.preventDefault();
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!by('gallery').hidden)reset();});
const target=location.hash.slice(1);
select(Math.max(0,scenes.findIndex(([key])=>key===target)),false);
if(target==='formationen')openPanel('mass');
if(target==='studien')openPanel('art');
