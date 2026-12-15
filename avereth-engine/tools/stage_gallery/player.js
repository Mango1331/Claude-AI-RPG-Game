/* Compiled only for the offline viewer. No ST host, engine input or provider. */
import {playSequence} from '../../src/ui/stage/combat-motion.js';
import {playPlate} from '../../src/ui/stage/rewards.js';
import {playCounter} from '../../src/ui/stage/interlude.js';
import {playVoyage} from '../../src/ui/stage/voyage.js';
import {battleArt} from '../../src/ui/stage/combat-art.js';
import {createStageSfx,rewardCue} from '../../src/ui/stage/sfx.js';
import {camera,breathe} from '../../src/ui/stage/continuity.js';

const by=id=>document.getElementById(id);
const sound=createStageSfx({
    document, AudioContext:window.AudioContext||window.webkitAudioContext,
    fetch:()=>fetch(audioBank),addEventListener:window.addEventListener.bind(window),
    removeEventListener:window.removeEventListener.bind(window)
});
const nav=document.querySelector('nav'), choose=by('choose'), action=by('play');
const hero={kind:'pc',id:'pc',role:'mage',label:'Alaric',weapon:'staff'};
const sequence=['Mage','Warrior','Rogue','Figuren','Ausrüstung','Waffen','Aktionen','Kämpfe','Reisen','Handel','Funde','Baukasten'];
const samples=sequence.flatMap(group=>gallery.filter(e=>e.group===group));
let current=samples.findIndex(e=>e.name==='Flame Lance'),epoch=0;
const release=[];
import {recipeDesk} from './workshop.js';
import {glint} from '../../src/ui/stage/combat-aegis.js';
const live={playSequence,playPlate,playVoyage,playCounter,camera,breathe,battleArt,glint};
const work=recipeDesk(play);
const comparison=by('compare'),pause=by('pause'),pace=by('pace');
const shadow=by('copy').attachShadow({mode:'open'});
let reference,pinned,paused=false;
const screens=[document];
function compareTo(edition){
    by('screens').classList.toggle('split',!!edition);
    by('reference').hidden=!edition;
    screens.length=1;
    if(!edition)return;
    screens.push(shadow);
    if(reference===edition)return;
    reference=edition;
    const sheets=edition==='old'?['iii']:['frame','combat','voyage','interlude','rewards'];
    shadow.replaceChildren();
    for(const sheet of [...sheets,'gallery']){
        const link=document.createElement('link');
        link.rel='stylesheet';link.href=sheet+'.css';shadow.append(link);
    }
    const empty=by('avs-stage').cloneNode(true);
    empty.querySelector('#avs-body').replaceChildren();
    shadow.append(empty);
}
function images(root,name){
    root.getElementById('avs-land').style.backgroundImage='url("./scenery/'+name+'.webp")';
}
for(const group of sequence){
    const count=samples.filter(e=>e.group===group).length;
    choose.add(new Option(group+'  ·  '+count,group));
}
by('count').textContent=samples.length+' Proben';
function select(i,now=true){
    reset();
    document.body.classList.remove('lab-open');
    current=(i+samples.length)%samples.length;
    const sample=samples[current];
    choose.value=sample.group;
    by('origin').textContent=sample.group+'   /   '+sample.source;
    document.querySelector('h1').textContent=sample.name;
    nav.replaceChildren();
    for(const [index,row] of samples.entries()){
        if(row.group!==sample.group)continue;
        const b=document.createElement('button'),n=document.createElement('span');
        n.textContent=String(nav.children.length+1).padStart(2,'0');
        b.append(n,row.name);nav.append(b);
        if(index===current)b.setAttribute('aria-current','true');
        b.onclick=()=>select(index);
    }
    nav.querySelector('[aria-current]').scrollIntoView({block:'nearest',inline:'nearest'});
    pinned=null;
    comparison.querySelector('[value=pin]').disabled=true;
    if(comparison.value==='pin')comparison.value='one';
    pace.options[0].disabled=!sample.result;
    if(!sample.result && pace.value==='0.5')pace.value='1';
    work.load(sample);
    action.textContent='▶ Abspielen';
    by('version').textContent='IV  ·  '+work.snapshot().title;
    by('info').textContent='Wähle eine Szene oder starte die Wiedergabe.';
    images(document,sample.scene);rest(document,live,sample);
    if(now)play();
}
function reset(){
    epoch++;
    for(const fn of release.splice(0))fn?.();
    sound.stop();
    pause.disabled=true;paused=false;pause.textContent='Pause';
    for(const root of screens)for(const id of ['avs-motion','avs-rewards','avs-transit'])root.getElementById(id).replaceChildren();
}
function rest(root,lib,sample,done=false){
    const body=root.getElementById('avs-body');
    body.replaceChildren();
    const figures=sample.result?.cast || [sample.plate?.hero || sample.hero || hero];
    const fallen=new Set(done?sample.result?.timeline.filter(e=>e.defeated===true || e.escaped===true).map(e=>e.target || e.actor):[]);
    for(const f of figures){
        if(fallen.has(f.id))continue;
        const el=document.createElement('div'),label=document.createElement('span');
        el.className='still';el.dataset.continuity=f.id;
        const {html,basis}=lib.battleArt(f,{look:sample.look});
        el.innerHTML=html;
        if(done && f.id==="pc" && sample.result?.timeline.some(e=>e.shimmer))lib.glint?.(el,"full");
        const face=f.side==='hostile'?-1:1;
        if(face!==basis)el.querySelector('svg').style.scale='-1 1';
        label.textContent=f.label || 'Alaric';el.append(label);body.append(el);
    }
    lib.breathe(body,{motion:'full'});
}
function later(callback,ms){
    const timer=setTimeout(callback,ms);
    release.push(()=>clearTimeout(timer));
}
function sync(){
    for(const root of screens){
        const speed=root.querySelector('[data-ac-speed]');
        if(!speed)continue;
        if(!speed.querySelector('[value="0"]'))speed.append(new Option('Pause','0'),new Option('½ ×','0.5'));
        speed.value=paused?'0':pace.value;
    }
    pause.textContent=paused?'Weiter':'Pause';
}
function run(root,lib,sample,design,token){
    const body=root.getElementById('avs-body'),motion=root.getElementById('avs-motion');
    const host=root.getElementById('avs-transit'),rewards=root.getElementById('avs-rewards');
    const audible=root===document;
    const speed=Number(pace.value);
    const api={look:sample.look,battle:'actor',motion:'full',pace:speed,carry:design?.carry,hero:sample.hero || hero,
        sfx:audible?sound.scope():()=>{},silence:()=>{if(audible)sound.stop();},
        phase:'Erzählung läuft',state:{entities:{pc:{sheet:{class:sample.hero?.archetype || 'mage'}}}},
        onReward:m=>{const code=rewardCue(m);if(audible && code)sound.play(code);},
        onDone:()=>{if(audible && token===epoch){pause.disabled=true;by('info').textContent='Die Probe ist beendet.';}}};
    function reward(){
        if(epoch===token && sample.plate)release.push(lib.playPlate(rewards,api,sample.plate));
    }
    images(root,sample.scene);rest(root,lib,sample);
    if(sample.result){
        later(()=>{
            const framing=lib.camera(body);
            rest(root,lib,sample,true);
            release.push(lib.playSequence(motion,{...api,framing,onBattleEnd(){api.onDone();reward();}},sample.result,design?.arrange));
            sync();
        },260);
    }else if(sample.plan || sample.counter || sample.ambient){
        const ctrl=sample.plan ? lib.playVoyage(host,{...api,plan:sample.plan,voyageStyle:sample.voyageStyle}) :
            lib.playCounter(host,api,sample.counter);
        release.push(()=>ctrl.cancel());
        reward();
        later(()=>ctrl.update('Weltabgleich läuft'),4700/speed);
        later(()=>{
            if(sample.land)images(root,sample.land);
            if(sample.plan && !sample.arrival){ctrl.cancel();api.onDone();return;}
            ctrl.finish(sample.arrival || {});
        },8250/speed);
    }else reward();
}
function note(sample){
    if(sample.name==='Letzte Reserven')return 'Szenentitel für M45. Nach der Welle trifft Goblin C Alaric von 31 auf 11 HP.';
    if(sample.name.endsWith('zwei Bänder'))return 'C steht im kurzen Band. Nur A und B im mittleren Band werden getroffen.';
    if(sample.name==='Barriere absorbiert')return 'Von 15 Schutzpunkten fangen 9 den Treffer ab. Die übrigen 6 bleiben aktiv.';
    if(sample.group==='Funde')return 'Die Quittung bleibt bis zum Schließen oder Szenenwechsel sichtbar.';
    if(sample.group==='Baukasten')return 'Diese Testfähigkeit wurde für den Prüfstand definiert.';
    if(sample.result)return comparison.value==='one'?'Die Zugbilanz zeigt die gebuchten Ergebnisse.':'Der Ton folgt der rechten Bühne.';
    return 'Die Verarbeitungsphasen sind für die Probe verkürzt.';
}
async function play(){
    reset();
    const sample=samples[current],token=epoch;
    const design=work.snapshot(),edition=comparison.value;
    if(by('sound').checked)await sound.unlock();
    if(epoch!==token)return;
    compareTo(edition==='one'?null:edition);
    by('version').title=design.title;
    by('version').textContent=(edition==='pin'?'B':'IV')+'  ·  '+design.title;
    by('caption').textContent=edition==='old'?'III  ·  Original':'A  ·  '+pinned?.title;
    by('info').textContent=note(sample);
    pause.disabled=!sample.result;
    action.textContent='↻ Wiederholen';
    if(edition!=='one')run(shadow,edition==='old'?BeforeIII:live,sample,edition==='old'?null:pinned,token);
    run(document,live,sample,design,token);
}
pause.onclick=()=>{paused=!paused;sync();};
by('pin').onclick=()=>{
    pinned=work.snapshot();
    comparison.querySelector('[value=pin]').disabled=false;
    comparison.value='pin';play();
};
comparison.onchange=play;
by('lab').onclick=()=>{
    if(by('workshop').hidden || !by('part-core'))select(samples.findIndex(e=>e.name==='Flame Lance'));
    document.body.classList.add('lab-open');
    by('workshop').scrollIntoView({block:'nearest'});
    by('parts').querySelector('select')?.focus({preventScroll:true});
};
by('sound').checked=!sound.muted;
by('sound').onchange=()=>{
    sound.setMuted(!by('sound').checked);
    if(!sound.muted)sound.unlock();
};
choose.onchange=()=>select(samples.findIndex(e=>e.group===choose.value));
pace.onchange=()=>{if(!pause.disabled)sync();else play();};
by('prev').onclick=()=>select(current-1);
by('next').onclick=()=>select(current+1);
action.onclick=play;
if(location.hash==='#figuren')current=samples.findIndex(e=>e.group==='Figuren');
select(current,false);
