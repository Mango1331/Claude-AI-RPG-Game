import {stageClock} from './animation-clock.js';
import {rig,playRig,rigStart} from './rig.js';
import {visibleHere,knownHandle} from '../model/visibility.js';
import {portrait} from './portraits.js';
import {paintTrail} from './voyage-art.js';
import {voyageResult,pulseStop} from './voyage-plan.js';
import {compass,doors} from './voyage-door.js';
export {voyagePlan,voyageResult} from './voyage-plan.js';

const labels={
    road:'Unterwegs',city:'Durch die Stadt',entry:'Eintreten',leave:'Hinaus',
    gate:'Am Eingang',corridor:'Durch die Gänge',stairs:'Auf der Treppe',
    exit:'Zum Ausgang',return:'Auf dem Rückweg',
};

function face(plan) {
    if(plan.mode==='stairs')return plan.descent?'Die Treppe hinab':'Die Treppe hinauf';
    return labels[plan.mode];
}
const duration={walk:850,run:520,sneak:1160};
const stride={walk:101,run:145,sneak:82};

// A snapshot of followers present at departure. A contract or a face
// remembered from the guild is not evidence that someone came along.
export function companions({state:s,content,chat}) {
    if(!s?.scene)return [];
    return Object.values(s.party?.members || {}).filter(({who,mode})=>mode==='follow' &&
        s.entities[who]?.kind==='npc' && s.entities[who].status!=='dead' && visibleHere(s,who))
        .slice(0,4).map(({who:id})=>portrait(s,chat,{id,kind:'npc',label:knownHandle(s,content,id)},content));
}

// Voluntary skip completes just the presentation. Revisions dispose without
// a completion callback. No model or save operation depends on the clock here.
export function playVoyage(host,api) {
    const {plan,motion,sfx,pace,phase,carry,voyageStyle,onDone}=api;
    const cast=plan && motion!=='off' ? voyageCast(api) : {};
    const view=playTrail(host,{...cast,plan,motion,sfx,pace,phase,carry,voyageStyle,onDone});
    return {cancel:view.cancel,update:view.update,finish(after){
        if(!plan)return;
        const result=voyageResult(plan,after);
        view.finish(result,pulseStop(plan,after,result));
    }};
}

// The drawing receives costumes, a journey and its eventual visible result.
// No host messages, selectors or action handlers enter the animation loop.
export function voyageCast(api){
    const role=api.state?.entities?.pc?.sheet?.class;
    const actor=portrait(api.state,api.chat,{...api.hero,id:'pc',kind:'pc',role:role || api.hero?.role},api.content);
    const company=companions(api);
    return {actor:{...actor,look:api.look},company};
}

export function playTrail(host,api){
    const {actor,company}=api;
    const {plan,motion,sfx}=api;
    const reduced=motion==='reduced',pan=api.voyageStyle==='pan';
    const pace=[1,2,3].includes(api.pace)?api.pace:1;
    const root=document.createElement('div');
    let running=true,finishing=false,frame=0,last,elapsed=0,walked=0,lastFoot=-1;
    let joints=[],companySteps=[],gait='',since=0,observer;
    const timers=new Set();
    function cancel(){
        if(!running)return;
        running=false;
        for(const timer of timers)clearTimeout(timer);
        timers.clear();stageClock.cancel(frame);
        observer?.disconnect();
        for(const a of joints)a.cancel();
        for(const a of companySteps)a.cancel();
        for(const a of root.getAnimations({subtree:true}))a.cancel();
        root.remove();
    }
    function done(){
        if(!running)return;
        cancel();api.onDone?.();
    }
    function later(ms,fn){
        const id=setTimeout(()=>{timers.delete(id);if(running)fn();},ms/pace);
        timers.add(id);
    }
    if(!plan || motion==='off'){
        queueMicrotask(done);
        return {cancel,finish(){},update(){}};
    }
    const dungeon=['corridor','gate','exit','stairs'].includes(plan.mode);
    const gate=['entry','leave','gate','exit'].includes(plan.mode) || plan.indoors;
    root.className='avv-journey';
    root.dataset.company=company.length;
    root.dataset.mode=plan.mode;
    root.dataset.motion=motion || 'full';
    root.dataset.kind=pan?'pan':'trail';
    root.innerHTML='<div class="avv-world"><canvas aria-hidden="true"></canvas>'+
        company.map(f=>'<div class="avv-friend" aria-hidden="true">'+rig(f)+'</div>').join('')+
        '<div class="avv-hero" aria-hidden="true">'+rig(actor)+'</div></div>'+
        (gate ? doors(dungeon) : '')+
        '<header>'+compass()+'<div><small></small><strong></strong></div></header>'+
        '<footer><span role="status"></span><button type="button" class="avv-skip">Überspringen</button></footer>';
    const get=sel=>root.querySelector(sel);
    const hero=get('.avv-hero'),stage=get('.avv-world'),canvas=get('canvas');
    const friends=Array.from(root.querySelectorAll('.avv-friend'));
    const caption=get('small'),target=get('strong'),status=get('[role=status]');
    caption.textContent=face(plan)+(plan.quiet?' · Schleichen':'');
    target.textContent=plan.destination || 'Auf Erkundung';
    target.title=target.textContent;
    get('.avv-skip').onclick=done;
    host.append(root);
    function update(phase){
        if(!finishing && running && phase && phase!==status.textContent)status.textContent=phase;
    }
    update(api.phase || 'Unterwegs');
    const draw=paintTrail(canvas,plan,pan,reduced ? still : null);
    const canRun=['road','return'].includes(plan.mode);
    const fast=()=>canRun && elapsed%18>6 && elapsed%18<11;
    function tick(now){
        if(!running || finishing)return;
        if(!root.isConnected){cancel();return;}
        const dt=last==null?0:Math.min(96,now-last)*pace/1000;
        last=now;
        if(!reduced)elapsed+=dt;
        const mode=plan.quiet?'sneak':fast()?'run':'walk';
        if(!reduced && gait!==mode){
            gait=mode; since=elapsed; lastFoot=-1;
            for(const a of joints)a.cancel();
            joints=playRig(hero,gait,duration[gait]/pace,{loop:true,variant:api.carry});
            companySteps.forEach(a=>a.cancel());
            companySteps=friends.flatMap((friend,i)=>playRig(friend,gait,duration[gait]*(1.025+i*.04)/pace,
                {loop:true,variant:api.carry},{phase:(.35+i*.33)%1}));
            hero.dataset.gait=gait;
        }
        const foot=Math.floor((elapsed-since)*2000/duration[mode]);
        if(!reduced && foot!==lastFoot){
            lastFoot=foot;
            const stairs=plan.mode==='stairs',quiet=plan.quiet;
            // Occasional pairs of soft steps; leave space for the ambience.
            if(foot%8===1 || (!stairs && mode!=='run' && foot%8===2))
                sfx?.(stairs?'stairs':quiet?'sneak':mode==='run'?'sprint':foot%2?'step':'stride',
                    {gain:quiet ? .18 : .26,pan:foot%2?-.18:.08});
        }
        if(!reduced)walked+=dt*1000*stride[mode]/duration[mode];
        paint();
        if(!reduced)frame=stageClock.request(tick);
    }
    const center=friends.length?.595:pan?.50:.405;
    const sway=friends.length?.018:pan?0:.052;
    hero.style.left=center*100+'%';
    let w=root.clientWidth,h=root.clientHeight;
    function paint(){
        const offset=sway*Math.sin(elapsed*.50);
        hero.style.transform='translateX('+offset*w+'px)';
        if(w && h)draw(elapsed,w,h,center+offset,walked);
    }
    function still(){
        if(!running || finishing)return;
        stageClock.cancel(frame);
        frame=stageClock.request(tick);
    }
    // Compositing may start before the first animation callback on a busy host.
    // Place the traveller on a painted road before fading the layer in.
    paint();
    observer=new ResizeObserver(([entry])=>{
        w=Math.round(entry.contentRect.width);h=Math.round(entry.contentRect.height);
        if(reduced)still();
    });
    observer.observe(root);
    if(!reduced){
        root.animate([{opacity:0},{opacity:1}],{duration:430/pace,easing:'ease-out'});
        frame=stageClock.request(tick);
    }

    function finish(result,stopped){
        if(!running || finishing)return;
        finishing=true;
        root.dataset.result=result.status;
        const success=result.status==='moved';
        caption.textContent=success?'Angekommen':result.status==='halt'?'Zwischenhalt':'Am selben Ort';
        target.textContent=result.location;
        target.title=result.location;
        status.textContent=result.pulse?'Ereignis unterwegs':'';
        stageClock.cancel(frame);
        for(const a of joints)a.pause();
        companySteps.forEach(a=>a.pause());
        if(reduced && !stopped){done();return;}
        const fade=(el,start,dur)=>el.animate([{opacity:1},{opacity:0}],
            {delay:start/pace,duration:dur/pace,fill:'forwards',easing:'ease-in-out'});
        if(stopped){
            // Come to a standstill from the current stride. Nothing in this
            // signal predicts a particular danger, meeting or follow-up.
            root.classList.add('avv-stop');
            root.style.setProperty('--avv-beat',1000/pace+'ms');
            caption.textContent='PULSE';
            target.textContent='Reise unterbrochen';
            status.textContent=result.location;
            status.setAttribute('aria-label','Reise unterbrochen · '+result.location);
            if(reduced){later(1860,done);return;}
            const start=rigStart(joints);
            for(const a of joints)a.cancel();
            joints=playRig(hero,'nod',1380/pace,{},start);
            sfx?.('encounter',{gain:.56,key:'pulse-stop'});
            fade(root,1860,580);
            later(2440,done);
        }else if(gate && success){
            const panels=root.querySelectorAll('.avv-door > div');
            for(const [i,panel] of panels.entries()){
                const sign=i===0?-1:1;
                panel.animate([
                    {transform:'translateX('+sign*103+'%)',offset:0,easing:'ease-in-out'},
                    {transform:'translateX(0)',offset:.28},
                    {transform:'translateX(0)',offset:.42,easing:'ease-in-out'},
                    {transform:'perspective(980px) rotateY('+sign*94+'deg)',offset:1}
                ],{duration:1700/pace,fill:'forwards'});
            }
            later(360,()=>sfx?.(dungeon?'gate':'door',{gain:.7}));
            stage.animate([{visibility:'visible'},{visibility:'hidden'}],{delay:590/pace,duration:1,fill:'forwards'});
            fade(root,1130,570);
            later(1700,done);
        }else{
            if(success){
                sfx?.('transition',{gain:.56});
                stage.animate([{transform:'scale(1)'},{transform:'scale(1.08) translateX(-1%)'}],
                    {duration:1050/pace,fill:'forwards',easing:'ease-in-out'});
            }
            fade(root,success?200:500,850);
            later(success?1050:1350,done);
        }
    }
    return {cancel,update,finish};
}
