// Bind every animation and its plain-text equivalent to one committed receipt.
import {resultView} from '../model/combat_view.js';
import {knownHandle} from '../model/visibility.js';

const actionNames={
    enter:'tritt in den Kampf ein',move:'Schritt',sprint:'Sprint',sidestep:'Ausweichen',withdraw:'zieht sich zurück',
    turn_hostile:'wechselt die Seite',hold:'wartet',attack:'Angriff',surrender:'Kapitulation',skill:'Fähigkeit',
    flee:'Rückzug',item:'Gegenstand benutzt',negotiation:'Verhandlung',negotiation_answer:'Verhandlungsantwort'
};
const signed=n=>n>0?'+'+n:String(n).replace('-','−');
const summary=e=>e.pcDead?'Alaric ist tot':e.pcEscaped?'Alaric ist entkommen':e.reason==='negotiated'?'Einigung':
    e.escaped?.length?'Kampf beendet':e.defeated?.length?'Sieg':'Kampf beendet';

function describe(e,name,item) {
    const prefix=e.actor?name(e.actor)+' · ':'';
    if(e.kind==='end')return summary(e)+(e.xp?' · +'+e.xp+' EP':'');
    if(e.kind==='path' || e.kind==='approach') {
        const path=[e.from,e.via,e.to].filter(n=>n!=null).map(n=>Number.isFinite(n)?signed(n):n);
        return prefix+path.join(' → ')+(e.focus?' · Bezug '+name(e.focus):'');
    }
    if(e.kind==='hit') {
        const hp=Number.isFinite(e.before) && Number.isFinite(e.after)?' · HP '+e.before+' → '+e.after:'';
        return name(e.target)+hp+(e.defeated?' · besiegt':'');
    }
    const label=e.escaped?'entkommen':e.skillName || (e.item && item(e.item)) || actionNames[e.kind] || 'Aktion';
    return prefix+[label,e.target && name(e.target),e.band,
        e.cost?.amount && '−'+e.cost.amount+' '+e.cost.resource.toUpperCase(),
        e.restore && '+'+e.restore.amount+' '+e.restore.resource.toUpperCase(),
        e.ammo?.used && 'Munition −'+e.ammo.used].filter(Boolean).join(' · ');
}

export function combatResult(api) {
    if(!api.receipt)return null;
    const before=api.receipt.before || api.before;
    const result=resultView(api.state,api.revision,{...api.receipt,before});
    if(!result)return null;
    const names=new Map();
    const name=id=>{
        if(!names.has(id))names.set(id,knownHandle(api.state,api.content,id));
        return names.get(id);
    };
    const item=id=>before?.objects?.[id]?.holder?.entity==='pc'?before.objects[id].name:null;
    return {...result,timeline:result.timeline.map(e=>({...e,text:describe(e,name,item)}))};
}

// Limit effects to cards currently on screen. Switching to the list or committing the
// next action must never rely on the animation having finished.
function effect(overlay,e,animate) {
    const field=overlay.parentElement?.parentElement?.querySelector('.avs-combat .ac-field');
    if(!field)return;
    const box=field.parentElement.getBoundingClientRect();
    const card=id=>{
        const el=[...field.querySelectorAll('[data-avs-figure]')].find(x=>x.dataset.avsFigure===id);
        if(!el)return null;
        const bounds=el.getBoundingClientRect();
        const x=bounds.left+bounds.width/2,y=bounds.top+bounds.height/2;
        return x<box.left || x>box.right || y<box.top || y>box.bottom?null:{el,x,y};
    };
    const from=card(e.actor),to=card(e.target);
    if(e.kind==='hit' && to) {
        animate(to.el,[{filter:'none'},{filter:'brightness(1.7) sepia(.35)'},{filter:'none'}],410);
        return;
    }
    if(!from)return;
    if(e.kind==='enter')animate(from.el,[{opacity:.5},{opacity:1}],540);
    if(e.kind==='attack' && to) {
        const bounds=overlay.getBoundingClientRect();
        const spark=document.createElement('span');
        spark.className='ac-spark';
        spark.style.left=from.x-bounds.left+'px';
        spark.style.top=from.y-bounds.top+'px';
        spark.style.setProperty('--ac-flare',/flame|fire/.test(e.skill)?'#ffae58':'#8de6ed');
        const angle=Math.atan2(to.y-from.y,to.x-from.x);
        overlay.append(spark);
        animate(spark,[{transform:`rotate(${angle}rad) scale(.1)`,opacity:0},
            {opacity:1,offset:.34},{opacity:1,offset:.8},
            {transform:`translate(${to.x-from.x}px,${to.y-from.y}px) rotate(${angle}rad) scale(1.3)`,opacity:0}],610);
    }
}
// A terminal turn may have no board left to animate. Its miniature and path stay
// attached to the event caption. Only numeric engine waypoints get an arrow.
function beat(status,e,api,animate) {
    const id=e.kind==='hit'?e.target:e.actor;
    if(!id || !api.art)return;
    const label=knownHandle(api.state,api.content,id);
    const actor=document.createElement('span');
    actor.className='ac-mini';
    actor.setAttribute('aria-hidden','true');
    actor.innerHTML=api.art({id,label,kind:id==='pc'?'pc':api.state.entities[id]?.kind==='creature'?'monster':'npc'});
    status.prepend(actor);
    if(e.kind==='path') {
        const path=[e.from,e.via,e.to].filter(Number.isFinite);
        animate(actor,path.map(x=>({transform:'translateX('+Math.sign(x-e.to)*14+'px)'})),560);
    }else if(e.kind==='hit') {
        animate(actor,[{filter:'brightness(1.7)'},{filter:'none'}],430);
    }
}
export function playResult(overlay,api) {
    const result=combatResult(api);
    const entries=result?.timeline;
    if(!entries?.length)return;
    const root=document.createElement('div');
    root.className='avs-combat ac-results';
    const details=document.createElement('details');
    const head=document.createElement('summary');
    head.textContent='Zugbilanz';
    const list=document.createElement('ol');
    for(const entry of entries) {
        const li=document.createElement('li');
        li.textContent=(entry.round!=null?'R'+entry.round+' · ':'')+entry.text;
        list.append(li);
    }
    details.append(head,list);
    const status=document.createElement('span');
    status.setAttribute('role','status');
    const skip=document.createElement('button');
    skip.type='button';
    skip.textContent='Überspringen';
    root.append(details,status,skip);
    overlay.append(root);
    let timer,index=0;
    const animations=[];
    function stop() {
        clearTimeout(timer);
        while(animations.length)animations.pop().cancel();
        root.querySelectorAll('.ac-spark').forEach(el=>el.remove());
    }
    function animate(el,frames,duration) {
        if(typeof el.animate==='function')animations.push(el.animate(frames,{duration,easing:'ease-in-out'}));
    }
    function finish() {
        stop();
        skip.remove();
        status.remove();
        const end=entries.find(e=>e.kind==='end');
        head.textContent='Zugbilanz'+(end?' · '+end.text:'');
        root.classList.add('ac-done');
    }
    function play() {
        stop();
        if(index>=entries.length || !root.isConnected)return finish();
        const e=entries[index++];
        status.textContent=e.text;
        if(api.motion==='full') {
            beat(status,e,api,animate);
            animate(status,[{opacity:.4,transform:'translateY(4px)'},{opacity:1,transform:'none'}],220);
            effect(root,e,animate);
        }
        timer=setTimeout(play,e.kind==='end'?1400:Math.min(1460,640+e.text.length*10));
    }
    skip.onclick=finish;
    details.ontoggle=()=>{if(details.open)finish();};
    if(api.motion==='off')finish();
    else play();
    return ()=>{stop();root.remove();};
}
