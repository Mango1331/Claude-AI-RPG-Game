import {stageClock} from '../../src/ui/stage/animation-clock.js';
import {images,use,clamp,W,H,g,ease,mix,layer,local,pop,dot,alpha,glow} from './ink.js';
import {flutter} from './motif.js';
import {S,$,toggleSound,note,chord} from './controls.js';
import atlas from './atlas.js';
import magic from './magic.js';
import voice from './voice.js';
import jewel from './jewel.js';
const scenes=[atlas,magic,voice,jewel];
const paths=[
 'M12 2l9 5v10l-9 5-9-5V7z M12 2c-7 7-7 13 0 20 7-7 7-13 0-20M3 9q9 6 18 0',
 'M12 1L15 9 22 12 15 15 12 23 9 15 2 12 9 9Z M2 4H6 M4 2V6 M18 19H22 M20 17V21',
 'M3 5Q12 0 21 5V15Q16 18 11 17L6 21 7 16 3 15Z M8 8H16 M8 12H13',
 'M2 9L7 3H17L22 9 12 22Z M2 9H22 M7 3L12 9 17 3 M8 9L12 22 16 9',
 'M3 9H7L12 5V19L7 15H3Z M16 9L21 14 M21 9L16 14',
 'M3 9H7L12 5V19L7 15H3Z M16 8Q20 12 16 16 M19 5Q25 12 19 19',
 'M3 9V3H9 M15 3H21V9 M3 15V21H9 M15 21H21V15',
 'M9 5H6V19H9ZM18 5H15V19H18Z','M6 4V20L20 12Z',
 'M5 8A8 8 0 1 1 5 17 M4 3V9H10'];
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+([7,8].includes(k)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[k]+'"/></svg>';
const menu=['Atlas','Magie','Gespräch','Fundstück'];
const canvas=$('screen'),ctx=canvas.getContext('2d',{alpha:false}),speed=[1,1.5,.25,.5];
let frame=null,last,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,rate=0,ready=false;
const scene=()=>scenes[S.page],cfg=()=>scene().opts;
const favorites=[];
let crossing;
function update(){
    if(!ready)return;
    $('scrub').value=String(Math.round(S.p*1000));
    $('scrub').style.setProperty('--p',S.p*100+'%');
    const st=scene().phase(cfg());
    if($('phase').textContent!==st)$('phase').textContent=st;
}
function draw(){
    if(!ready)return;
    use(ctx,()=>{
        scene().draw(cfg());
        if(crossing)iris()
    });
    update()
}
// An iris around the active address or pin. The next scene already accepts input.
function cross(i,x,y){
    const still=paused?null:layer(()=>g.drawImage(canvas,0,0));
    openScene(i);
    if(still){crossing={still,x,y};draw()}
}
function iris(){
    const p=ease(0,.91,S.stamp);
    if(p===1){crossing=null;return}
    const {x,y,still}=crossing;
    const u=mix(x,S.page===2?935:720,p),v=mix(y,S.page===2?686:412,p);
    const r=48+1220*p*p;
    const mask=new Path2D();mask.rect(0,0,W,H);mask.arc(u,v,r,0,2*Math.PI);
    g.save();g.clip(mask,'evenodd');
    local(u,v,0,1+p);g.drawImage(still,-x,-y);pop();g.restore();
    alpha(1-ease(.57,1,p));
    dot(u,v,r,null,'#fff5b4',4);dot(u,v,r+12,null,'#f9be70',1.8);
    glow(u,v,252,'#ffb234',.66);flutter(u,v,-.13,1.08+p,S.time);pop()
}
function pause(value){
    paused=value;
    if(value&&crossing){crossing=null;draw()}
    $('play').innerHTML=icon(paused?8:7);$('play').ariaLabel=paused?'Abspielen':'Pause';
    if(frame!==null){stageClock.cancel(frame);frame=null}
    last=null;
    if(!paused&&ready)frame=stageClock.request(tick)
}
function tick(now){
    frame=null;
    const dt=last==null?0:clamp((now-last)/1000,0,.09)*speed[rate];
    last=now;S.time+=dt;S.stamp+=dt;
    const prev=S.p;
    S.p=(prev+dt/scene().duration(cfg()))%1;
    scene().cue?.(prev,S.p,cfg());
    draw();
    if(!paused)frame=stageClock.request(tick)
}
const snapshot=()=>JSON.stringify([S.page,S.page===1&&cfg().art===2?{art:2,crowd:cfg().crowd}:cfg(),S.page===1?null:S.stone]);
function mark(){
    const saved=favorites.some(f=>f.key===snapshot());
    $('pick').innerHTML=saved?'<span>★</span> Gemerkt':'<span>☆</span> Merken';
    $('pick').ariaPressed=String(saved);
    $('collection').querySelector('em').textContent=favorites.length
}
function panel(focus){
    const sc=scene(),o=cfg();
    $('director').innerHTML=sc.panel(o);
    const [sub,t]=sc.title(o);
    $('title').innerHTML=t?'<small>'+sub+'</small><strong>'+t+'</strong>':'';
    $('tip').textContent=sc.tip(o);
    for(const [i,b] of [...$('tabs').children].entries()){
        b.classList.toggle('on',i===S.page);b.ariaPressed=String(i===S.page)
    }
    if(focus)$('director').querySelector(focus)?.focus({preventScroll:true});
    mark()
}
function openScene(i,select=true){
    crossing=null;
    scene().leave?.();
    S.down=false;S.hover=false;S.mouse=[720,450];canvas.style.cursor='default';
    S.page=i;S.p=scene().start??0;S.time=0;S.stamp=0;
    scene().enter?.(cfg());panel();draw();
    if(select)chord([220,196,261.63,293.66][i])
}
function command(key,i,focus){
    crossing=null;
    if(key==='goto'){openScene(i);return}
    if(key==='stone'){S.stone=i;chord([329.63,392,440][i])}
    else if(key==='restart'){S.p=0;S.time=0;S.stamp=0;pause(false);scene().seek?.();chord(196)}
    else {
        const res=scene().change?.(key,i,cfg());
        if(res==='goto')return;
        if(!res)cfg()[key]=i;
        note(480+i*55,.33,.041);
        S.stamp=0
    }
    panel(focus);draw()
}
S.cross=cross;S.command=command;S.paused=()=>paused;S.refresh=()=>{panel();draw()};
$('director').onclick=e=>{
    const b=e.target.closest('button[data-key]');if(!b)return;
    command(b.dataset.key,+b.dataset.i,'[data-key="'+b.dataset.key+'"][data-i="'+b.dataset.i+'"]')
};
$('director').onchange=e=>{if(e.target.matches('select'))command(e.target.dataset.key,+e.target.value,'select[data-key="'+e.target.dataset.key+'"]')};
$('tabs').innerHTML=menu.map((t,i)=>'<button data-page="'+i+'">'+icon(i)+t+'</button>').join('');
$('tabs').onclick=e=>{const b=e.target.closest('[data-page]');if(b)openScene(+b.dataset.page)};
$('play').onclick=()=>pause(!paused);
$('rewind').innerHTML=icon(9);$('rewind').onclick=()=>command('restart',0);
$('speed').onclick=()=>{rate=(rate+1)%speed.length;$('speed').textContent=String(speed[rate]).replace('.',',')+'×'};
$('sound').innerHTML=icon(4);
$('sound').onclick=()=>{
    toggleSound();const yes=$('sound').ariaPressed!=='true';
    $('sound').ariaPressed=String(yes);$('sound').innerHTML=icon(yes?5:4)
};
$('scrub').oninput=e=>{pause(true);S.p=e.target.value/1000;S.time=S.p*scene().duration(cfg());S.stamp=2;scene().seek?.();draw()};
document.addEventListener('visibilitychange',()=>{last=null;S.down=false});
let down;
function input(e,op){
    const b=canvas.getBoundingClientRect();
    const x=(e.clientX-b.left)/b.width*W,y=(e.clientY-b.top)/b.height*H;
    const [u,v]=S.mouse;S.hover=op!=='cancel';S.mouse=[x,y];
    if(op==='down'){crossing=null;canvas.setPointerCapture(e.pointerId);S.down=true;down=[x,y]}
    if(op==='up'||op==='cancel'){S.down=false;if(op==='up'&&down&&Math.hypot(x-down[0],y-down[1])<10)op='tap';down=null}
    if(S.page===0&&op==='tap')draw();
    scene().point?.(op,x,y,x-u,y-v,cfg());
    if(paused)draw()
}
for(const type of ['down','move','up','cancel'])canvas.addEventListener('pointer'+type,e=>input(e,type));
canvas.addEventListener('pointerleave',()=>{if(!S.down){S.hover=false;S.mouse=[720,450];if(paused)draw()}});
function big(on){document.body.classList.toggle('big',on);$('enlarge').ariaPressed=String(on);$('enlarge').ariaLabel=on?'Zurück zur Regie':'Bühne vergrößern';if(paused)draw()}
$('enlarge').innerHTML=icon(6);$('enlarge').onclick=()=>big(!document.body.classList.contains('big'));
$('pick').onclick=()=>{
    const key=snapshot(),i=favorites.findIndex(f=>f.key===key);
    if(i<0){favorites.push({key,name:menu[S.page]+' · '+scene().name(cfg()),p:S.p,time:S.time});chord(440)}
    else favorites.splice(i,1);
    mark()
};
function list(){
    $('paper').innerHTML='<h2>Meine Favoriten</h2><p>Diese Auswahl bleibt bis zum Schließen oder Neuladen der Datei erhalten. Öffne eine gemerkte Einstellung als Standbild und spiele ab dort weiter.</p>'+
        (favorites.length?favorites.map((f,i)=>'<div class="row"><button data-read="'+i+'">'+f.name+'</button><button data-remove="'+i+'" aria-label="Entfernen">×</button></div>').join('')+'<button class="cta" id="print">Liste als Text sichern</button>':'<p>Mit ☆ Merken hältst du eine Variante fest.</p>');
    if(!$('drawer').open)$('drawer').showModal()
}
$('collection').onclick=list;
$('paper').onclick=e=>{
    const d=e.target.dataset;
    if(d.remove!=null){favorites.splice(+d.remove,1);mark();list()}
    if(d.read!=null){
        const f=favorites[d.read],[i,options,stone]=JSON.parse(f.key);
        $('drawer').close();pause(true);S.stone=stone??S.stone;Object.assign(scenes[i].opts,options);openScene(i);
        S.p=f.p;S.time=f.time;S.stamp=2;draw()
    }
    if(e.target.id==='print'){
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob(['Avereth · Nachtfalter\n\n'+favorites.map(f=>f.name+' · '+Math.round(f.p*100)+' %').join('\n')],{type:'text/plain'}));
        a.download='Avereth-Favoriten.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
    }
};
$('guide').onclick=()=>{
    $('paper').innerHTML='<h2>Nachtfalter</h2><p>Vier Szenen aus einer möglichen anderen Ausgabe von Avereth. Folge dem Falter von der Karte in die Gilde und bis ins Innere seines Uhrwerks.</p><p><b>1–4</b> wechselt die Szene. <b>Leertaste</b> hält das Bild an. Ziehe an der Zeitleiste, um einen Moment genau zu treffen. <b>R</b> beginnt von vorn. <b>F</b> vergrößert die Bühne. Mit <b>Esc</b> kehrst du zurück.</p><p>Die Bildstudien laufen in Schleifen. Ton ist anfangs aus. Die Demo liest weder Chats noch Spielstände. Die Auswahl der Favoriten bleibt lokal in diesem Fenster.</p><p>Atlas IV und Kampfvorlagen aus A0 .307. Das Licht auf der Straße veranschaulicht einen Reiseplan. Wetter, Begleiterin und Schmuck sind freie Illustrationen. Es werden keine Spielzüge ausgeführt.</p><p>Schriften unter SIL Open Font License · Cinzel, Alegreya, Inter. Die Lizenztexte liegen im HTML-Quelltext.</p>';
    $('drawer').showModal()
};
window.addEventListener('keydown',e=>{
    if($('drawer').open||e.altKey||e.ctrlKey||e.metaKey||!ready||e.target.matches('select'))return;
    if(e.key==='Escape')big(false);
    if(e.key===' '&&(!e.target.matches('button')||e.target.matches('[data-page],[data-key]'))){pause(!paused);e.preventDefault()}
    if(e.key.toLowerCase()==='r')command('restart',0);
    if(e.key.toLowerCase()==='f')$('enlarge').click();
    if(/^[1-4]$/.test(e.key))openScene(+e.key-1)
});
async function start(){
    $('app').inert=true;
    await Promise.all(Object.entries(study.images).map(async([key,url])=>{
        const i=new Image();i.src=url;await i.decode();images[key]=i
    }));
    await Promise.all(['600 22px AvDisplay','24px AvStory','16px AvText'].map(k=>document.fonts.load(k)));
    ready=true;openScene(0,false);pause(paused);
    $('splash').hidden=true;$('app').inert=false
}
start().catch(e=>{console.error(e);$('splash').textContent='Die Bilder konnten nicht geladen werden. Bitte die vollständige HTML-Datei lokal öffnen.'});
