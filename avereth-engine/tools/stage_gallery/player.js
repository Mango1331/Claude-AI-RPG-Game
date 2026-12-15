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
const body=by('avs-body'),stage=by('avs-stage'),motion=by('avs-motion');
const host=by('avs-transit'),rewards=by('avs-rewards');
const hero={kind:'pc',id:'pc',role:'mage',label:'Alaric',weapon:'staff'};
const sequence=['Mage','Warrior','Rogue','Waffen','Aktionen','Kämpfe','Reisen','Handel','Funde','Baukasten'];
const samples=sequence.flatMap(group=>gallery.filter(e=>e.group===group));
let current=samples.findIndex(e=>e.name==='Flame Lance'),epoch=0;
const release=[];
const images=name=>by('avs-land').style.backgroundImage='url("./scenery/'+name+'.webp")';
for(const group of sequence){
    const count=samples.filter(e=>e.group===group).length;
    choose.add(new Option(group+'  ·  '+count,group));
}
by('count').textContent=samples.length+' Proben';
function select(i,now=true){
    reset();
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
    images(sample.scene);
    action.textContent='▶ Abspielen';
    by('info').textContent=sample.result?'Mit „Abspielen“ oder der Szenenwahl startet die Probe.':
        'Die angezeigten Verarbeitungsphasen sind für die Probe verkürzt.';
    rest(sample);
    if(now)play();
}
function reset(){
    epoch++;
    for(const fn of release.splice(0))fn?.();
    sound.stop();
    motion.replaceChildren();rewards.replaceChildren();host.replaceChildren();
}
function rest(sample,done=false){
    body.replaceChildren();
    const figures=sample.result?.cast || [sample.plate?.hero || hero];
    const fallen=new Set(done?sample.result?.timeline.filter(e=>e.defeated===true || e.escaped===true).map(e=>e.target || e.actor):[]);
    for(const f of figures){
        if(fallen.has(f.id))continue;
        const el=document.createElement('div'),label=document.createElement('span');
        el.className='still';el.dataset.continuity=f.id;
        const {html,basis}=battleArt(f);
        el.innerHTML=html;
        const face=f.side==='hostile'?-1:1;
        if(face!==basis)el.querySelector('svg').style.scale='-1 1';
        label.textContent=f.label || 'Alaric';el.append(label);body.append(el);
    }
    breathe(body,{motion:stage.dataset.motion});
}
function later(callback,ms){
    const timer=setTimeout(callback,ms);
    release.push(()=>clearTimeout(timer));
}
async function play(){
    reset();
    const sample=samples[current],token=epoch;
    const pace=Number(by('pace').value);
    const volume=by('sound').checked;
    if(volume)await sound.unlock();
    if(epoch!==token)return;
    const sfx=sound.scope();
    const api={battle:'actor',motion:'full',pace,sfx,silence:()=>sound.stop(),hero,
        phase:'Erzählung läuft',state:{entities:{pc:{sheet:{class:'mage'}}}},
        onReward:m=>{const code=rewardCue(m);if(code)sound.play(code);},
        onDone:()=>{if(token===epoch)by('info').textContent='Die Probe ist beendet.';}};
    function reward(){
        if(epoch!==token)return;
        if(sample.plate)release.push(playPlate(rewards,api,sample.plate));
    }
    images(sample.scene);rest(sample);
    action.textContent='↻ Wiederholen';
    if(sample.result){
        by('info').textContent=sample.group==='Baukasten'?'Nur im Prüfstand erzeugte Testfähigkeit.':'Wiedergabe mit der Kampfregie der Spielbühne.';
        const framing=camera(body);
        later(()=>{
            rest(sample,true);
            release.push(playSequence(motion,{...api,framing,onBattleEnd(){api.onDone();reward();}},sample.result));
        },250);
    }else if(sample.plan || sample.counter || sample.ambient){
        by('info').textContent=sample.plan?'Reiseprobe mit verkürzter Erzählung und anschließendem Weltabgleich.':'Phasenwechsel im Prüfstand mit verkürzten Zeiten.';
        const ctrl=sample.plan ? playVoyage(host,{...api,plan:sample.plan,voyageStyle:sample.voyageStyle}) :
            playCounter(host,api,sample.counter);
        release.push(()=>ctrl.cancel());
        reward();
        later(()=>ctrl.update('Weltabgleich läuft'),4700/pace);
        later(()=>{
            if(sample.land)images(sample.land);
            if(sample.plan && !sample.arrival){ctrl.cancel();api.onDone();return;}
            ctrl.finish(sample.arrival || {});
        },8250/pace);
    }else{
        reward();by('info').textContent='Die Quittung bleibt bis zum Schließen oder Szenenwechsel sichtbar.';
    }
}
by('sound').checked=!sound.muted;
by('sound').onchange=()=>{
    sound.setMuted(!by('sound').checked);
    if(!sound.muted)sound.unlock();
};
choose.onchange=()=>select(samples.findIndex(e=>e.group===choose.value));
by('pace').onchange=play;
by('prev').onclick=()=>select(current-1);
by('next').onclick=()=>select(current+1);
action.onclick=play;
select(current,false);
