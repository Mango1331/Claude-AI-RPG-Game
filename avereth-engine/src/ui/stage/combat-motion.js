import {playbackOptions} from './scene-model.js';
import {stageClock} from './animation-clock.js';
import {battleScore,combatResult} from './combat-timeline.js';
import {bridge,camera} from './continuity.js';
import {phaseAt} from './combat-recipes.js';
import {createScene} from './combat-scene.js';
export {combatResult};

function caption(b,result) {
    if(b.enter.length) {
        const ids=b.enter.map(e=>e.actor);
        if(ids.includes('pc'))return 'Combat begins';
        return b.enter.length===1?b.enter[0].text:result.cast.filter(f=>ids.includes(f.id)).map(f=>f.label).join(' · ')+' enter';
    }
    if(b.e.kind==='path' && !b.e.skillName)return (b.pose==='run'?'Sprint':'Step')+' · '+b.e.text;
    return b.e.text;
}

/** One transient view of a single committed message. No save, host lock or send.
 * On cancellation (revision, chat swap, leaving the stage) discard rather than
 * complete. A voluntary skip and motion off still hand off to the reward view. */
export function playResult(overlay,api) {
    return playSequence(overlay,playbackOptions(api),combatResult(api));
}

// Also used by the offline gallery on already projected, visible receipts.
// Spend more of a duel's existing beat on contact. Endpoints, spell
// launch and impact are fixed. The same clock drives limbs, FX and sound.
export function duelTime(b,t) {
    if(b.e.kind!=='attack' || !b.hits.length || t<=0 || t>=b.duration)return t;
    const {contact,duration}=b;
    const reach=contact-(b.recipe.projectile?b.recipe.windup:0);
    const span=Math.min(370,t<contact?reach:duration-contact);
    const x=(t-contact)/span;
    return Math.abs(x)<1?t-span*.81*x*(1-Math.abs(x))**2:t;
}

export function playSequence(overlay,api,result,arrange){
    const entries=result?.timeline;
    let cancelled=false,done=false,frame=0;
    const complete=()=>queueMicrotask(()=>{if(!cancelled)api.onBattleEnd?.();});
    if(!entries?.length){complete();return ()=>{cancelled=true;};}
    const score=battleScore(result);
    arrange?.(score);
    const variant=['flash','clear','actor'].includes(api.battle)?api.battle:'actor';
    const root=document.createElement('div');
    root.className='avs-combat ac-results';
    root.dataset.battle=variant;
    const close=variant==='actor' && api.motion==='full' && result.cast.length===2;
    if(close)root.dataset.duel='true';
    root.innerHTML=`<details><summary>Turn summary</summary><ol></ol></details>
        <div class="ac-cinema"><div class="ac-controls">
          <span class="ac-round"></span><span class="ac-working"></span><span class="ac-queue"></span>
          <select aria-label="Combat speed" data-ac-speed><option value="1">1 ×</option><option value="2">2 ×</option><option value="3">3 ×</option></select>
          <button type="button" data-ac-skip>Skip</button>
        </div><div class="ac-report"><span role="status"></span><span class="ac-beats"></span></div></div>`;
    const details=root.querySelector('details'),head=root.querySelector('summary');
    const list=root.querySelector('ol'),report=root.querySelector('[role=status]');
    const cinema=root.querySelector('.ac-cinema'),round=root.querySelector('.ac-round');
    const speed=root.querySelector('[data-ac-speed]'),skip=root.querySelector('[data-ac-skip]');
    speed.value=String([1,2,3].includes(api.pace)?api.pace:1);
    speed.onchange=()=>api.setPace?.(Number(speed.value));
    const markers=root.querySelector('.ac-beats');
    const queue=root.querySelector('.ac-queue');
    let roundShown=null;
    for(const entry of entries) {
        const li=document.createElement('li');
        li.dataset.kind=entry.kind;
        if(entry.round!=null && entry.round!==roundShown){
            const heading=document.createElement('strong');
            heading.textContent=entry.round===0?'Opening':'Round '+entry.round;
            li.append(heading);
            roundShown=entry.round;
        }
        li.append(document.createTextNode(entry.text));
        list.append(li);
    }
    for(const beat of score) {
        const dot=document.createElement('i');
        dot.dataset.kind=beat.e.kind;
        markers.append(dot);
    }
    overlay.append(root);

    let scene,observer;
    const body=overlay.parentElement?.querySelector('#avs-body');
    function fit() {
        if(!body)return;
        const box=body.getBoundingClientRect(),parent=overlay.getBoundingClientRect();
        cinema.style.top=Math.max(0,box.top-parent.top)+'px';
    }
    function stop() {
        stageClock.cancel(frame);
        observer?.disconnect();
        scene?.remove();
        scene=null;
        overlay.classList.remove('ac-playing');
    }
    function finish() {
        if(done || cancelled)return;
        const prior=!document.hidden && api.motion==='full'?camera(cinema):null;
        done=true;stop();cinema.remove();
        if(body)bridge(body,prior,api,660);
        const end=entries.find(e=>e.kind==='end');
        head.textContent='Turn summary'+(end?' · '+end.text:'');
        root.classList.add('ac-done');
        complete();
    }
    function cleanup() {
        cancelled=true;
        if(!done)stop();
        root.remove();
    }
    const skipScene=()=>{if(!done)api.silence?.();finish();};
    cleanup.finish=skipScene;
    skip.onclick=skipScene;
    details.ontoggle=()=>{if(details.open)skipScene();};
    if(api.motion==='off'){finish();return cleanup;}

    overlay.classList.add('ac-playing');
    if(body) {
        observer=new ResizeObserver(fit);observer.observe(body);
    }
    fit();
    const reduced=api.motion==='reduced';
    let index=0,clock=0,elapsed=0,prior=null;
    function begin() {
        const b=score[index];
        root.dataset.phase=b.e.kind;
        root.dataset.pose=b.pose;
        root.dataset.gesture=b.recipe.pose;
        round.textContent=b.e.round!=null?'Round '+b.e.round:b.e.kind==='end'?'Result':'Encounter';
        report.textContent=caption(b,result);
        if(variant==='clear') {
            const names=score.slice(index).filter(u=>u.e.actor && !u.enter.length).map(u=>result.cast.find(f=>f.id===u.e.actor)?.label);
            queue.textContent=names.filter((name,i)=>name && names[i-1]!==name).slice(0,3).join('  ·  ');
        }
        markers.children[index].classList.add('ac-logged');
        scene.begin(b,clock);
    }
    function tick(now) {
        if(cancelled || done)return;
        if(!root.isConnected){cleanup();return;}
        const delta=prior==null?0:Math.min(190,Math.max(0,now-prior))*Number(speed.value);
        prior=now;
        const b=score[index];
        const duration=reduced?Math.min(1250,b.duration):b.duration;
        const was=elapsed;
        elapsed=Math.min(duration,elapsed+delta);
        const t=close?duelTime(b,elapsed):elapsed/duration*b.duration;
        clock+=close?t-duelTime(b,was):delta;
        const fx=phaseAt(b,t);
        if(root.dataset.fx!==fx)root.dataset.fx=fx;
        scene.draw(b,t,clock);
        if(elapsed>=duration) {
            if(++index===score.length){finish();return;}
            elapsed=0;
            begin();
        }
        frame=stageClock.request(advance);
    }
    function advance(now) {
        try {tick(now);} catch(error) {
            console.warn('[Avereth] Combat animation',error);
            finish();
        }
    }
    try {
        scene=createScene(cinema,api,result,score,variant);
        begin();
        advance(performance.now());
        bridge(cinema,api.framing,api,640);
        if(api.motion==='full' && api.framing?.size) {
            for(const node of cinema.querySelectorAll('.ac-mark,.ac-heads'))
                node.animate([{opacity:0},{opacity:0,offset:.55},{opacity:1}],{duration:705/Math.sqrt(api.pace || 1)});
        }
    } catch(error) {
        // Preserve the plain-text receipt on browsers missing a graphics feature.
        console.warn('[Avereth] Combat animation',error);
        finish();
    }
    return cleanup;
}
